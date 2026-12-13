// Offline studio for the editorial project covers. Run with Node and local Chrome.
import { chromium } from "playwright-core";
import { build } from "esbuild";
import { writeFileSync } from "node:fs";
const browser = await chromium.launch({
  channel: "chrome",
  args: ["--enable-unsafe-swiftshader"],
});
try {
  const page = await browser.newPage();
  const bundle = await build({
    stdin: {
      contents: `import * as T from 'three';import {RoundedBoxGeometry} from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';window.render=(${studio.toString()})(T,RoundedBoxGeometry)`,
      resolveDir: process.cwd(),
    },
    bundle: true,
    write: false,
  });
  await page.addScriptTag({ content: bundle.outputFiles[0].text });
  for (const name of [
    "agrimind",
    "fala7bot",
    "cheating",
    "volta",
    "sahbi",
    "reviewsense",
    "rag-chatbot",
    "thymio",
  ]) {
    const url = await page.evaluate((key) => window.render(key), name);
    writeFileSync(
      "public/titanium/" + name + ".webp",
      Buffer.from(url.split(",")[1], "base64"),
    );
  }
} finally {
  await browser.close();
}

function studio(T, Rounded) {
  const renderer = new T.WebGLRenderer({ antialias: true, alpha: true });
  renderer.setSize(1120, 760);
  const scene = new T.Scene(),
    camera = new T.PerspectiveCamera(36, 1120 / 760, 0.1, 80);
  camera.position.z = 8;
  const canvas = document.createElement("canvas");
  canvas.width = 1024;
  canvas.height = 512;
  const ctx = canvas.getContext("2d");
  ctx.fillStyle = "#061122";
  ctx.fillRect(0, 0, 1024, 512);
  for (const [x, y, w, h, tint] of [
    [0, 70, 1024, 80, "#ebf6ff"],
    [190, 185, 160, 210, "white"],
    [470, 175, 25, 220, "#63dcff"],
    [650, 220, 210, 150, "#bfd3e7"],
    [0, 395, 1024, 29, "#4280bb"],
  ]) {
    ctx.fillStyle = tint;
    ctx.fillRect(x, y, w, h);
  }
  const env = new T.CanvasTexture(canvas);
  env.mapping = T.EquirectangularReflectionMapping;
  env.colorSpace = T.SRGBColorSpace;
  scene.environment = env;
  scene.environmentIntensity = 1.5;
  const make = (color, roughness = 0.21, metalness = 0.92) =>
    new T.MeshStandardMaterial({ color, roughness, metalness });
  const silver = make(0xc0cddb),
    ink = make(0x24303c, 0.26, 0.7),
    chrome = make(0xf4f8ff, 0.115),
    blue = make(0x3a99aa, 0.3, 0.8),
    light = new T.MeshBasicMaterial({ color: 0x9fefff });
  const key = new T.DirectionalLight(0xfffaff, 2.4);
  key.position.set(-4, 6, 2);
  scene.add(key);
  const rim = new T.DirectionalLight(0x59ceff, 4.7);
  rim.position.set(1, 2, -3);
  scene.add(rim);
  const g = new T.Group();
  scene.add(g);
  function mesh(geo, m, x = 0, y = 0, z = 0) {
    const obj = new T.Mesh(geo, m);
    obj.position.set(x, y, z);
    g.add(obj);
    return obj;
  }
  function plate(w, h, d, m, z = 0, x = 0, y = 0) {
    return mesh(new Rounded(w, h, d, 3, Math.min(0.11, d / 3)), m, x, y, z);
  }
  function ring(r, t, m, z = 0) {
    return mesh(new T.TorusGeometry(r, t, 24, 144), m, 0, 0, z);
  }
  function orb(r, x, y, z, material = chrome) {
    const geo = new T.SphereGeometry(r, 112, 88),
      p = geo.attributes.position;
    for (let i = 0; i < p.count; i++) {
      const v = new T.Vector3().fromBufferAttribute(p, i);
      const f =
        1 +
        0.088 * Math.sin(v.x * 3 + v.z) * Math.cos(v.y * 4) +
        0.065 * Math.cos(v.y * 2 + v.z * 3);
      p.setXYZ(i, v.x * f, v.y * f, v.z * f);
    }
    geo.computeVertexNormals();
    mesh(geo, material, x, y, z);
  }
  return (name) => {
    g.clear();
    g.rotation.set(0, 0, 0);
    if (name === "agrimind") {
      g.rotation.set(-0.83, 0.24, -0.62);
      plate(4, 4, 0.28, ink);
      plate(3.55, 3.55, 0.14, silver, 0.16);
      plate(3.41, 3.41, 0.12, ink, 0.23);
      plate(2.84, 2.84, 0.09, light, 0.3);
      plate(2.81, 2.81, 0.17, chrome, 0.38);
      plate(2.63, 2.63, 0.1, ink, 0.47);
      for (let i = 0; i < 42; i++) {
        const a = (i - 20.5) * 0.09;
        for (const s of [-1, 1]) {
          plate(0.037, 0.58, 0.05, silver, 0.09, a, s * 2.15);
          plate(0.58, 0.037, 0.05, silver, 0.09, s * 2.15, a);
        }
      }
      for (let i = -12; i <= 12; i++)
        for (let j = -12; j <= 12; j++) {
          const vein = Math.abs(i + j * 0.44);
          if (vein < 8 * Math.cos(j * 0.12) && Math.abs(i + j) > 0.6)
            plate(
              0.062,
              0.062,
              0.025,
              (i + j) % 4 === 0 ? light : blue,
              0.53,
              i * 0.09,
              j * 0.09,
            );
        }
    }
    if (name === "fala7bot") {
      g.rotation.set(0.38, -0.55, -0.31);
      for (let i = 0; i < 13; i++)
        ring(
          1.7 - 0.58 * Math.abs(Math.sin(i * 0.27)),
          0.088,
          i === 5 ? light : silver,
          (i - 6) * 0.23,
        );
      orb(0.68, 0, 0, 0, blue);
    }
    if (name === "cheating") {
      g.rotation.set(0.42, -0.45, 0.15);
      for (let i = 0; i < 19; i++)
        ring(
          2.05 - i * 0.072,
          0.095,
          [1, 7, 12].includes(i) ? chrome : ink,
          i * 0.085 - 0.8,
        );
      ring(0.78, 0.02, light, 0.74);
      orb(0.67, 0, 0, 0.68, blue);
      for (let j = 0; j < 90; j++) {
        const a = (j * Math.PI) / 45;
        plate(
          0.02,
          0.13,
          0.06,
          silver,
          -0.62,
          2 * Math.sin(a),
          2 * Math.cos(a),
        ).rotation.z = -a;
      }
    }
    if (name === "volta") {
      g.rotation.set(-0.45, 0.55, 0.35);
      for (let i = 0; i < 5; i++) {
        plate(
          3.65,
          2.23,
          0.14,
          [ink, blue, silver, ink, chrome][i],
          (i - 2) * 0.48,
        );
      }
      for (let j = 0; j < 12; j++)
        ring(0.3, 0.014, ink, 1.04).position.x = 0.6 + j * 0.05;
    }
    if (name === "sahbi") {
      g.rotation.set(0.1, 0.4, 0.19);
      for (let i = -32; i <= 32; i++)
        mesh(
          new T.CapsuleGeometry(
            0.048,
            0.22 +
              3.3 *
                Math.exp(-i * i * 0.003) *
                (0.23 + 0.77 * Math.cos(i * 0.28) ** 2),
            8,
            16,
          ),
          i % 13 === 0 ? light : chrome,
          i * 0.119,
          0,
          0.46 * Math.sin(i * 0.24),
        );
    }
    if (name === "reviewsense") {
      orb(1.55, -0.5, 0.04, 0);
      orb(0.73, 1.66, -0.48, 0.2, blue);
      orb(0.36, 1.34, 0.88, 0.25);
      orb(0.16, -2, 1.04, 0.8);
      orb(0.2, -1.85, -1.2, 0.52);
    }
    if (name === "rag-chatbot") {
      g.rotation.set(0.75, -0.42, -0.54);
      for (let i = 0; i < 13; i++)
        plate(
          3,
          3,
          0.09,
          i === 7 ? light : i % 3 === 0 ? ink : silver,
          (i - 6) * 0.218,
        ).rotation.z = i * 0.064;
    }
    if (name === "thymio") {
      g.rotation.set(0.84, 0.24, 0.35);
      for (let i = 0; i < 8; i++)
        ring(0.44 + i * 0.32, 0.032, i === 3 ? light : chrome);
      for (let i = 0; i < 68; i++) {
        const a = i * 0.0924;
        plate(
          0.035,
          0.27,
          0.12,
          blue,
          0.12,
          2.6 * Math.sin(a),
          2.6 * Math.cos(a),
        ).rotation.z = -a;
      }
      orb(0.43, 0, 0, 0.35);
    }
    renderer.render(scene, camera);
    const result = renderer.domElement.toDataURL("image/webp", 0.9);
    g.children.forEach((o) => o.geometry.dispose());
    return result;
  };
}
