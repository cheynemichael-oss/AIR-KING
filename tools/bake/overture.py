#!/usr/bin/env python3
"""Extract Overture Maps features (OpenStreetMap-derived) around the AIR KING airports.

Overture publishes GeoParquet on a public S3 bucket. We read only the parquet
footers and the row groups whose bbox statistics intersect the area we need,
using plain HTTP range requests, and write GeoJSON into tools/bake/.cache/overture.

usage: python3 tools/bake/overture.py [schema|extract] [ICAO...]
"""
import io, json, math, os, sys, time, xml.etree.ElementTree as ET
import requests
import pyarrow.parquet as pq
import pyarrow.compute as pc
import shapely
from shapely import wkb
from shapely.geometry import box, mapping

BUCKET = 'https://overturemaps-us-west-2.s3.us-west-2.amazonaws.com'
RELEASE = '2026-11-18.0'
HERE = os.path.dirname(os.path.abspath(__file__))
CACHE = os.path.join(HERE, '.cache', 'overture')
os.makedirs(CACHE, exist_ok=True)
S = requests.Session()

AIRPORTS = {
    # lat, lon, aeroway radius m, building radius m, tall-building radius m, road radius m
    'PHKO': dict(lat=19.738783, lon=-156.045603, aero=4500, bld=4000, road=7000, water=16000,
                 tall=[(19.64, -155.99, 3000)]),  # Kailua-Kona town (low-rise)
    'KRDU': dict(lat=35.878659, lon=-78.7873, aero=5000, bld=3500, road=7000, water=16000,
                 tall=[(35.7796, -78.6382, 2500), (35.9940, -78.8986, 2000), (35.8995, -78.8640, 4000)]),  # Raleigh, Durham, RTP
    'KEWR': dict(lat=40.6894, lon=-74.170545, aero=4500, bld=3500, road=7000, water=18000,
                 tall=[(40.7357, -74.1724, 3200), (40.6640, -74.2107, 2500), (40.7075, -74.0113, 2600),
                       (40.7549, -73.9840, 3300), (40.7230, -74.0340, 2200), (40.6930, -73.9870, 1500)]),  # Newark, Elizabeth, Lower/Midtown Manhattan, Jersey City, Brooklyn
}


def get(url, headers=None, tries=6):
    for i in range(tries):
        try:
            r = S.get(url, headers=headers or {}, timeout=120)
            if r.status_code in (200, 206):
                return r
            if r.status_code in (429, 500, 502, 503, 504):
                time.sleep(1.5 * (i + 1))
                continue
            r.raise_for_status()
        except requests.RequestException as e:  # network hiccup: retry
            if i == tries - 1:
                raise
            time.sleep(1.5 * (i + 1))
    raise RuntimeError('failed ' + url)


class HttpFile(io.RawIOBase):
    """Seekable read-only file over HTTP range requests (with a small read-ahead)."""

    def __init__(self, url, size):
        self.url, self.size, self.pos = url, size, 0
        self.buf_start, self.buf = 0, b''
        self.bytes = 0

    def readable(self):
        return True

    def seekable(self):
        return True

    def tell(self):
        return self.pos

    def seek(self, off, whence=0):
        self.pos = off if whence == 0 else self.pos + off if whence == 1 else self.size + off
        return self.pos

    def readinto(self, b):
        n = min(len(b), self.size - self.pos)
        if n <= 0:
            return 0
        if not (self.buf_start <= self.pos and self.pos + n <= self.buf_start + len(self.buf)):
            want = max(n, 64 * 1024)
            end = min(self.size, self.pos + want) - 1
            data = get(self.url, {'Range': f'bytes={self.pos}-{end}'}).content
            self.bytes += len(data)
            self.buf_start, self.buf = self.pos, data
        o = self.pos - self.buf_start
        b[:n] = self.buf[o:o + n]
        self.pos += n
        return n


