import * as T from 'three';
import { cabinReflections, walnut } from './cabinArt';

export function finishes() {
  const envMap = cabinReflections();
  const polish = { vertexColors: true, envMap, combine: T.AddOperation };
  const wood = new T.MeshPhongMaterial({
    vertexColors: true,
    map: walnut(),
    specular: 0x77442c,
    shininess: 57,
  });
  const metal = new T.MeshPhongMaterial({
    ...polish,
    specular: 0xffda91,
    shininess: 68,
    reflectivity: 0.47,
  });
  const enamel = new T.MeshPhongMaterial({
    ...polish,
    specular: 0xadd5b6,
    shininess: 124,
    reflectivity: 0.15,
  });
  const matte = new T.MeshPhongMaterial({ vertexColors: true, specular: 0x151013 });
  const livery = new T.MeshPhongMaterial({ vertexColors: true, specular: 0x513922, shininess: 36 });
  const luminous = new T.MeshBasicMaterial({ vertexColors: true });
  return { wood, metal, enamel, matte, livery, luminous };
}

type Finishes = ReturnType<typeof finishes>;

// The camera moves inside a fixed compartment. Only changes to the layout
// alter the sunlight depth map. A shadow-free fill light stays in economy mode.
export function cabinLights(room: T.Scene, lamp: T.Group, materials: Finishes) {
  const { metal, enamel, luminous } = materials;
  const ambient = new T.HemisphereLight(0xfff5e9, 0xc59888);
  const bounce = new T.DirectionalLight();
  bounce.position.set(-2, 2, 3);
  const sun = new T.DirectionalLight(0xffe3b3);
  sun.position.set(-2.8, 3.4, -3.3);
  sun.shadow.mapSize.set(1024, 1024);
  Object.assign(sun.shadow.camera, {
    left: -1.85,
    right: 1.85,
    bottom: -1.25,
    top: 1.25,
    near: 0.1,
    far: 10,
  });
  sun.shadow.camera.updateProjectionMatrix();
  sun.shadow.normalBias = 0.0032;
  sun.shadow.bias = -0.00053;
  sun.shadow.radius = 1.15;
  sun.shadow.autoUpdate = false;
  room.add(ambient, bounce, sun);

  room.traverse((item) => {
    if (!(item instanceof T.Mesh) || !item.material.isMeshPhongMaterial) return;
    item.castShadow = item.receiveShadow = true;
    item.material.shadowSide = T.DoubleSide;
  });
  const bulb = new T.PointLight(0xffb85d, 0.1, 1.38, 1.24);
  bulb.position.set(-0.177, 0.21, 0.025);
  const pool = new T.SpotLight(0xffcf80, 0.3, 1.5, 1.01, 0.87, 1);
  pool.position.set(-0.177, 0.285, 0);
  pool.target.position.set(-0.59, 0, 0.19);
  lamp.add(bulb, pool, pool.target);

  const daylight = new T.Color(0xfff7ea),
    night = new T.Color(0x91b8ff);
  const afternoon = new T.Color(0xffa767),
    clear = new T.Color(0xffecd2);
  let cachedAspect = 0;

  function update(aspect: number, sky: T.Vector3, tunnel: number, lit: boolean, economy: boolean) {
    const dark = Math.max(sky.y, tunnel);
    const sunny = (1 - dark) * (1 - 0.97 * sky.z);
    const lampPower = lit ? 0.26 + 0.74 * dark + 0.34 * sky.x + 0.19 * sky.z : 0;
    ambient.color.copy(daylight).lerp(night, dark);
    ambient.intensity = 1.35 - 0.59 * dark - 0.13 * sky.z;
    bounce.color.copy(clear).lerp(afternoon, sky.x);
    bounce.intensity = (1 - dark) * (1.45 - 0.64 * sky.z) + 0.11;
    sun.color.copy(clear).lerp(afternoon, sky.x);
    sun.intensity = (economy ? 1.32 : 2.82) * sunny;
    sun.castShadow = !economy;
    if (!economy && cachedAspect !== aspect) {
      sun.shadow.needsUpdate = true;
      cachedAspect = aspect;
    }
    bulb.intensity = 0.24 * lampPower;
    pool.intensity = (0.61 + 1.25 * dark) * lampPower;
    luminous.color.set(lit ? '#ffffff' : '#6e583d');
    const gloss = 0.95 - 0.81 * dark - 0.32 * sky.z * (1 - dark) + 0.17 * lampPower;
    metal.reflectivity = 0.32 * gloss;
    enamel.reflectivity = 0.115 * gloss;
    return lampPower;
  }
  return {
    update,
    invalidate() {
      cachedAspect = 0;
    },
  };
}
