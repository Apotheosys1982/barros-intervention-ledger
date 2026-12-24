// Isometric analytical illustration. Coordinates are decorative, not measurements.
const peaks = [
  [0.12, 0.21, 110, 0.092, 0.1],
  [0.31, 0.48, 78, 0.08, 0.1],
  [0.14, 0.63, 78, 0.085, 0.13],
  [0.76, 0.12, 74, 0.1, 0.09],
  [0.53, 0.59, 84, 0.085, 0.105],
  [0.77, 0.65, 58, 0.065, 0.074],
  [0.9, 0.31, 32, 0.05, 0.11],
  [0.32, 0.82, 39, 0.065, 0.09],
  [0.68, 0.85, 32, 0.08, 0.07],
];
function point(x, y, depth = 0) {
  let height = 0;
  if (!depth) {
    for (const [a, b, h, u, v] of peaks)
      height += h * Math.exp(-0.5 * (((x - a) / u) ** 2 + ((y - b) / v) ** 2));
    height +=
      5 * Math.sin(19 * x + 9 * y) +
      3 * Math.cos(21 * y - 9 * x) +
      3 * Math.cos(15 * y + 16 * x);
  }
  return [
    (350 + 338 * (x - y)).toFixed(1),
    (76 + 89 * (x + y) + depth - height).toFixed(1),
  ];
}
export function wire() {
  let svg = "";
  for (let d of [170, 103]) {
    const path = (a, b) => "M" + point(...a, d) + "L" + point(...b, d);
    const square = (x, y, s, t) =>
      "M" +
      [
        [x, y],
        [x + s, y],
        [x + s, y + t],
        [x, y + t],
      ]
        .map((p) => point(...p, d))
        .join("L") +
      "Z";
    svg += '<path d="' + square(0, 0, 1, 1) + '" stroke-width="1.15"/>';
    let lines = "";
    for (let i of [0.16, 0.5, 0.84]) {
      lines += path([0, i], [1, i]) + path([i, 0], [i, 1]);
    }
    if (d === 170)
      lines +=
        square(0.18, 0.18, 0.27, 0.62) +
        square(0.58, 0.18, 0.24, 0.62) +
        square(0.2, 0.26, 0.23, 0.1) +
        square(0.2, 0.48, 0.12, 0.24) +
        square(0.62, 0.23, 0.14, 0.2) +
        square(0.61, 0.53, 0.17, 0.15);
    svg += '<path opacity=".66" stroke-width=".7" d="' + lines + '"/>';
    if (d === 103)
      svg +=
        '<ellipse cx="350" cy="268" rx="69" ry="22"/><path d="M305 268H395M350 244V292M194 229h60M224 203v52M446 229h60M476 203v52"/>';
    for (let [x, y] of [
      [0, 1],
      [1, 1],
      [1, 0],
      [0.16, 0.84],
      [0.5, 0.5],
      [0.84, 0.16],
    ]) {
      let [a, b] = point(x, y, d);
      svg +=
        '<circle cx="' +
        a +
        '" cy="' +
        b +
        '" r="' +
        (x == 0 || x == 1 ? 2.9 : 1.55) +
        '" fill="#9df7d3"/>';
    }
  }
  for (let [x, y] of [
    [0, 1],
    [1, 1],
    [1, 0],
  ])
    svg +=
      '<path stroke-dasharray="2 4" d="M' +
      point(x, y) +
      "L" +
      point(x, y, 170) +
      '"/>';
  for (let i = 0, N = 66; i < N; i++) {
    let front = [],
      back = [],
      edges = [];
    for (let j = 0; j <= N; j++) {
      front.push(point((i + 1) / N, j / N));
      back.push(point(i / N, j / N));
      edges.push("M" + front[j] + "L" + back[j]);
    }
    svg +=
      '<path fill="#0b1312" d="M' +
      front.join("L") +
      "L" +
      back.reverse().join("L") +
      'Z" stroke-width=".75"/><path stroke-width=".67" d="' +
      edges.join("") +
      '"/>';
  }
  return (
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 -12 700 454" fill="none" stroke="#89eac2" stroke-linejoin="round">' +
    svg +
    "</svg>"
  );
}
