import * as T from "three";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";

export function mount(canvas, gl) {
  const renderer = new T.WebGLRenderer({
    canvas,
    context: gl,
    alpha: true,
    antialias: true,
  });
  const scene = new T.Scene(),
    camera = new T.PerspectiveCamera(32, 1, 0.1, 50);
  camera.position.set(0, 0, 9);
  const generator = new T.PMREMGenerator(renderer),
    room = new RoomEnvironment(),
    env = generator.fromScene(room);
  scene.environment = env.texture;
  scene.environmentIntensity = 0.62;
  generator.dispose();
  room.dispose();
  function add(parent, obj, x = 0, y = 0, z = 0) {
    parent.add(obj);
    obj.position.set(x, y, z);
    return obj;
  }
  const body = add(scene, new T.Group(), 0, -1.34),
    head = add(body, new T.Group(), 0, 1.98, 0.14);
  body.rotation.y = -0.31;
  function metal(color, roughness = 0.28, metalness = 0.7) {
    return new T.MeshStandardMaterial({
      color,
      roughness,
      metalness,
      side: T.DoubleSide,
    });
  }
  const white = metal(0xc0cbd5, 0.31, 0.78),
    dark = metal(0x151f32),
    steel = metal(0x63748c, 0.22),
    glass = metal(0x020712, 0.11, 0.58),
    led = new T.MeshBasicMaterial({ color: 0x68faff, side: T.DoubleSide }),
    blue = new T.MeshBasicMaterial({ color: 0x268baf, side: T.DoubleSide });
  function mesh(p, g, m, ...pos) {
    return add(p, new T.Mesh(g, m), ...pos);
  }
  function box(p, m, x, y, z, w, h, d, r = 0.04) {
    return mesh(p, new RoundedBoxGeometry(w, h, d, 3, r), m, x, y, z);
  }
  function disc(p, m, x, y, z, r, h, side = false) {
    let a = mesh(p, new T.CylinderGeometry(r, r, h, 64), m, x, y, z);
    if (side) a.rotation.z = Math.PI / 2;
    return a;
  }
  // Each cross-section defines height, half-width, depth, forward offset and brow curvature.
  function shell(p, m, rows, start = -Math.PI, end = Math.PI) {
    const pos = [],
      idx = [],
      n = 96;
    rows.forEach(([y, w, d, z = 0, lift = 0], j) => {
      for (let i = 0; i <= n; i++) {
        const a = start + ((end - start) * i) / n,
          k = j * (n + 1) + i;
        pos.push(
          w * Math.sin(a),
          y + lift * Math.sin(a) ** 2,
          z + d * Math.cos(a),
        );
        if (i * j) idx.push(k - n - 2, k - n - 1, k, k - n - 2, k, k - 1);
      }
    });
    const g = new T.BufferGeometry();
    g.setAttribute("position", new T.Float32BufferAttribute(pos, 3));
    g.setIndex(idx);
    g.computeVertexNormals();
    return mesh(p, g, m);
  }
  shell(head, dark, [
    [-1, 0.32, 0.42, 0.19],
    [-0.65, 0.62, 0.75],
    [-0.18, 0.8, 0.91],
    [0.48, 0.8, 0.89],
    [0.9, 0.45, 0.48],
  ]);
  shell(
    head,
    glass,
    [
      [-0.66, 0.47, 0.68, 0.23, 0.26],
      [-0.55, 0.61, 0.8, 0.18, 0.27],
      [-0.31, 0.775, 0.98, 0.08, 0.19],
      [0.04, 0.838, 1.05, 0, 0.1],
      [0.39, 0.81, 0.99],
    ],
    -1.6,
    1.6,
  );
  shell(
    head,
    white,
    [
      [0.23, 0.86, 1.084, 0, 0.11],
      [0.27, 0.87, 1.09, 0, 0.11],
      [0.5, 0.84, 1.025, 0, 0.08],
      [0.72, 0.75, 0.9],
      [0.88, 0.61, 0.73],
      [0.99, 0.43, 0.53],
      [1.06, 0.22, 0.28],
      [1.08, 0, 0],
    ],
    -1.84,
    1.84,
  );
  shell(
    head,
    steel,
    [
      [0.17, 0.85, 1.07, 0, 0.11],
      [0.207, 0.86, 1.08, 0, 0.11],
    ],
    -1.7,
    1.7,
  );
  shell(
    head,
    white,
    [
      [-0.52, 0.62, 0.82],
      [-0.12, 0.86, 1],
      [0.62, 0.8, 0.96],
      [0.88, 0.61, 0.73],
      [1.08, 0, 0],
    ],
    1.87,
    Math.PI * 2 - 1.87,
  );
  for (const [m, h, a] of [
    [blue, 0.043, 1.12],
    [led, 0.021, 1.09],
  ])
    shell(
      head,
      m,
      [
        [-0.08 - h, 0.852, 1.08, m === led ? 0.012 : 0, 0.13],
        [-0.08 + h, 0.852, 1.08, m === led ? 0.012 : 0, 0.13],
      ],
      -a,
      a,
    );
  shell(
    head,
    white,
    [
      [-1.01, 0.31, 0.39, 0.39],
      [-0.96, 0.4, 0.49, 0.35],
      [-0.74, 0.56, 0.67, 0.26, 0.12],
      [-0.61, 0.62, 0.79, 0.19, 0.26],
    ],
    -1.19,
    1.19,
  );
  for (const s of [-1, 1]) {
    const ear = add(head, new T.Group(), s * 0.8, 0.02, -0.06);
    [
      [dark, 0.48, 0.12],
      [steel, 0.415, 0.18],
      [glass, 0.39, 0.21],
      [blue, 0.33, 0.23],
      [led, 0.315, 0.24],
      [dark, 0.3, 0.25],
      [white, 0.259, 0.27],
      [steel, 0.08, 0.28],
    ].forEach(([m, r, h]) => disc(ear, m, 0, 0, 0, r, h, true));
    for (let i = 0; i < 12; i++)
      disc(
        ear,
        glass,
        s * 0.134,
        0.218 * Math.cos(i * 0.524),
        0.218 * Math.sin(i * 0.524),
        0.014,
        0.016,
        true,
      );
    box(head, steel, s * 0.647, -0.48, 0.13, 0.14, 0.83, 0.26).rotation.x =
      -0.52;
    disc(head, dark, s * 0.61, -0.67, 0.31, 0.14, 0.175, true);
    disc(head, steel, s * 0.61, -0.67, 0.31, 0.09, 0.19, true);
    for (let i = 0; i < 5; i++)
      box(
        head,
        dark,
        s * 0.51,
        -0.59 + i * 0.036,
        0.72,
        0.034,
        0.016,
        0.06,
      ).rotation.y = s * 0.69;
    for (let i = 0; i < 6; i++) {
      let x = s * (0.22 + i * 0.056);
      mesh(
        body,
        new T.TubeGeometry(
          new T.CatmullRomCurve3([
            new T.Vector3(x, 1.64, -0.24),
            new T.Vector3(x, 0.9, 0.13 - i * 0.076),
            new T.Vector3(x * 1.65, 0.16, 0.32),
          ]),
          20,
          0.045,
          10,
        ),
        i % 2 ? steel : dark,
      );
    }
    const shoulder = add(body, new T.Group(), s * 1.61, -0.7, 0);
    shoulder.rotation.z = -s * 0.29;
    disc(shoulder, dark, 0, 0, 0, 0.71, 1.2);
    shell(shoulder, white, [
      [-0.32, 0.81, 0.84],
      [0.23, 0.81, 0.81],
      [0.47, 0.74, 0.74],
      [0.65, 0.59, 0.59],
      [0.78, 0.32, 0.32],
      [0.81, 0, 0],
    ]);
    for (const [m, y] of [
      [steel, -0.36],
      [blue, -0.42],
      [white, -0.69],
    ])
      disc(shoulder, m, 0, y, 0, 0.79, m === white ? 0.44 : 0.044);
    for (let i = 0; i < 4; i++)
      box(
        shoulder,
        dark,
        0.08 * i,
        0.04,
        0.81 - i * i * 0.004,
        0.041,
        0.19,
        0.03,
      );
  }
  for (let i = 0; i < 13; i++)
    disc(
      body,
      i % 2 ? dark : steel,
      0,
      0.33 + i * 0.084,
      0,
      i % 2 ? 0.42 : 0.39,
      0.078,
    );
  for (const [m, y, r] of [
    [dark, 0.24, 0.89],
    [steel, 0.31, 0.82],
    [led, 0.375, 0.74],
    [dark, 0.42, 0.72],
  ])
    disc(body, m, 0, y, 0, r, 0.066);
  shell(body, dark, [
    [-2, 1.21, 0.8],
    [-0.48, 1.63, 0.93],
    [0.25, 1.23, 0.76],
  ]);
  for (let s of [-1, 1])
    shell(
      body,
      white,
      [
        [-1.65, 1.3, 1.02, 0, 0.41],
        [-0.79, 1.56, 1.09, 0, 0.43],
        [-0.35, 1.61, 1.02, 0, 0.4],
        [0.12, 1.31, 0.88, 0, 0.17],
        [0.24, 0.92, 0.79],
      ],
      s * 0.017,
      s * 1.19,
    );
  box(body, dark, 0, -0.52, 1.055, 0.56, 0.2, 0.08);
  box(body, led, 0, -0.52, 1.1, 0.36, 0.025, 0.02);
  for (const [color, power, x, y, z] of [
    [0xffffff, 2, -4, 6, 3],
    [0x6cb3d4, 3, 4, 2, -3],
    [0xbdeeff, 3, -4, 1, -2],
  ])
    add(scene, new T.DirectionalLight(color, power), x, y, z);
  add(head, new T.PointLight(0x008aff, 0.21, 1), 0, -0.08, 1.23);
  const rim = add(scene, new T.PointLight(0x77bbd6, 5, 7), 2, 1, 1);
  const halo = add(scene, new T.Group(), 0, 0.07, -2.05);
  const brushed = metal(0x8699aa, 0.24, 0.97);
  for (const [radius, gauge] of [
    [2.48, 0.047],
    [2.59, 0.01],
    [2.65, 0.016],
  ]) {
    mesh(halo, new T.TorusGeometry(radius, gauge, 16, 160), brushed);
  }
  let x = 0,
    y = 0,
    frame,
    last = 0;
  function move(e) {
    x = e.clientX / innerWidth - 0.5;
    y = e.clientY / innerHeight - 0.5;
  }
  function draw(time) {
    frame = requestAnimationFrame(draw);
    if (time - last < 32) return;
    last = time;
    const t = time * 0.001;
    halo.rotation.set(
      0.28 + 0.09 * Math.sin(t * 0.28),
      0.53 + 0.09 * Math.cos(t * 0.32),
      -0.35,
    );
    rim.position.set(2.4 + x * 2, 1.2 - y * 2, 1.3 + Math.sin(t * 0.75) * 0.6);
    rim.intensity = 4.5 + Math.sin(t * 1.6);
    body.rotation.y = -0.31 + 0.024 * Math.sin(t * 0.68);
    body.position.y = -1.34 + 0.021 * Math.sin(t * 1.65);
    head.rotation.y +=
      (-0.31 + x * 0.46 + 0.055 * Math.sin(t * 0.8) - head.rotation.y) * 0.07;
    head.rotation.x +=
      (0.065 + y * 0.34 + 0.025 * Math.cos(t) - head.rotation.x) * 0.07;
    renderer.render(scene, camera);
    canvas.style.opacity = 1;
  }
  head.rotation.y = -0.31;
  const resize = new ResizeObserver(() => {
    const w = canvas.clientWidth,
      h = canvas.clientHeight;
    if (!w || !h) return;
    renderer.setPixelRatio(Math.min(1.6, devicePixelRatio));
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
  });
  resize.observe(canvas);
  const view = new IntersectionObserver(([entry]) => {
    cancelAnimationFrame(frame);
    if (entry.isIntersecting) frame = requestAnimationFrame(draw);
  });
  view.observe(canvas);
  window.addEventListener("pointermove", move);
  return () => {
    resize.disconnect();
    view.disconnect();
    cancelAnimationFrame(frame);
    window.removeEventListener("pointermove", move);
    scene.traverse((o) => {
      o.geometry?.dispose();
      o.material?.dispose();
    });
    env.dispose();
    renderer.dispose();
  };
}