def list_files(theme, typ):
    prefix = f'release/{RELEASE}/theme={theme}/type={typ}/'
    cache = os.path.join(CACHE, f'list_{theme}_{typ}.json')
    if os.path.exists(cache):
        return json.load(open(cache))
    out, token = [], None
    ns = {'s3': 'http://s3.amazonaws.com/doc/2006-03-01/'}
    while True:
        url = f'{BUCKET}/?list-type=2&prefix={prefix}'
        if token:
            url += '&continuation-token=' + requests.utils.quote(token, safe='')
        root = ET.fromstring(get(url).content)
        for c in root.findall('s3:Contents', ns):
            out.append((c.find('s3:Key', ns).text, int(c.find('s3:Size', ns).text)))
        t = root.find('s3:NextContinuationToken', ns)
        if t is None:
            break
        token = t.text
    json.dump(out, open(cache, 'w'))
    return out


_meta_cache = {}


def footer(key, size):
    """Row-group bbox stats for a file (cached on disk)."""
    cache = os.path.join(CACHE, 'meta_' + key.replace('/', '_') + '.json')
    if os.path.exists(cache):
        return json.load(open(cache))
    f = HttpFile(f'{BUCKET}/{key}', size)
    pf = pq.ParquetFile(f)
    md = pf.metadata
    names = [md.schema.column(i).path for i in range(md.num_columns)]
    idx = {n: i for i, n in enumerate(names)}
    rgs = []
    for r in range(md.num_row_groups):
        rg = md.row_group(r)
        def st(col, which):
            s = rg.column(idx[col]).statistics
            return getattr(s, which) if s is not None and s.has_min_max else None
        rgs.append([st('bbox.xmin', 'min'), st('bbox.xmax', 'max'), st('bbox.ymin', 'min'), st('bbox.ymax', 'max'), rg.num_rows])
    info = {'rgs': rgs, 'schema': str(pf.schema_arrow)}
    json.dump(info, open(cache, 'w'))
    return info


def deg_box(lat, lon, radius):
    dlat = radius / 111320.0
    dlon = radius / (111320.0 * math.cos(math.radians(lat)))
    return (lon - dlon, lat - dlat, lon + dlon, lat + dlat)


def overlaps(rg, q):
    xmin, xmax, ymin, ymax, _ = rg
    if None in (xmin, xmax, ymin, ymax):
        return True
    return not (xmax < q[0] or xmin > q[2] or ymax < q[1] or ymin > q[3])


def query(theme, typ, qbox, columns, row_filter=None, label=''):
    """Yield (row dict, shapely geometry) for features whose bbox intersects qbox."""
    files = list_files(theme, typ)
    t0 = time.time()
    total = 0
    for key, size in files:
        info = footer(key, size)
        hits = [i for i, rg in enumerate(info['rgs']) if overlaps(rg, qbox)]
        if not hits:
            continue
        f = HttpFile(f'{BUCKET}/{key}', size)
        pf = pq.ParquetFile(f)
        light = [c for c in columns if c in ('height', 'num_floors', 'subtype', 'class')]
        for i in hits:
            if row_filter is not None and light:
                pre = pf.read_row_group(i, columns=['bbox'] + light)
                if not pc.any(row_filter(pre)).as_py():
                    continue
            tbl = pf.read_row_group(i, columns=['bbox'] + columns)
            bb = tbl.column('bbox')
            xmin = pc.struct_field(bb, 'xmin'); xmax = pc.struct_field(bb, 'xmax')
            ymin = pc.struct_field(bb, 'ymin'); ymax = pc.struct_field(bb, 'ymax')
            m = pc.and_(pc.and_(pc.less_equal(xmin, qbox[2]), pc.greater_equal(xmax, qbox[0])),
                        pc.and_(pc.less_equal(ymin, qbox[3]), pc.greater_equal(ymax, qbox[1])))
            sub = tbl.filter(m)
            if row_filter is not None and sub.num_rows:
                sub = sub.filter(row_filter(sub))
            for row in sub.to_pylist():
                g = wkb.loads(row.pop('geometry'))
                row.pop('bbox', None)
                total += 1
                yield row, g
        print(f'  {label} {key.split("/")[-1][:40]} rg {len(hits)} read {f.bytes/1e6:.1f} MB', file=sys.stderr)
    print(f'  {label}: {total} features in {time.time()-t0:.0f}s', file=sys.stderr)


def clean(v):
    if isinstance(v, dict):
        return {k: clean(x) for k, x in v.items() if x is not None}
    if isinstance(v, list):
        if v and isinstance(v[0], tuple) and len(v[0]) == 2:  # map type -> dict
            return {k: x for k, x in v}
        return [clean(x) for x in v]
    return v


