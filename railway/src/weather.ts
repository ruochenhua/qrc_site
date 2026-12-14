import * as T from 'three';
import { random } from './shapes';

export type Light = 'auto' | 'day' | 'dusk' | 'night';
export type Weather = 'auto' | 'clear' | 'rain';

// Dusk and night are weights. The remaining light comes from the daytime sky.
// Rain uses a separate clock so it can visit different places and times of day.
export function conditions(
  out: T.Vector3,
  seconds: number,
  seed: number,
  light: Light,
  weather: Weather,
) {
  const t = seconds % 360;
  const ease = T.MathUtils.smoothstep;
  const twilight = ease(t, 90, 135) - ease(t, 286, 336);
  const night = ease(t, 150, 196) - ease(t, 244, 286);
  const cycle = Math.floor(seconds / 267);
  const rand = random(seed ^ Math.imul(cycle + 1, 0x9e3779b1));
  rand();
  const local = (seconds % 267) - (78 + 107 * rand());
  const shower = ease(local, 0, 14) - ease(local, 32 + rand() * 18, 65);
  return out.set(
    light === 'auto' ? twilight - night : Number(light === 'dusk'),
    light === 'auto' ? night : Number(light === 'night'),
    weather === 'auto' ? shower : Number(weather === 'rain'),
  );
}

// Wrap a volume of falling particles around the camera in world coordinates.
// Both endpoints wrap together. Depth testing keeps streaks behind the scenery.
export function drizzle(atmosphere: T.Vector3, portal: T.Vector2) {
  const rng = random(7729);
  const drops = new Float32Array(6500 * 6);
  for (let i = 0; i < drops.length; i += 6) {
    for (let j = 0; j < 3; j++) drops[i + j] = drops[i + j + 3] = rng();
  }
  const geometry = new T.BufferGeometry();
  geometry.setAttribute('position', new T.BufferAttribute(drops, 3));
  const offset = new T.Vector3();
  const velocity = new T.Vector3();
  const mat = new T.ShaderMaterial({
    uniforms: {
      offset: { value: offset },
      velocity: { value: velocity },
      atmosphere: { value: atmosphere },
      portal: { value: portal },
    },
    transparent: true,
    depthWrite: false,
    vertexShader: `
      uniform vec3 offset, velocity, atmosphere;
      uniform vec2 portal;
      varying float opacity;
      void main() {
        vec3 size=vec3(40.,26.,40.);
        vec3 relative=mod(position*size+offset-cameraPosition+size*.5,size)-size*.5;
        vec3 p=cameraPosition+relative;
        float nearEdge=max(length(relative.xz)/20.,abs(relative.y)/13.);
        float shelter=smoothstep(-.4,.6,min(portal.x-p.z,p.z-portal.y));
        float tail=float(gl_VertexID%2);
        opacity=(.11+.27*position.y)*(1.-tail*.82)*(1.-smoothstep(.65,1.,nearEdge))*
          smoothstep(1.,4.,length(relative))*(1.-shelter)*atmosphere.z;
        gl_Position=projectionMatrix*viewMatrix*vec4(p-velocity*tail*(.012+.015*position.x),1.);
      }`,
    fragmentShader: `
      uniform vec3 atmosphere;
      varying float opacity;
      void main(){
        gl_FragColor=vec4(mix(vec3(.77,.9,1.),vec3(.33,.58,.92),atmosphere.y),opacity);
        #include <colorspace_fragment>
      }`,
  });
  const mesh = new T.LineSegments(geometry, mat);
  mesh.frustumCulled = false;
  mesh.renderOrder = 12;
  function update(s: number, time: number, speed: number) {
    mesh.visible = atmosphere.z > 0.001;
    offset.set((time * 1.5) % 40, (-time * 14) % 26, s % 40);
    velocity.set(1.5, -14, speed);
  }
  return { mesh, update };
}

// Small highlights on the near glass stay attached to the carriage when panning.
// Draw only the pixels around each bead, with no full-screen render target.
export function windowDrops(seconds: T.IUniform<number>) {
  const count = 185;
  const rng = random(931);
  const seeds = Float32Array.from({ length: count * 4 }, rng);
  const geometry = new T.InstancedBufferGeometry();
  const quad = new T.PlaneGeometry(2, 2);
  geometry.setAttribute('position', quad.attributes.position);
  geometry.setIndex(quad.index);
  geometry.setAttribute('seed', new T.InstancedBufferAttribute(seeds, 4));
  geometry.instanceCount = count;
  const uniforms = { seconds, aspect: { value: 1 }, strength: { value: 0 }, side: { value: 1 } };
  const material = new T.ShaderMaterial({
    transparent: true,
    depthTest: true,
    depthWrite: false,
    uniforms,
    vertexShader: `
      uniform float seconds, aspect, side;
      attribute vec4 seed;
      varying vec2 p;
      varying float fade;
      void main(){
        float age=fract(seconds*(.081+seed.z*.17)+seed.w);
        float slide=smoothstep(.38,.98,age)*seed.z*seed.z;
        vec2 center=seed.xy*2.-1.;
        center.y-=slide*.38;
        center.x=side*(center.x+slide*.074+.002*sin(16.*slide));
        vec2 scale=vec2(.91/aspect,1.)*min(1.,aspect*1.36);
        float size=.0036+.009*seed.z*seed.z;
        p=position.xy;
        p.y=p.y*1.55+.45;
        fade=smoothstep(0.,.08,age)*(1.-smoothstep(.77,1.,age));
        gl_Position=projectionMatrix*modelViewMatrix*vec4(center*vec2(1.,.41)+p*scale*size,0.,1.);
      }`,
    fragmentShader: `
      uniform float strength;
      varying vec2 p;
      varying float fade;
      void main(){
        vec2 uv=vec2(p.x,p.y*.83);
        float r=length(uv);
        float edge=smoothstep(.55,.98,r)*(1.-smoothstep(.88,1.06,r));
        float gleam=1.-smoothstep(.04,.38,length(uv-vec2(-.24,.4)));
        float rim=smoothstep(.18,.94,-uv.y);
        float tail=(1.-smoothstep(.0,.27,abs(p.x)))*smoothstep(.86,1.14,p.y)*(1.-smoothstep(1.,1.98,p.y));
        float alpha=.42*edge+.91*gleam+.19*tail+.11*(1.-smoothstep(.51,.9,r));
        vec3 tint=mix(vec3(.009,.048,.08),vec3(.9,.97,1.),min(1.,gleam*2.+rim+tail));
        gl_FragColor=vec4(tint,alpha*strength*fade);
        #include <colorspace_fragment>
      }`,
  });
  const mesh = new T.Mesh(geometry, material);
  mesh.frustumCulled = false;
  mesh.renderOrder = 13;
  function update(amount: number, aspect: number, right: boolean) {
    mesh.visible = amount > 0.001;
    uniforms.aspect.value = aspect;
    uniforms.strength.value = amount;
    uniforms.side.value = right ? -1 : 1;
  }
  return { mesh, update };
}
