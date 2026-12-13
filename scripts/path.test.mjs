import { test } from "node:test";
import assert from "node:assert/strict";
import { route, scan, width } from "../src/path.mjs";
test("A* handles a changed map, blocked goal and row boundaries", () => {
  const walls = new Set();
  assert.deepEqual(route(0, 2, walls), [0, 1, 2]);
  walls.add(1);
  assert.deepEqual(route(0, 2, walls), [0, width, width + 1, width + 2, 2]);
  walls.add(width);
  assert.deepEqual(route(0, 2, walls), []);
  assert.deepEqual(route(0, 0, walls), [0]);
  assert.equal(route(width - 1, width, new Set()).length, width + 1);
});
test("rays stop at the nearest wall or map edge", () => {
  const rays = scan(0, new Set([2, 4]));
  assert.equal(rays.length, 48);
  assert.deepEqual(rays[0], [2, 0.5, true]);
  assert.equal(rays[24][0], 0);
  assert.equal(rays[24][2], false);
});
