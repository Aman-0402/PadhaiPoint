// Dev only, not part of the build. Renders each subject model: run `npm run dev`, then in the browser console
// `(await import("/src/stills.ts")).shoot()` returns [file name, webp data URL] pairs for public/photos/.
import { chalkboard } from "./board3d";
import { makeSubject } from "./models";
import { SUBJECTS } from "./quiz";
import { makeStudio } from "./studio";

export async function shoot() {
  const host = document.createElement("div");
  host.style.cssText = "position:fixed;left:0;top:0;width:800px;height:600px;z-index:9999";
  document.body.append(host);
  const studio = makeStudio(host, { fov: 30, preserve: true, shadows: false });
  const { renderer, scene, camera, sun } = studio;
  renderer.setPixelRatio(1);
  studio.fit(() => {});
  sun.position.set(3, 5, 8);
  scene.background = chalkboard(1466, 1100);
  camera.position.set(0, 0.9, 6.4);
  camera.lookAt(0, 0, 0);
  const shots: [string, string][] = [];
  for (const subject of SUBJECTS) {
    const model = makeSubject(subject.id);
    model.update(2.6);
    scene.add(model.group);
    renderer.render(scene, camera);
    shots.push([`subject-${subject.id}`, renderer.domElement.toDataURL("image/webp", 0.86)]);
    scene.remove(model.group);
  }
  studio.dispose();
  host.remove();
  return shots;
}
