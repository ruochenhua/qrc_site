import * as T from 'three';
import { stationsAround } from './geography';
import type { Charm } from './souvenirs';
import { original, type Decor } from './cabinDecor';
import { createCabin } from './cabin';
import { Route } from './route';
import { train, repaint, type Paint } from './train';
import { airship } from './airship';
import { flock } from './flock';
import { flotilla } from './lake';
import { passingLane } from './encounters';
import { foundrySteam, steam } from './steam';
import { casterLayer, sunlight } from './sunlight';
import { conditions, drizzle, type Light, type Weather } from './weather';
import { horizon } from './horizon';
import { renderScale } from './playback';

export function createScene(
  canvas: HTMLCanvasElement,
  open: (dialog: 'journal' | 'atlas') => void,
  seed?: number,
) {
  const renderer = new T.WebGLRenderer({ canvas, antialias: true, alpha: true });
  const camera = new T.PerspectiveCamera(48, 1, 0.1, 520);
  let dirty = true;
  let cabin: ReturnType<typeof createCabin> | undefined;
  let seated = false;
  const shadows = sunlight();
  const { sky, terrain, climate, travel, seconds, portal, atmosphere, headlight } = horizon(
    shadows.uniforms,
    () => {
      dirty = true;
    },
  );
  const scene = new T.Scene(),
    route = new Route(terrain, seed),
    cars = train(),
    ship = airship(terrain),
    birds = flock(terrain),
    boats = flotilla(terrain),
    express = train('#a93428').reverse(),
    rain = drizzle(atmosphere, portal),
    plume = foundrySteam(atmosphere),
    expressSmoke = steam(atmosphere);
  for (const car of [...cars, ...express])
    car.group.traverse((part) => {
      if (part instanceof T.Mesh) {
        part.layers.enable(casterLayer);
        part.material = terrain;
      }
    });
  scene.add(route.group, sky, ship.group, ...cars.map((car) => car.group));
  const smoke = steam(atmosphere);
  scene.add(
    rain.mesh,
    boats.group,
    smoke.mesh,
    expressSmoke.mesh,
    plume.mesh,
    birds.group,
    ...express.map((car) => car.group),
  );
  const effects = { tunnel: 0, passing: 0, station: 0, rain: 0, night: 0 };
  function pass(s: number, meeting: number) {
    let t = meeting - (s - meeting) * 0.92;
    const near = Math.abs(t - s) < 224;
    effects.passing = 1 - T.MathUtils.smoothstep(Math.abs(t - s), 1, 48);
    expressSmoke.mesh.visible = near;
    for (const [i, car] of express.entries()) {
      car.group.visible = near;
      if (!near) continue;
      if (i > 0) t = route.nextCar(t);
      car.group.position.set(route.x(t) + passingLane, 0, s - t);
      car.group.rotation.y = route.yaw(t) + Math.PI;
      car.roll(-t);
      if (!i) {
        const stack = car.group.localToWorld(new T.Vector3(0, 4.45, -2.83));
        expressSmoke.update(s, stack.x, stack.y, stack.z, trackX, -1);
      }
    }
  }
  const trackX = (d: number) => route.x(d);
  let economy = false;
  function resize() {
    dirty = true;
    const ratio = renderScale(innerWidth, innerHeight, devicePixelRatio, economy);
    renderer.setDrawingBufferSize(innerWidth, innerHeight, ratio);
    camera.aspect = innerWidth / innerHeight;
    camera.updateProjectionMatrix();
  }
  let decor = original;
  function setDecor(next: Decor) {
    decor = next;
    dirty = true;
  }
  let paint: Paint = 'jade';
  function setPaint(next: Paint) {
    if (paint === next) return;
    paint = next;
    repaint(cars, next);
    dirty = true;
  }
  function setEconomy(enabled: boolean) {
    if (enabled === economy) return;
    economy = enabled;
    shadows.setEconomy(enabled);
    resize();
  }
  resize();
  window.addEventListener('resize', resize);
  let angle = 0,
    elevation = 0,
    zoom = 1;
  let drag: { x: number; y: number; w: number; h: number } | null = null;
  canvas.onpointerdown = (e) => {
    canvas.style.cursor = '';
    drag = { x: e.clientX, y: e.clientY, w: angle, h: elevation };
    canvas.setPointerCapture(e.pointerId);
  };
  canvas.onpointermove = (e) => {
    if (!drag) {
      if (seated && cabin) {
        const target = cabin.pick(
          new T.Vector2((2 * e.clientX) / innerWidth - 1, 1 - (2 * e.clientY) / innerHeight),
        );
        canvas.style.cursor = target ? 'pointer' : '';
      }
      return;
    }
    dirty = true;
    angle = drag.w + (e.clientX - drag.x) * 0.005;
    if (seated) angle = T.MathUtils.clamp(angle, -0.45, 0.35);
    elevation = T.MathUtils.clamp(drag.h + (e.clientY - drag.y) * 0.003, -0.15, seated ? 0.34 : 0.48);
  };
  const raycaster = new T.Raycaster();
  canvas.onpointerup = (e) => {
    if (!drag || Math.hypot(e.clientX - drag.x, e.clientY - drag.y) > 5) return;
    const pointer = new T.Vector2((2 * e.clientX) / innerWidth - 1, 1 - (2 * e.clientY) / innerHeight);
    if (seated) {
      const target = cabin?.pick(pointer);
      if (target === 'lamp') cabin!.toggleLamp();
      else if (target) open(target);
      return;
    }
    raycaster.setFromCamera(pointer, camera);
    if (
      raycaster.intersectObjects(
        cars.map((c) => c.group),
        true,
      ).length
    )
      open('journal');
  };
  canvas.onlostpointercapture = () => (drag = null);
  canvas.onwheel = (e) => {
    dirty = true;
    zoom = T.MathUtils.clamp(zoom + e.deltaY * 0.0007, 0.76, seated ? 1.12 : 1.31);
  };
  function reset() {
    dirty = true;
    canvas.style.cursor = '';
    angle = 0;
    elevation = 0;
    zoom = 1;
    extension = 1;
  }
  let extension = 1;
  let lastDistance = -1;
  let light: Light = 'auto',
    weather: Weather = 'auto',
    speed = 10;
  function setWeather(l: Light, w: Weather) {
    light = l;
    weather = w;
    dirty = true;
  }
  // Redraw after a camera move or texture load, even while the railway is paused.
  function render(s: number, view: number, time = s / 10, rightWindow = false, collected?: ReadonlySet<Charm>) {
    if (!dirty && s === lastDistance && time === seconds.value) return route.region(s);
    seated = view === 2;
    const dt = Math.max(0, time - seconds.value);
    if (dt > 0 && lastDistance >= 0) speed = T.MathUtils.clamp((s - lastDistance) / dt, 0, 20);
    conditions(atmosphere, time, route.seed, light, weather);
    rain.update(s, time, speed);
    seconds.value = time;
    lastDistance = s;
    dirty = false;
    route.update(s, time);
    const plan = route.events(s);
    const { entrance, exit, meeting } = plan;
    if (plan.tunnelOpen) portal.set(s - entrance, s - exit);
    else portal.set(-500, -500);
    const smooth = T.MathUtils.smoothstep;
    effects.tunnel = plan.tunnelOpen ? smooth(Math.min(s + 10 - entrance, exit - s - 10), -15, 8) : 0;
    effects.night = atmosphere.y;
    effects.rain = atmosphere.z * (1 - 0.92 * effects.tunnel);
    effects.station = 1 - smooth(Math.abs(s + 18 - stationsAround(s).nearest.metres), 7, 42);
    pass(s, plan.crossing ? meeting : Infinity);
    boats.update(s, time, plan.lake, plan.landmark === 2 ? -1 : -plan.lakeSide);
    plume.update(route.stacks, time);
    birds.update(s, time, trackX);
    let t = s;
    cars.forEach((car, i) => {
      if (i > 0) t = route.nextCar(t);
      car.group.position.set(route.x(t), 0, s - t);
      car.group.rotation.y = route.yaw(t);
      car.roll(s);
    });
    const engine = cars[2].group;
    const aim = engine.rotation.y;
    const dx = -Math.sin(aim),
      dz = -Math.cos(aim);
    headlight.set(engine.position.x + 4.12 * dx, engine.position.z + 4.12 * dz, dx, dz);
    const chimney = cars[2].group.localToWorld(new T.Vector3(0, 4.45, -2.83));
    smoke.update(s, chimney.x, chimney.y, chimney.z, trackX);
    const x = route.x(s),
      yaw = route.yaw(s);
    ship.update(s, trackX, time);
    const portrait = camera.aspect < 1;
    if (view === 0 || view === 3 || view === 4) {
      const side = view === 3,
        facing = view === 4;
      const centre = facing ? 17.8 : side ? (portrait ? 17.9 : 8.75) : 3;
      const target = new T.Vector3(route.x(s + centre), 2.3, -centre);
      const a =
        (facing ? -2.6 : side ? (portrait ? -2.2 : -1.35) : portrait ? -0.29 : -0.53) + angle + yaw;
      const dist = (facing ? 24 : side ? (portrait ? 22.6 : 26) : portrait ? 27 : 20) * zoom;
      const h = (side ? 0.213 : facing ? 0.253 : 0.235) + elevation;
      // Fold the camera along the rails before either end enters the bore.
      const narrow = plan.tunnelOpen ? 1 - smooth(Math.max(entrance - s, s - exit), 41, 88) : 0;
      const frontSide = facing || (side && portrait);
      const end = frontSide ? 31 : -11;
      const trackAngle = Math.atan2(route.x(s + end) - target.x, centre - end);
      const base = a - angle;
      const turn = Math.atan2(Math.sin(trackAngle - base), Math.cos(trackAngle - base));
      const az = base + narrow * turn + Math.atan2(Math.sin(angle), Math.cos(angle)) * (1 - narrow);
      const reach = T.MathUtils.lerp(
        dist * Math.cos(h),
        Math.hypot(route.x(s + end) - target.x, centre - end),
        narrow,
      );
      const height = T.MathUtils.lerp(Math.sin(h) * dist * 0.72, 2.95, narrow);
      camera.position.set(
        target.x + Math.sin(az) * reach,
        2.3 + height,
        target.z + Math.cos(az) * reach,
      );
      const safe = route.clearance(s, target, camera.position);
      extension = Math.min(safe, extension + dt * 0.74);
      camera.position.lerp(target, 1 - extension);
      // Never back into a coach when dragging along the track axis.
      const k = s - camera.position.z;
      const offset = camera.position.x - route.x(k);
      const above =
        (1 - smooth(Math.abs(offset), 2, 4)) * smooth(k - s, -9, -6) * (1 - smooth(k - s, 24, 27));
      camera.position.y += Math.max(0, 5.9 - camera.position.y) * above;
      const crossing = plan.crossing ? 1 - smooth(Math.abs(meeting - s), 13, 48) : 0;
      if (offset < 0) camera.position.y += crossing * 3.65 * smooth(-offset, 1, 4);
      camera.position.y = Math.max(camera.position.y, route.cameraFloor(camera.position.x, k));
      const framing = (side || facing ? 0 : portrait ? 0.035 : 0.157) * (1 - narrow) * extension;
      const pitch = Math.atan2(camera.position.y - 2.3, extension * reach);
      camera.rotation.set(-pitch + 0.051 - 0.04 * narrow, az + framing, 0, 'YXZ');
    } else {
      const front = view === 1;
      const side = rightWindow ? -1 : 1;
      camera.position.set(front ? 0 : -1.59 * side, front ? 3.54 : 2.78, front ? -4.24 : 1);
      (front ? cars[2] : cars[0]).group.localToWorld(camera.position);
      const localYaw = front ? cars[2].group.rotation.y : yaw + (Math.PI / 2) * side;
      camera.rotation.set(
        front ? -0.092 - elevation : -0.105 - elevation,
        localYaw + (front ? T.MathUtils.clamp(angle, -0.87, 0.87) : angle),
        0,
        'YXZ',
      );
    }
    camera.fov = (portrait ? 60 : 48) * (view === 1 || view === 2 ? zoom : 1);
    camera.updateProjectionMatrix();
    sky.position.copy(camera.position);
    travel.value = s;
    route.atmosphere(s, climate);
    shadows.draw(renderer, scene, x, atmosphere, cars, express);
    renderer.render(scene, camera);
    if (seated) {
      cabin ??= createCabin(() => {
        dirty = true;
      });
      cabin.draw(
        renderer,
        camera.aspect,
        angle,
        elevation,
        zoom,
        time,
        atmosphere,
        effects.tunnel,
        paint,
        rightWindow,
        economy,
        s,
        T.MathUtils.clamp((route.yaw(s + 6) - route.yaw(s - 6)) * (rightWindow ? -8 : 8), -1, 1),
        collected,
        decor,
      );
    }
    return route.region(s);
  }
  return {
    render,
    setWeather,
    setEconomy,
    setPaint,
    setDecor,
    reset,
    effects,
    events: (s: number) => route.events(s),
    trackFrame: shadows.trackFrame,
  };
}
