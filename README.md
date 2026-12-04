# AIR KING

A first-person air traffic control tower game at real-world airports. You are the Air King, a legendary controller sent in to help tower crews: look around a working tower cab, read the radar and flight strips at your console, and work the traffic with taps.

**Play:** https://cheynemichael-oss.github.io/AIR-KING/

- Easy: Kona (PHKO/KOA). Medium: Raleigh-Durham (KRDU/RDU). Hard: Newark (KEWR/EWR).
- Swipe to look around, or switch on Gyro look on a phone and turn the phone. Look down for your console.

## Run it locally

```sh
npm install
npm run dev
```

`npm run build` writes a static site to `dist/` that can be hosted from any path.

## Data credits and licenses

The airport scenes are built from open data by `tools/bake` and stored in `public/data`:

- Map features: © OpenStreetMap contributors, via Overture Maps Foundation. The derived map files (`public/data/*/osm.json`) are available under the [Open Database License (ODbL) 1.0](https://opendatacommons.org/licenses/odbl/1-0/).
- Buildings: Overture Maps Foundation (OpenStreetMap, Esri Community Maps, Microsoft, Google Open Buildings), ODbL.
- Runways: OurAirports (public domain).
- Elevation: AWS Terrain Tiles (USGS 3DEP, NASA SRTM, GMTED, ETOPO1).
- Imagery: USGS The National Map / USDA NAIP (public domain).

The airlines and flights in the game are fictional.
