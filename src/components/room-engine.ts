import * as T from "three";
import { OrbitControls } from "three/examples/jsm/controls/OrbitControls.js";
import { SVGRenderer } from "three/examples/jsm/renderers/SVGRenderer.js";

export function mountRoom(host: HTMLDivElement, choose: (i: number) => void) {
  const scene = new T.Scene(),
    camera = new T.OrthographicCamera(-9, 9, 7, -7, 0.1, 100);
  const context = document
    .createElement("canvas")
    .getContext("webgl2", { antialias: true, alpha: true });
  const webgl = context
    ? new T.WebGLRenderer({
        canvas: context.canvas as HTMLCanvasElement,
        context,
        antialias: true,
        alpha: true,
      })
    : null;
  const renderer = webgl ?? new SVGRenderer();
  if (webgl) {
    webgl.setPixelRatio(Math.min(window.devicePixelRatio, 1.5));
    webgl.shadowMap.enabled = true;
    webgl.shadowMap.autoUpdate = false;
    webgl.shadowMap.needsUpdate = true;
    webgl.shadowMap.type = T.PCFShadowMap;
  } else if (renderer instanceof SVGRenderer) {
    renderer.setClearColor(new T.Color("#ffffff"), 0);
  }
  const canvas = renderer.domElement;
  host.appendChild(canvas);
  const controls = new OrbitControls(camera, canvas);
  controls.enablePan = false;
  controls.enableZoom = false;
  controls.minPolarAngle = 0.46;
  controls.maxPolarAngle = 1.32;
  controls.minAzimuthAngle = -0.12;
  controls.maxAzimuthAngle = 1.22;
  controls.target.set(0, 1, 0);
  const hemi = new T.HemisphereLight(0xf7fbff, 0x97abc6, 1.95);
  const sun = new T.DirectionalLight(0xffffff, 2.1);
  sun.position.set(6, 12, 8);
  sun.castShadow = true;
  Object.assign(sun.shadow.camera, {
    left: -10,
    right: 10,
    top: 10,
    bottom: -10,
    near: 0.5,
    far: 40,
  });
  sun.shadow.mapSize.set(1024, 1024);
  sun.shadow.normalBias = 0.025;
  sun.shadow.bias = -0.0003;
  scene.add(hemi, sun);
  const boxGeometry = new T.BoxGeometry(1, 1, 1);
  const materials = new Map<string, T.Material>();
  const targets: T.Object3D[] = [];
  let restoreStart = 0,
    selected = 0,
    fault = 0,
    dirty = true,
    visible = true,
    frame = 0;
  const midnight = 0x132948,
    metal = 0x344d69,
    blue = 0x1265f3,
    ice = 0xd6e5f5,
    white = 0xf9fcff,
    green = 0x23ee98;
  const groups = Array.from({ length: 8 }, (_, id) => {
    const g = new T.Group();
    g.userData.id = id;
    scene.add(g);
    return g;
  });
  let parent: T.Object3D = scene;
  function paint(color: number, lit = false) {
    const key = color + ":" + lit;
    if (!materials.has(key))
      materials.set(
        key,
        lit
          ? new T.MeshBasicMaterial({ color })
          : new T.MeshStandardMaterial({
              color,
              roughness: 0.68,
              metalness: 0.08,
            }),
      );
    return materials.get(key)!;
  }
  function box(
    x: number,
    y: number,
    z: number,
    w: number,
    h: number,
    d: number,
    c: number,
    lit = false,
  ) {
    const mesh = new T.Mesh(boxGeometry, paint(c, lit));
    mesh.position.set(x, y, z);
    mesh.scale.set(w, h, d);
    mesh.castShadow = h > 0.18 && !lit;
    mesh.receiveShadow = !lit;
    parent.add(mesh);
    return mesh;
  }
  function area(i: number, x: number, z: number) {
    parent = groups[i];
    parent.position.set(x, 0, z);
    targets.push(parent);
  }
  // Raised floor, cutaway walls and cable trays.
  box(0, -0.32, 0, 12.4, 0.52, 9.6, 0x85a4c9);
  box(0, -0.08, 0, 12.5, 0.18, 9.7, 0xf1f7ff);
  box(0, -0.35, 4.81, 11.9, 0.07, 0.035, blue, true);
  box(0, 1.96, -4.66, 12.45, 3.94, 0.23, ice);
  box(-6.1, 1.96, 0, 0.23, 3.94, 9.45, ice);
  box(0, 3.97, -4.66, 12.5, 0.12, 0.28, white);
  box(-6.1, 3.97, 0, 0.28, 0.12, 9.5, white);
  for (const y of [0.38, 3.5]) {
    box(0, y, -4.52, 12.1, 0.095, 0.05, blue);
    box(-5.96, y, 0, 0.05, 0.095, 9.2, blue);
  }
  for (const x of [-4, 0, 4]) box(x, 3.12, -4.48, 2.65, 0.09, 0.1, white, true);
  for (const z of [-2.8, 0.3, 3.4])
    box(-5.94, 3.17, z, 0.1, 0.1, 1.7, white, true);
  for (const x of [-2.9, 1.85]) box(x, 0.024, 0.4, 0.045, 0.018, 6.7, 0x70a3cd);
  const lights: T.Mesh[] = [];
  function cabinet(x: number, units: number, height: number, accent: number) {
    box(x, height / 2, 0, 1.07, height, 1.24, midnight);
    box(x, height + 0.02, 0, 1.1, 0.08, 1.25, metal);
    for (const dx of [-0.512, 0.512])
      box(x + dx, height / 2, 0.63, 0.05, height, 0.06, 0x8094ad);
    box(x, height - 0.115, 0.65, 0.91, 0.08, 0.04, accent, true);
    for (let j = 0; j < units; j++) {
      const y = 0.2 + (j * (height - 0.47)) / units;
      box(x, y, 0.65, 0.89, 0.138, 0.075, j % 2 ? 0x293e59 : 0x435972);
      if (webgl) box(x - 0.08, y, 0.694, 0.53, 0.055, 0.02, 0x081525);
      const led = box(x + 0.31, y, 0.702, 0.08, 0.045, 0.02, green, true);
      if (j === units - 1) lights.push(led);
    }
  }
  area(0, -0.9, -1.66);
  for (let i = -1; i <= 1; i++)
    cabinet(i * 1.24, webgl ? 12 : 6, 2.92, 0x4f9bff);
  const hinge = new T.Group();
  hinge.position.set(-0.53, 0, 0.76);
  parent.add(hinge);
  parent = hinge;
  for (const x of [0, 1.04]) box(x, 1.48, 0, 0.055, 2.87, 0.07, 0x50647a);
  for (const y of [0.06, 2.9]) box(0.52, y, 0, 1.08, 0.07, 0.07, metal);
  if (webgl) {
    const glass = box(0.52, 1.5, 0, 1, 2.8, 0.035, 0x3f799e);
    glass.material = new T.MeshStandardMaterial({
      transparent: true,
      opacity: 0.24,
      color: 0x4581b3,
    });
    glass.castShadow = false;
  }
  const badRack = lights[1];
  area(1, 1.48, -1.66);
  cabinet(0, 9, 2.6, 0x05dcff);
  for (let i = 0; i < 7; i++)
    box(-0.33 + i * 0.11, 2.25, 0.705, 0.065, 0.09, 0.04, 0x43e7ff, true);
  const linkLight = lights.at(-1)!;
  area(2, 3.17, -1.66);
  cabinet(0, 5, 1.62, 0xff963d);
  box(0, 1.68, 0, 0.95, 0.08, 1, 0xff9754);
  for (let i = 0; i < 4; i++)
    box(-0.33 + i * 0.22, 1.36, 0.7, 0.15, 0.09, 0.06, 0xff973f, true);
  area(3, -4.7, -2.52);
  for (const x of [-0.52, 0.52]) {
    box(x, 1.24, 0, 0.98, 2.48, 1.12, 0x698298);
    box(x, 1.24, 0.58, 0.91, 2.32, 0.07, white);
    box(x, 1.86, 0.63, 0.65, 0.42, 0.04, midnight);
    for (let j = 0; j < 4; j++)
      box(x - 0.21 + j * 0.14, 1.87, 0.66, 0.1, 0.25, 0.03, green, true);
    for (let j = 0; j < 6; j++)
      box(x, 0.33 + j * 0.1, 0.63, 0.63, 0.045, 0.04, metal);
  }
  area(4, -4.74, 1.72);
  box(0, 1.38, 0, 1.42, 2.76, 2.55, white);
  for (const z of [-0.62, 0.62]) {
    box(0.73, 1.36, z, 0.05, 2.47, 1.15, metal);
    for (let j = 0; j < 12; j++)
      box(0.77, 0.35 + j * 0.18, z, 0.06, 0.065, 0.98, 0x8da6c0);
  }
  box(0, 2.8, 0, 1.37, 0.08, 2.5, blue);
  area(5, 4.62, -4.32);
  box(0, 2.15, 0, 2.41, 1.55, 0.23, 0x1875da);
  box(0, 2.15, 0.13, 2.25, 1.4, 0.04, 0xc8efff, true);
  const sphere = new T.SphereGeometry(1, 16, 10);
  for (const [x, y, r] of [
    [-0.47, 2, 0.33],
    [0.33, 2, 0.44],
    [-0.1, 2.25, 0.48],
  ]) {
    const dot = new T.Mesh(sphere, paint(blue, true));
    dot.position.set(x, y, 0.22);
    dot.scale.set(r, r, 0.14);
    parent.add(dot);
  }
  box(-0.05, 1.84, 0.21, 0.93, 0.33, 0.13, blue, true);
  area(6, 3.57, 2.34);
  box(0, 0.89, 0, 3, 0.14, 1.3, white);
  for (const x of [-1.33, 1.33]) box(x, 0.44, 0, 0.12, 0.88, 1.14, metal);
  for (const x of [-0.73, 0.73]) {
    box(x, 1.32, -0.32, 0.08, 0.69, 0.08, metal);
    box(x, 1.67, -0.32, 1.39, 0.92, 0.12, midnight);
    for (let j = 0; j < 8; j++)
      box(
        x - 0.53 + j * 0.15,
        1.53,
        -0.244,
        0.1,
        0.12 + ((j * 7) % 5) * 0.075,
        0.04,
        x > 0 ? 0x53efa8 : 0x4fa8ff,
        true,
      );
    box(x, 1.97, -0.24, 1.14, 0.04, 0.03, 0x92ceff, true);
    box(x, 0.99, 0.22, 0.77, 0.05, 0.28, metal);
  }
  box(0, 0.58, 1.06, 0.84, 0.2, 0.73, midnight);
  box(0, 1, 1.38, 0.85, 0.85, 0.15, blue);
  box(0, 0.26, 1.1, 0.13, 0.52, 0.13, metal);
  area(7, -0.94, 2.31);
  cabinet(-0.6, 7, 1.91, 0xb38aff);
  cabinet(0.6, 7, 1.91, 0xb38aff);
  const restore = box(0, 2.02, 0, 2.2, 0.12, 0.22, 0xb38aff, true);
  parent = scene;
  const paths: {
    curve: T.CatmullRomCurve3;
    dot: T.Mesh;
    line: T.Mesh;
    id: number;
  }[] = [];
  function route(id: number, points: number[][], color: number) {
    const curve = new T.CatmullRomCurve3(
      points.map((x) => new T.Vector3(...x)),
      false,
      "catmullrom",
      0.12,
    );
    const line = new T.Mesh(
      new T.TubeGeometry(curve, 34, 0.032, 5, false),
      paint(color, true),
    );
    const dot = new T.Mesh(sphere, paint(color, true));
    dot.scale.setScalar(0.104);
    scene.add(line, dot);
    paths.push({ curve, dot, line, id });
  }
  route(
    1,
    [
      [1.48, 2.8, -1.66],
      [1.48, 3.2, -1.66],
      [-0.95, 3.2, -1.66],
      [-0.95, 2.92, -1.66],
    ],
    0x009df6,
  );
  route(
    2,
    [
      [4.7, 1.4, -4.28],
      [4.7, 0.09, -3],
      [3.2, 0.09, -3],
      [3.2, 0.09, -1.66],
      [1.48, 0.09, -1.66],
    ],
    0xff8e20,
  );
  route(
    3,
    [
      [-4.7, 0.15, -2.2],
      [-4.7, 0.12, -0.49],
      [-1, 0.12, -0.49],
      [-1, 0.12, -1.7],
    ],
    0x16b772,
  );
  route(
    5,
    [
      [4.75, 1.4, -4.28],
      [4.75, 3.46, -4.25],
      [1.48, 3.46, -4.25],
      [1.48, 2.65, -1.66],
    ],
    0x3285ed,
  );
  route(
    8,
    [
      [4.75, 1.4, -4.28],
      [5.42, 0.12, -3.45],
      [5.42, 0.12, -0.38],
      [1.48, 0.12, -0.38],
      [1.48, 2.58, -1.66],
    ],
    0x04ac77,
  );
  route(
    9,
    [
      [5.55, 0.16, 1.44],
      [5.55, 0.16, -0.08],
      [3.2, 0.16, -0.08],
      [3.2, 1.22, -0.92],
    ],
    0xf13242,
  );
  route(
    6,
    [
      [3.6, 0.08, 2.3],
      [3.6, 0.08, 0.53],
      [1.48, 0.08, 0.53],
      [1.48, 0.08, -1.66],
    ],
    0x0f87b8,
  );
  route(
    7,
    [
      [-0.94, 0.14, 2.32],
      [-0.94, 0.14, -1.66],
    ],
    0x8659ef,
  );
  for (let i = 0; i < 3; i++)
    route(
      4,
      [
        [-4, 1.2, i * 0.36 + 1],
        [-3.1, 0.36, i * 0.36 + 0.3],
        [0.1, 0.32, i * 0.36 + 0.3],
        [0.1, 2.4, -1],
      ],
      0x00badd,
    );
  const highlight = new T.BoxHelper(groups[0], 0x087aff);
  scene.add(highlight);
  const reduced = matchMedia("(prefers-reduced-motion:reduce)");
  function update(id: number, incident: number) {
    if (
      (incident === 3 && fault !== 3) ||
      (id === 7 && selected !== 7 && incident !== 3)
    )
      restoreStart = performance.now();
    selected = id;
    fault = incident;
    badRack.material = paint(incident === 3 ? 0xff2537 : green, true);
    linkLight.material = paint(incident === 2 ? 0xff2537 : green, true);
    restore.visible = id === 7 || incident === 3;
    highlight.setFromObject(groups[id]);
    for (const p of paths) {
      p.line.visible = p.dot.visible =
        (id === p.id && !(incident === 2 && p.id === 5)) ||
        (incident === 1 && p.id === 3) ||
        (incident === 2 && p.id === 8) ||
        (id === 2 && p.id === 9) ||
        (incident !== 2 && id === 1 && p.id === 5) ||
        (incident === 3 && p.id === 7) ||
        (id === 0 && p.id === 1);
    }
    dirty = true;
  }
  function fit() {
    const w = host.clientWidth,
      h = host.clientHeight;
    if (!w || !h) return;
    renderer.setSize(w, h);
    const half = Math.max(6.85, (9.15 * h) / w);
    camera.left = (-half * w) / h;
    camera.right = -camera.left;
    camera.top = half;
    camera.bottom = -half;
    camera.updateProjectionMatrix();
    dirty = true;
  }
  let targetZoom = 1;
  function reset() {
    camera.position.set(10, 12, 17);
    camera.zoom = targetZoom = 1;
    controls.target.set(0, 1, 0);
    camera.updateProjectionMatrix();
    controls.update();
    dirty = true;
  }
  function zoom(by: number) {
    targetZoom = T.MathUtils.clamp(targetZoom + by, 0.8, 1.8);
    dirty = true;
  }
  const ray = new T.Raycaster();
  let start = [0, 0];
  function down(e: PointerEvent) {
    start = [e.clientX, e.clientY];
  }
  function pick(e: PointerEvent) {
    if (Math.hypot(start[0] - e.clientX, start[1] - e.clientY) > 5) return;
    const r = canvas.getBoundingClientRect();
    ray.setFromCamera(
      new T.Vector2(
        ((e.clientX - r.left) / r.width) * 2 - 1,
        1 - ((e.clientY - r.top) / r.height) * 2,
      ),
      camera,
    );
    let hit: T.Object3D | null =
      ray.intersectObjects(targets, true)[0]?.object ?? null;
    while (hit && hit.userData.id === undefined) hit = hit.parent;
    if (hit) choose(hit.userData.id);
  }
  host.addEventListener("pointerdown", down);
  host.addEventListener("pointerup", pick);
  controls.addEventListener("change", () => (dirty = true));
  const resize = new ResizeObserver(fit);
  resize.observe(host);
  const watch = new IntersectionObserver(([e]) => {
    visible = e.isIntersecting;
    dirty = true;
  });
  watch.observe(host);
  reset();
  fit();
  let last = 0;
  function render(time: number) {
    frame = requestAnimationFrame(render);
    if (!visible || document.hidden) return;
    if (!dirty && (reduced.matches || (!webgl && time - last < 140))) return;
    const dt = Math.min(64, time - last);
    last = time;
    dirty = false;
    if (camera.zoom !== targetZoom) {
      camera.zoom =
        reduced.matches || Math.abs(targetZoom - camera.zoom) < 0.001
          ? targetZoom
          : T.MathUtils.damp(camera.zoom, targetZoom, 16, dt / 1000);
      camera.updateProjectionMatrix();
      dirty = camera.zoom !== targetZoom;
    }
    const angle = selected === 0 ? -1.43 : 0;
    if (webgl && Math.abs(hinge.rotation.y - angle) > 0.001)
      webgl.shadowMap.needsUpdate = true;
    hinge.rotation.y = reduced.matches
      ? angle
      : T.MathUtils.damp(hinge.rotation.y, angle, 7, dt / 1000);
    paths.forEach(({ dot, curve, id }) => {
      if (dot.visible)
        dot.position.copy(
          curve.getPointAt(
            reduced.matches ? 0.52 : (time * 0.00046 + id * 0.26) % 1,
          ),
        );
    });
    const progress = reduced.matches
      ? 1
      : T.MathUtils.clamp((time - restoreStart) / 6000, 0.02, 1);
    restore.scale.x = progress * 2.2;
    restore.position.x = (progress - 1) * 1.1;
    restore.material = paint(progress === 1 ? green : 0xb38aff, true);
    if (fault === 1) hemi.intensity = 1.5;
    else hemi.intensity = 1.95;
    renderer.render(scene, camera);
  }
  render(0);
  return {
    update,
    reset,
    zoom,
    dispose() {
      cancelAnimationFrame(frame);
      watch.disconnect();
      resize.disconnect();
      controls.dispose();
      host.removeEventListener("pointerdown", down);
      host.removeEventListener("pointerup", pick);
      scene.traverse((o) => {
        if (o instanceof T.Mesh || o instanceof T.LineSegments) {
          o.geometry.dispose();
          o.material.dispose();
        }
      });
      materials.forEach((m) => m.dispose());
      sun.shadow.dispose();
      webgl?.dispose();
      canvas.remove();
    },
  };
}
