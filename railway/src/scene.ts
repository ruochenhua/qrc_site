import * as T from 'three';
import { Route } from './route';
import { train } from './train';
import { airship } from './airship';
import { steam } from './steam';
import { casterLayer, sunlight } from './sunlight';
import { horizon } from './horizon';

export function createScene(canvas: HTMLCanvasElement, openJournal: () => void, seed?: number) {
  const renderer = new T.WebGLRenderer({ canvas, antialias: true, alpha: true });
  const camera = new T.PerspectiveCamera(48, 1, 0.1, 520);
  let dirty = true;
  const shadows = sunlight();
  const { sky, terrain, climate, travel } = horizon(shadows.uniforms, () => {
    dirty = true;
  });
  const scene = new T.Scene(),
    route = new Route(terrain, seed),
    cars = train(),
    ship = airship(terrain);
  for (const car of cars)
    car.group.traverse((part) => {
      if (part instanceof T.Mesh) {
        part.layers.enable(casterLayer);
        part.material = terrain;
      }
    });
  scene.add(route.group, sky, ship.group, ...cars.map((car) => car.group));
  const smoke = steam();
  scene.add(smoke.mesh);
  const trackX = (d: number) => route.x(d);
  function resize() {
    dirty = true;
    renderer.setPixelRatio(
      Math.min(devicePixelRatio, 1.6, Math.sqrt(3000000 / (innerWidth * innerHeight))),
    );
    renderer.setSize(innerWidth, innerHeight, false);
    camera.aspect = innerWidth / innerHeight;
    camera.updateProjectionMatrix();
  }
  resize();
  window.addEventListener('resize', resize);
  let angle = 0,
    elevation = 0,
    zoom = 1;
  let drag: { x: number; y: number; w: number; h: number } | null = null;
  canvas.onpointerdown = (e) => {
    drag = { x: e.clientX, y: e.clientY, w: angle, h: elevation };
    canvas.setPointerCapture(e.pointerId);
  };
  canvas.onpointermove = (e) => {
    if (!drag) return;
    dirty = true;
    angle = drag.w + (e.clientX - drag.x) * 0.005;
    elevation = T.MathUtils.clamp(drag.h + (e.clientY - drag.y) * 0.003, -0.15, 0.48);
  };
  const raycaster = new T.Raycaster();
  canvas.onpointerup = (e) => {
    if (!drag || Math.hypot(e.clientX - drag.x, e.clientY - drag.y) > 5) return;
    const pointer = new T.Vector2((2 * e.clientX) / innerWidth - 1, 1 - (2 * e.clientY) / innerHeight);
    raycaster.setFromCamera(pointer, camera);
    if (
      raycaster.intersectObjects(
        cars.map((c) => c.group),
        true,
      ).length
    )
      openJournal();
  };
  canvas.onlostpointercapture = () => (drag = null);
  canvas.onwheel = (e) => {
    dirty = true;
    zoom = T.MathUtils.clamp(zoom + e.deltaY * 0.0007, 0.76, 1.31);
  };
  function reset() {
    dirty = true;
    angle = 0;
    elevation = 0;
    zoom = 1;
  }
  let lastDistance = -1;
  // Redraw after a camera move or texture load, even while the railway is paused.
  function render(s: number, view: number) {
    if (!dirty && s === lastDistance) return route.region(s);
    lastDistance = s;
    dirty = false;
    route.update(s);
    let t = s;
    cars.forEach((car, i) => {
      if (i > 0) t = route.nextCar(t);
      car.group.position.set(route.x(t), 0, s - t);
      car.group.rotation.y = route.yaw(t);
      car.roll(s);
    });
    const chimney = cars[2].group.localToWorld(new T.Vector3(0, 4.45, -2.83));
    smoke.update(s, chimney.x, chimney.y, chimney.z, trackX);
    const x = route.x(s),
      yaw = route.yaw(s);
    ship.update(s, trackX);
    const portrait = camera.aspect < 1;
    if (view === 0 || view === 3) {
      const side = view === 3,
        a = (side ? -1.35 : portrait ? -0.29 : -0.53) + angle + yaw;
      const dist = (side ? 26 : portrait ? 27 : 20) * zoom * (side && portrait ? 1.45 : 1);
      const h = (side ? 0.213 : 0.235) + elevation;
      const centre = side ? 8.75 : 3;
      camera.position.set(
        route.x(s + centre) + Math.sin(a) * dist * Math.cos(h),
        2.3 + Math.sin(h) * dist * 0.72,
        -centre + Math.cos(a) * dist * Math.cos(h),
      );
      // Keep the camera above the meadow on the inland side of bends.
      camera.position.y = Math.max(
        camera.position.y,
        route.cameraFloor(camera.position.x, s - camera.position.z),
      );
      const offset = side ? 0 : portrait ? 0.035 : 0.157;
      camera.rotation.set(-h * 0.49, a + offset, 0, 'YXZ');
    } else {
      const front = view === 1;
      camera.position.set(front ? 0 : -1.59, front ? 3.54 : 2.78, front ? -4.24 : 1);
      (front ? cars[2] : cars[0]).group.localToWorld(camera.position);
      const localYaw = front ? cars[2].group.rotation.y : yaw + 1.08;
      camera.rotation.set(
        -0.092 - elevation,
        localYaw + T.MathUtils.clamp(angle, -0.87, 0.87),
        0,
        'YXZ',
      );
    }
    camera.fov = (portrait ? 60 : 48) * (view === 1 || view === 2 ? zoom : 1);
    camera.updateProjectionMatrix();
    sky.position.copy(camera.position);
    travel.value = s;
    route.atmosphere(s, climate);
    shadows.draw(renderer, scene, x);
    renderer.render(scene, camera);
    return route.region(s);
  }
  return { render, reset, trackFrame: shadows.trackFrame };
}
