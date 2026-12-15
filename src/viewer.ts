import * as T from "three";
import { OrbitControls } from "three/examples/jsm/controls/OrbitControls.js";
export function display(root: HTMLElement, url: string) {
  const r = new T.WebGLRenderer({ antialias: true, alpha: true });
  root.append(r.domElement);
  r.setPixelRatio(Math.min(2, devicePixelRatio));
  const scene = new T.Scene(),
    cam = new T.PerspectiveCamera(38, 1, 0.01, 100);
  cam.position.set(0.75, 0.35, 4);
  const controls = new OrbitControls(cam, r.domElement);
  controls.enablePan = false;
  controls.minDistance = 1;
  controls.maxDistance = 10;
  controls.minAzimuthAngle = -1.48;
  controls.maxAzimuthAngle = 1.48;
  const draw = () => r.render(scene, cam);
  const frame = new T.Group();
  scene.add(frame, new T.HemisphereLight(0xfff8eb, 0xc4d1dc, 1.5));
  const light = new T.DirectionalLight(0xffebc0, 3);
  light.position.set(2, 4, 3);
  scene.add(light);
  let aspect = 1,
    closed = false;
  function resize() {
    const w = root.clientWidth,
      h = root.clientHeight;
    if (!w || !h) return;
    r.setSize(w, h);
    cam.aspect = w / h;
    cam.updateProjectionMatrix();
    frame.scale.setScalar(Math.min(1.75, (cam.aspect * 2.1) / (aspect + 0.18)));
    frame.position.y = 0.13;
    draw();
  }
  const tex = new T.TextureLoader().load(url, () => {
    if (closed) return;
    tex.colorSpace = T.SRGBColorSpace;
    aspect = tex.image.width / tex.image.height;
    const wood = new T.MeshStandardMaterial({ color: 0x502611 });
    const gold = new T.MeshStandardMaterial({
      color: 0xd2a35e,
      metalness: 0.23,
    });
    function part(w, h, z, d, m) {
      let obj = new T.Mesh(new T.BoxGeometry(w, h, d), m);
      obj.position.z = z;
      frame.add(obj);
    }
    part(aspect + 0.16, 1.16, 0, 0.075, wood);
    part(aspect + 0.14, 1.14, 0.04, 0.012, gold);
    part(
      aspect + 0.12,
      1.12,
      0.05,
      0.012,
      new T.MeshBasicMaterial({ color: 0xfff7e5 }),
    );
    part(aspect, 1, 0.06, 0.005, new T.MeshBasicMaterial({ map: tex }));
    resize();
  });
  const watch = new ResizeObserver(resize);
  watch.observe(root);
  controls.addEventListener("change", draw);
  controls.update();
  return () => {
    closed = true;
    watch.disconnect();
    controls.dispose();
    tex.dispose();
    frame.children.forEach((o: any) => {
      o.geometry.dispose();
      o.material.dispose();
    });
    r.dispose();
  };
}
