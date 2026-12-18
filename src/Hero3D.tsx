import { useEffect, useRef } from "react";
import {
  ACESFilmicToneMapping, AmbientLight, DirectionalLight, Group, Material, Mesh, PMREMGenerator, PerspectiveCamera,
  PointLight, SRGBColorSpace, Scene, WebGLRenderer,
  BoxGeometry, CylinderGeometry, MeshStandardMaterial, SphereGeometry,
} from "three";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";

const ACCENT = 0xfacc15;

/** A stack of books with a graduation cap on top. */
function build() {
  const colours = [0x1236a8, 0xd9a900, 0x1f5a3f, 0x9a2f1b]
  const pages = new MeshStandardMaterial({ color: 0xf6f1e4, roughness: 0.9 });
  const stack = new Group();
  const widths = [3.0, 2.6, 2.8, 2.3];
  const twist = [0.0, 0.18, -0.12, 0.1];
  let y = 0;
  colours.forEach((c, i) => {
    const cover = new MeshStandardMaterial({ color: c, roughness: 0.55 });
    const book = new Group();
    book.add(new Mesh(new BoxGeometry(widths[i], 0.5, 2.0), cover));
    const leaves = new Mesh(new BoxGeometry(widths[i] - 0.12, 0.38, 1.9), pages);
    leaves.position.x = 0.07;
    book.add(leaves);
    const spine = new Mesh(new BoxGeometry(0.12, 0.52, 2.02), cover);
    spine.position.x = -widths[i] / 2 + 0.06;
    book.add(spine);
    book.position.y = y + 0.25;
    book.rotation.y = twist[i];
    stack.add(book);
    y += 0.5;
  });
  const dark = new MeshStandardMaterial({ color: 0x14231d, roughness: 0.5 });
  const gold = new MeshStandardMaterial({ color: 0xfacc15, roughness: 0.3, metalness: 0.5 });
  const cap = new Group();
  const board = new Mesh(new BoxGeometry(2.3, 0.1, 2.3), dark);
  board.position.y = 0.45;
  board.rotation.y = Math.PI / 4;
  const crown = new Mesh(new CylinderGeometry(0.75, 0.85, 0.5, 28), dark);
  crown.position.y = 0.15;
  const knob = new Mesh(new SphereGeometry(0.08, 12, 8), gold);
  knob.position.y = 0.52;
  const cord = new Mesh(new CylinderGeometry(0.025, 0.025, 1.1, 8), gold);
  cord.position.set(0.95, 0.0, 0.95);
  const tassel = new Mesh(new CylinderGeometry(0.07, 0.12, 0.3, 10), gold);
  tassel.position.set(0.95, -0.6, 0.95);
  cap.add(board, crown, knob, cord, tassel);
  cap.position.y = y + 0.35;
  cap.rotation.z = 0.05;
  const rig = new Group();
  rig.add(stack, cap);
  rig.position.y = -1.6;
  rig.scale.setScalar(0.85);
  const group = new Group();
  group.add(rig);
  const tick = (t: number, px: number, py: number) => {
    rig.rotation.y = -0.5 + t * 0.32 + px * 0.25;
    rig.rotation.x = 0.22 + py * 0.1;
    cap.position.y = y + 0.35 + Math.sin(t * 1.4) * 0.12;
    cap.rotation.y = Math.sin(t * 0.8) * 0.25;
  };
  return { group, tick };
}

/** A stack of books and a cap that turn slowly and leans towards the pointer. Drawing stops off screen and in hidden tabs. */
export default function Hero3D() {
  const box = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const host = box.current;
    if (!host) return;
    const renderer = new WebGLRenderer({ antialias: true, alpha: true, powerPreference: "low-power" });
    renderer.setPixelRatio(Math.min(devicePixelRatio, 1.5));
    renderer.outputColorSpace = SRGBColorSpace;
    renderer.toneMapping = ACESFilmicToneMapping;
    host.appendChild(renderer.domElement);

    const scene = new Scene();
    const pmrem = new PMREMGenerator(renderer);
    scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
    scene.add(new AmbientLight(0xffffff, 0.45));
    const key = new DirectionalLight(0xffffff, 2.6);
    key.position.set(3, 4, 5);
    scene.add(key);
    const accent = new PointLight(ACCENT, 60, 16);
    accent.position.set(-3.5, -1, 3);
    scene.add(accent);

    const { group, tick } = build();
    scene.add(group);

    const camera = new PerspectiveCamera(32, 1, 0.1, 50);
    camera.position.set(0, 0.4, 11);

    const size = () => {
      const { width, height } = host.getBoundingClientRect();
      renderer.setSize(width, height, false);
      camera.aspect = width / Math.max(height, 1);
      camera.updateProjectionMatrix();
    };
    size();
    const resize = new ResizeObserver(size);
    resize.observe(host);

    let px = 0;
    let py = 0;
    const move = (e: PointerEvent) => {
      px = (e.clientX / innerWidth - 0.5) * 2;
      py = (e.clientY / innerHeight - 0.5) * 2;
    };
    addEventListener("pointermove", move, { passive: true });

    let onScreen = true;
    const seen = new IntersectionObserver(([e]) => (onScreen = e.isIntersecting));
    seen.observe(host);

    let frame = 0;
    let turn = 0;
    let last = performance.now();
    const draw = (now: number) => {
      frame = requestAnimationFrame(draw);
      if (!onScreen || document.hidden) {
        last = now;
        return;
      }
      turn += (now - last) / 1000;
      last = now;
      tick(turn, px, py);
      renderer.render(scene, camera);
    };
    frame = requestAnimationFrame(draw);

    return () => {
      cancelAnimationFrame(frame);
      removeEventListener("pointermove", move);
      resize.disconnect();
      seen.disconnect();
      scene.traverse((o) => {
        if (!(o instanceof Mesh)) return;
        o.geometry.dispose();
        (Array.isArray(o.material) ? o.material : [o.material]).forEach((m: Material) => m.dispose());
      });
      scene.environment?.dispose();
      pmrem.dispose();
      renderer.dispose();
      renderer.domElement.remove();
    };
  }, []);

  return <div ref={box} className="pointer-events-none absolute inset-y-0 right-0 hidden w-[42%] md:block" aria-hidden />;
}