def write(path, feats):
    fc = {'type': 'FeatureCollection', 'features': [
        {'type': 'Feature', 'properties': clean(p), 'geometry': mapping(g)} for p, g in feats]}
    with open(path, 'w') as fh:
        json.dump(fc, fh, separators=(',', ':'))
    print(f'wrote {path} ({len(feats)} features, {os.path.getsize(path)/1e6:.1f} MB)', file=sys.stderr)


def schema():
    for theme, typ in [('base', 'infrastructure'), ('base', 'land_use'), ('base', 'water'), ('buildings', 'building'), ('transportation', 'segment')]:
        files = list_files(theme, typ)
        print(theme, typ, len(files), 'files', sum(s for _, s in files) / 1e9, 'GB')
        info = footer(*files[0])
        print(info['schema'][:3000])
        print('row groups in first file:', len(info['rgs']), 'rows', sum(r[4] for r in info['rgs']))


def extract(icao, layers):
    a = AIRPORTS[icao]
    out = os.path.join(CACHE, icao)
    os.makedirs(out, exist_ok=True)
    lat, lon = a['lat'], a['lon']
    aero_box = deg_box(lat, lon, a['aero'])

    # aeroways, towers etc. (OSM tags are kept in source_tags)
    if 'aero' in layers:
      feats = list(query('base', 'infrastructure', aero_box, ['id', 'geometry', 'subtype', 'class', 'names', 'source_tags', 'height', 'surface'], label='infrastructure'))
      write(os.path.join(out, 'infrastructure.geojson'), feats)
      feats = list(query('base', 'land_use', aero_box, ['id', 'geometry', 'subtype', 'class', 'names', 'source_tags', 'surface'], label='land_use'))
      write(os.path.join(out, 'land_use.geojson'), feats)

    # buildings near the field: everything; far: only tall ones
    bcols = ['id', 'geometry', 'subtype', 'class', 'names', 'height', 'num_floors', 'min_height', 'roof_shape', 'roof_height', 'is_underground', 'facade_color', 'roof_color', 'facade_material', 'roof_material']
    if 'bld' in layers:
        near = list(query('buildings', 'building', deg_box(lat, lon, a['bld']), bcols, label='buildings'))
        write(os.path.join(out, 'buildings.geojson'), near)

    def tall_filter(t):
        h = t.column('height')
        fl = t.column('num_floors')
        return pc.or_(pc.greater_equal(pc.fill_null(h, 0), 45), pc.greater_equal(pc.fill_null(fl, 0), 14))
    if 'tall' in layers:
        tall, seen = [], set()
        for (tlat, tlon, rad) in a['tall']:
            for p, g in query('buildings', 'building', deg_box(tlat, tlon, rad), bcols, row_filter=tall_filter, label='tall'):
                if p['id'] not in seen:
                    seen.add(p['id'])
                    tall.append((p, g))
        write(os.path.join(out, 'tall.geojson'), tall)

    # roads for the moving traffic around the field
    def road_filter(t):
        return pc.equal(t.column('subtype'), 'road')
    if 'roads' in layers:
      roads = list(query('transportation', 'segment', deg_box(lat, lon, a['road']), ['id', 'geometry', 'subtype', 'class', 'names', 'road_flags', 'speed_limits', 'level_rules'], row_filter=road_filter, label='roads'))
      write(os.path.join(out, 'roads.geojson'), roads)

    if 'water' in layers:
      water = list(query('base', 'water', deg_box(lat, lon, a['water']), ['id', 'geometry', 'subtype', 'class', 'names', 'is_salt', 'is_intermittent', 'source_tags'], label='water'))
      water = [(p, g) for p, g in water if p.get('subtype') != 'ocean']
      write(os.path.join(out, 'water.geojson'), water)


if __name__ == '__main__':
    cmd = sys.argv[1] if len(sys.argv) > 1 else 'extract'
    if cmd == 'schema':
        schema()
    else:
        layers = (os.environ.get('LAYERS') or 'aero,bld,tall,roads,water').split(',')
        for icao in sys.argv[2:] or list(AIRPORTS):
            print('==', icao, layers, file=sys.stderr)
            extract(icao, layers)
