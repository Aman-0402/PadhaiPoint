// The opening scene: books land in a stack, a graduation cap drops on top and an atom circles it all.
import { Group, SphereGeometry, TorusGeometry } from "three";
import { add, box, cyl, mat } from "./kit";
import { makeStudio } from "./studio";

const clamp = (v: number) => Math.min(1, Math.max(0, v));
const settle = (t: number, a: number, b: number) => {
  const v = clamp((t - a) / (b - a)) - 1;
  return 1 + v * v * (2.4 * v + 1.4);
};

export function startLoader(host: HTMLElement) {
  const studio = makeStudio(host, { fov: 30, shadows: false });
  const { renderer, scene, camera } = studio;
  const all = new Group();
  scene.add(all);
  const paper = mat(0xf5efe0);
  const gold = mat(0xf4d03f, { metalness: 0.7, roughness: 0.25 });

  const books = [[0x2d5c9e, 3.4, 0.62, 0.3], [0xa8456b, 3.1, 0.55, -0.22], [0x1f8a63, 2.8, 0.5, 0.12]] as const;
  let y = -1.9;
  const stack = books.map(([colour, w, h, turn], i) => {
    const book = new Group();
    const cover = mat(colour, { roughness: 0.45 });
    for (const k of [-1, 1]) box(book, w, 0.09, w * 0.72, cover, 0, (k * h) / 2, 0);
    box(book, w - 0.12, h - 0.06, w * 0.72 - 0.12, paper, 0.05, 0, 0);
    box(book, 0.12, h + 0.09, w * 0.72, cover, -w / 2 + 0.06, 0, 0);
    for (const k of [-0.12, 0.12]) box(book, 0.02, 0.05, w * 0.6, gold, -w / 2 - 0.005, k, 0);
    const rest = y + h / 2 + 0.05;
    y = rest + h / 2 + 0.05;
    all.add(book);
    return { book, rest, turn, at: 0.15 + i * 0.4, side: i % 2 ? 1 : -1 };
  });

  const cap = new Group();
  const black = mat(0x14181c, { roughness: 0.55 });
  cyl(cap, 0.66, 0.74, 0.55, black, 0, 0, 0, 40);
  box(cap, 2.15, 0.09, 2.15, black, 0, 0.32, 0).rotation.y = Math.PI / 4;
  cyl(cap, 0.11, 0.11, 0.09, gold, 0, 0.4, 0, 16);
  const tassel = new Group();
  box(tassel, 1.15, 0.035, 0.035, gold, 0.58, 0, 0);
  cyl(tassel, 0.025, 0.025, 0.7, gold, 1.15, -0.35, 0, 8);
  cyl(tassel, 0.07, 0.13, 0.32, gold, 1.15, -0.78, 0, 16);
  tassel.position.y = 0.4;
  cap.add(tassel);
  all.add(cap);

  const rings = [0, 1].map((i) => {
    const holder = new Group();
    holder.rotation.set(Math.PI / 2 + (i ? -0.5 : 0.5), 0, i ? 0.4 : -0.4);
    add(holder, new TorusGeometry(3.1, 0.018, 8, 160), mat(0xf5efe0, { emissive: 0xf5efe0, emissiveIntensity: 0.4 }));
    const electron = add(holder, new SphereGeometry(0.13, 20, 16), mat(0xf4d03f, { emissive: 0xf4d03f, emissiveIntensity: 1.5 }));
    all.add(holder);
    return { holder, electron, speed: i ? -2.4 : 2 };
  });

  let distance = 14;
  studio.fit((aspect) => {
    distance = Math.max(13.5, 3.7 / (Math.tan((15 * Math.PI) / 180) * aspect));
  });

  let frame = 0;
  const t0 = performance.now();
  const draw = (now: number) => {
    frame = requestAnimationFrame(draw);
    const t = (now - t0) / 1000;
    for (const s of stack) {
      const k = settle(t, s.at, s.at + 0.55);
      s.book.visible = t >= s.at;
      s.book.position.set((1 - k) * s.side * 7, s.rest, 0);
      s.book.rotation.y = s.turn + (1 - k) * s.side * 1.5;
    }
    const drop = settle(t, 1.45, 2.15);
    cap.visible = t >= 1.45;
    cap.position.y = y + 0.28 + (1 - drop) * 5;
    cap.rotation.y = 0.5 + (1 - drop) * 4;
    tassel.rotation.z = -Math.sin(Math.max(0, t - 1.9) * 6) * 0.3 * Math.max(0, 1 - (t - 1.9) * 0.6);
    rings.forEach((r, i) => {
      const k = clamp((t - 2.1 - i * 0.15) / 0.5);
      r.holder.visible = k > 0;
      r.holder.scale.setScalar(Math.max(0.001, k));
      r.electron.position.set(Math.cos(t * r.speed) * 3.1, Math.sin(t * r.speed) * 3.1, 0);
    });
    all.rotation.y = -0.5 + t * 0.22;
    const push = clamp((t - 3.3) / 1.3);
    camera.position.set(0, 3.4, distance - push * push * 3.5);
    camera.lookAt(0, -1.15, 0);
    renderer.render(scene, camera);
  };
  frame = requestAnimationFrame(draw);

  return () => {
    cancelAnimationFrame(frame);
    studio.dispose();
  };
}
