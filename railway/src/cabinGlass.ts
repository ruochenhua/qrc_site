import * as T from 'three';
import { windowDrops } from './weather';

// Project the lamp's virtual image behind the pane. Its centre and size
// follow the actual bulb, including the compact layout on phones.
export function cabinGlass(frame: T.Group, clock: T.IUniform<number>) {
  const light = new T.Vector3();
  const uniforms = {
    reflected: { value: light },
    amber: { value: false },
    glow: { value: 0 },
    size: { value: 1 },
    dusk: { value: 0 },
    wet: { value: 0 },
  };
  const pane = new T.Mesh(
    new T.PlaneGeometry(2, 0.82),
    new T.ShaderMaterial({
      uniforms,
      depthWrite: false,
      transparent: true,
      vertexShader: `
      varying vec2 paneUV;
      varying vec3 world;
      void main(){
        paneUV=uv;
        world=(modelMatrix*vec4(position,1.)).xyz;
        gl_Position=projectionMatrix*viewMatrix*vec4(world,1.);
      }`,
      fragmentShader: `
      uniform vec3 reflected;
      uniform bool amber;
      uniform float glow, dusk, wet, size;
      varying vec2 paneUV;
      varying vec3 world;
      void main(){
        vec2 edge=min(paneUV,1.-paneUV);
        float seal=min(edge.x*2.4,edge.y);
        float rim=1.-smoothstep(0.,.085,seal);
        float cut=paneUV.x-.16*paneUV.y;
        float silk=1.-smoothstep(.035,.06,abs(cut-.095));
        silk+=.7*(1.-smoothstep(.003,.008,abs(cut-.169)));
        float sheen=silk*(.046-.03*dusk);
        float mist=.016*rim+.056*wet*(1.-smoothstep(.0,.15,seal));
        // Coordinates in metres at the virtual lamp, scaled to the shade.
        vec2 p=world.xy+(world.xy-cameraPosition.xy)*reflected.z/cameraPosition.z-reflected.xy;
        p/=size;
        float d=length(p);
        float reflection=glow*(.19*exp(-10.*d)+.26*exp(-750.*dot(p*vec2(1.,1.8),p*vec2(1.,1.8))));
        // A narrow, broken glint along the brass lip of the green shade.
        reflection+=glow*.105*(1.-smoothstep(.075,.116,abs(p.x)))*
                    (1.-smoothstep(.001,.006,abs(p.y+.007-.25*p.x*p.x)));
        float dome=glow*.16*smoothstep(-.008,.01,p.y)*
                   (1.-smoothstep(.094,.116,length(p*vec2(1.,1.2))));
        if(amber) dome=glow*.22*smoothstep(-.01,.005,p.y)*(1.-smoothstep(.08,.095,p.y))*
           (1.-smoothstep(.105,.13,abs(p.x)+.86*p.y));
        vec3 colour=(amber?vec3(.94,.46,.11):vec3(.015,.055,.033))*dome+vec3(.72,.87,1.)*(sheen+mist)+vec3(1.,.5,.14)*reflection;
        float opacity=clamp(.26*rim+sheen+mist+reflection+dome,0.,.8);
        gl_FragColor=vec4(colour/max(.001,opacity),opacity);
        #include <colorspace_fragment>
      }`,
    }),
  );
  pane.position.set(-0.2875, 0.1465, -0.005);
  pane.renderOrder = 1;
  const rain = windowDrops(clock);
  rain.mesh.position.copy(pane.position);
  rain.mesh.position.z = -0.002;
  frame.add(pane, rain.mesh);
  function update(
    lamp: T.Group,
    power: number,
    dark: number,
    amount: number,
    right: boolean,
    amber: boolean,
  ) {
    uniforms.amber.value = amber;
    light.set(-0.177, 0.253, 0);
    lamp.localToWorld(light);
    uniforms.size.value = lamp.scale.x;
    uniforms.glow.value = power * (0.29 + 0.71 * dark);
    uniforms.dusk.value = dark;
    uniforms.wet.value = amount;
    rain.update(amount, frame.scale.x, right);
  }
  return { update };
}
