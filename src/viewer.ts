import * as T from "three";
import { OrbitControls } from "three/examples/jsm/controls/OrbitControls.js";
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader.js";
import { MeshoptDecoder } from "three/examples/jsm/libs/meshopt_decoder.module.js";
import { checkGLB, type Theme } from "./catalog";

type View = { url: string; scan: boolean; yaw: number; theme: Theme };
function dispose(obj: T.Object3D) {
  const maps = new Set<T.Texture>();
  obj.traverse((o) => {
    if (!(o instanceof T.Mesh)) return;
    o.geometry.dispose();
    for (const m of [o.material].flat()) {
      for (const v of Object.values(m)) if (v instanceof T.Texture) maps.add(v);
      m.dispose();
    }
  });
  for (const t of maps) {
    t.dispose();
    if (typeof ImageBitmap !== "undefined" && t.image instanceof ImageBitmap)
      t.image.close();
  }
}

async function load(view: View, signal: AbortSignal) {
  if (view.scan) {
    const r = await fetch(view.url, { signal });
    if (!r.ok) throw Error("Missing model");
    const data = await r.arrayBuffer();
    checkGLB(data);
    const loader = new GLTFLoader().setMeshoptDecoder(MeshoptDecoder);
    const gltf = await loader.parseAsync(data, "");
    return gltf.scene;
  }
  const tex = await new T.TextureLoader().loadAsync(view.url);
  tex.colorSpace = T.SRGBColorSpace;
  const w = tex.image.width / tex.image.height;
  const frame = new T.Group();
  function layer(
    width: number,
    h: number,
    z: number,
    d: number,
    m: T.Material,
  ) {
    let o = new T.Mesh(new T.BoxGeometry(width, h, d), m);
    o.position.z = z;
    frame.add(o);
  }
  layer(
    w + 0.16,
    1.16,
    0,
    0.075,
    new T.MeshStandardMaterial({ color: 0x482717 }),
  );
  layer(
    w + 0.14,
    1.14,
    0.04,
    0.012,
    new T.MeshStandardMaterial({
      color: 0xe9ba71,
      metalness: 0.18,
      roughness: 0.36,
    }),
  );
  layer(
    w + 0.116,
    1.116,
    0.05,
    0.012,
    new T.MeshBasicMaterial({ color: 0xfff7e5 }),
  );
  layer(w, 1, 0.06, 0.005, new T.MeshBasicMaterial({ map: tex }));
  return frame;
}

export function display(root: HTMLElement, view: View) {
  const renderer = new T.WebGLRenderer({ antialias: true, alpha: true });
  renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
  root.append(renderer.domElement);
  const scene = new T.Scene(),
    cam = new T.PerspectiveCamera(28, 1, 0.01, 150);
  const controls = new OrbitControls(cam, renderer.domElement);
  controls.enablePan = false;
  if (!view.scan) {
    controls.minAzimuthAngle = -1.47;
    controls.maxAzimuthAngle = 1.47;
  }
  controls.autoRotateSpeed = 1.5;
  const warm = view.theme === "nile";
  scene.add(new T.HemisphereLight(0xfff6e5, 0xd5d8df, 1.88));
  function light(c: number, p: number, x: number, y: number, z: number) {
    const lamp = new T.DirectionalLight(c, p);
    lamp.position.set(x, y, z);
    scene.add(lamp);
  }
  light(warm ? 0xffdfaa : 0xffefd9, 2.85, -4, 6, 4);
  light(view.theme === "jade" ? 0xc3fff7 : 0xffe1bf, 1.33, 4, 1, 2);
  light(0xffd38e, 3.45, 1, 3, -3);
  const group = new T.Group();
  scene.add(group);
  const job = new AbortController();
  let dist = 5,
    partHeight = 1,
    partWidth = 1,
    closed = false,
    frame = 0;
  let lid: T.Object3D | undefined, body: T.Object3D | undefined;
  function draw() {
    renderer.render(scene, cam);
  }
  function rotate(on: boolean) {
    cancelAnimationFrame(frame);
    controls.autoRotate = on;
    let last = performance.now();
    function turn(t: number) {
      if (!controls.autoRotate || closed) return;
      controls.update(Math.min(0.1, (t - last) / 1000));
      last = t;
      frame = requestAnimationFrame(turn);
    }
    if (on) frame = requestAnimationFrame(turn);
  }
  function reset() {
    rotate(false);
    cam.position.set(view.scan ? 0 : dist * 0.09, dist * 0.055, dist);
    controls.update();
    draw();
  }
  function resize() {
    let w = root.clientWidth,
      h = root.clientHeight;
    if (!w || !h || closed) return;
    renderer.setSize(w, h);
    cam.aspect = w / h;
    cam.updateProjectionMatrix();
    dist =
      Math.max(partHeight / 0.85, partWidth / (cam.aspect * 0.86)) /
        (2 * Math.tan(T.MathUtils.degToRad(14))) +
      0.19;
    controls.minDistance = 0.68;
    controls.maxDistance = dist * 2.8;
    reset();
  }
  function part(which: "both" | "body" | "lid") {
    if (lid && body) {
      lid.visible = which !== "body";
      body.visible = which !== "lid";
    }
    group.position.set(0, 0, 0);
    group.scale.setScalar(1);
    group.rotation.y = T.MathUtils.degToRad(view.yaw);
    group.updateMatrixWorld(true);
    const box = new T.Box3();
    group.traverseVisible((o) => {
      if (o instanceof T.Mesh) {
        o.geometry.computeBoundingBox();
        box.union(o.geometry.boundingBox.clone().applyMatrix4(o.matrixWorld));
      }
    });
    const size = box.getSize(new T.Vector3()),
      center = box.getCenter(new T.Vector3());
    const scale = 1 / Math.max(size.x, size.y, size.z);
    if (!Number.isFinite(scale)) throw Error("Empty model");
    group.scale.setScalar(scale);
    group.position.copy(center).multiplyScalar(-scale);
    partHeight = size.y * scale;
    partWidth = Math.max(size.x, size.z) * scale;
    resize();
  }
  controls.addEventListener("change", draw);
  const watch = new ResizeObserver(resize);
  watch.observe(root);
  const ready = load(view, job.signal).then((obj) => {
    if (closed) {
      dispose(obj);
      return false;
    }
    group.add(obj);
    lid = obj.getObjectByName("Lid");
    body = obj.getObjectByName("Body");
    part("both");
    return !!lid && !!body;
  });
  return {
    ready,
    reset,
    rotate,
    part,
    close() {
      closed = true;
      job.abort();
      rotate(false);
      watch.disconnect();
      controls.dispose();
      dispose(scene);
      renderer.dispose();
      renderer.domElement.remove();
    },
  };
}

// Reuse the gallery's lights, fit and orientation for a new model's cover.
export async function makeCover(file: Blob, theme: Theme, yaw = 0) {
  const root = document.createElement("div");
  root.style.cssText =
    "position:fixed;left:-4000px;top:0;width:960px;height:960px";
  document.body.append(root);
  const url = URL.createObjectURL(file);
  let view: ReturnType<typeof display> | undefined;
  try {
    view = display(root, { url, scan: true, yaw, theme });
    await view.ready;
    view.reset();
    return await new Promise<Blob>((resolve, reject) =>
      root
        .querySelector("canvas")!
        .toBlob(
          (b) =>
            b?.type === "image/webp" ? resolve(b) : reject(Error("WebP")),
          "image/webp",
          0.91,
        ),
    );
  } finally {
    view?.close();
    root.remove();
    URL.revokeObjectURL(url);
  }
}
