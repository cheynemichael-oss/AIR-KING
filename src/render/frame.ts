import type { HeightField } from './terrain';
import { curvatureDrop } from './terrain';

/**
 * Where things sit in the rendered world. The terrain is drawn relative to the
 * field elevation with the earth's curvature (seen from the tower) applied, so
 * everything placed on it has to use the same frame.
 */
export class WorldFrame {
  constructor(
    readonly field: HeightField,
    readonly fieldElev: number,
    readonly viewer: { x: number; z: number },
  ) {}

  /** Ground height above field elevation (no curvature). */
  ground(x: number, z: number) {
    return this.field.heightAt(x, z) - this.fieldElev;
  }

  /** How far the earth's curvature lowers a point at (x, z) as seen from the tower. */
  drop(x: number, z: number) {
    return curvatureDrop(Math.hypot(x - this.viewer.x, z - this.viewer.z));
  }

  /** World y of the ground at (x, z), plus `lift`. */
  y(x: number, z: number, lift = 0) {
    return this.ground(x, z) - this.drop(x, z) + lift;
  }
}
