export const width = 12,
  height = 8;
export const x = (i) => i % width,
  y = (i) => Math.floor(i / width);
const distance = (a, b) => Math.abs(x(a) - x(b)) + Math.abs(y(a) - y(b));
export function route(start, end, walls) {
  const open = new Set([start]),
    parent = [],
    cost = { [start]: 0 };
  const score = (i) => cost[i] + distance(i, end);
  while (open.size) {
    let current = [...open].reduce((a, b) => (score(a) <= score(b) ? a : b));
    if (current === end) {
      const path = [current];
      while (current !== start) path.unshift((current = parent[current]));
      return path;
    }
    open.delete(current);
    for (const n of [
      current + 1,
      current - 1,
      current + width,
      current - width,
    ]) {
      if (
        n < 0 ||
        n >= width * height ||
        distance(current, n) !== 1 ||
        walls.has(n) ||
        cost[n] <= cost[current] + 1
      )
        continue;
      cost[n] = cost[current] + 1;
      parent[n] = current;
      open.add(n);
    }
  }
  return [];
}
// Grid traversal to the first occupied cell or map boundary.
export function scan(start, walls) {
  return Array.from({ length: 48 }, (_, i) => {
    const dx = Math.cos((i * Math.PI) / 24),
      dy = Math.sin((i * Math.PI) / 24);
    let a = x(start),
      b = y(start),
      u = 0.5 / Math.abs(dx),
      v = 0.5 / Math.abs(dy);
    while (true) {
      const r = Math.min(u, v);
      if (u < v) {
        a += Math.sign(dx);
        u += 1 / Math.abs(dx);
      } else {
        b += Math.sign(dy);
        v += 1 / Math.abs(dy);
      }
      const hit =
        a >= 0 && b >= 0 && a < width && b < height && walls.has(b * width + a);
      if (hit || a < 0 || b < 0 || a >= width || b >= height)
        return [x(start) + 0.5 + r * dx, y(start) + 0.5 + r * dy, hit];
    }
  });
}
