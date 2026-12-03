// Mountain geometry: a crest outline filled with layered contour slopes.
export type Point = [number, number];

export const VIEW = { width: 1200, height: 460 };

export const CREST: Point[] = [
  [0, 452], [90, 428], [190, 392], [262, 402], [340, 350], [430, 368],
  [520, 268], [590, 300], [690, 196], [755, 232], [850, 92], [920, 140],
  [980, 118], [1060, 196], [1130, 222], [1200, 262],
];

const FILLS = ['#7d9086', '#687e73', '#546b60', '#43594f', '#354a42', '#2b3d37', '#222d2a'];

export function buildLayers(seed = 11): { fill: string; points: Point[] }[] {
  // Seeded generator, so the mountain looks the same on every load.
  let state = seed;
  const random = () => (state = (state * 16807) % 2147483647) / 2147483647;

  return FILLS.map((fill, i) => {
    const depth = 22 + i * 34;
    const points: Point[] = [];
    CREST.forEach(([x, y], j) => {
      points.push([x, y + depth + random() * 26]);
      const next = CREST[j + 1];
      if (!next) return;
      for (let k = 1; k < 5; k++) {
        const u = k / 5;
        points.push([
          x + (next[0] - x) * u,
          y + (next[1] - y) * u + depth + (random() - 0.5) * 30,
        ]);
      }
    });
    return { fill, points };
  });
}
