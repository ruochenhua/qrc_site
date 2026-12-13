import * as T from 'three';
import { lightShader } from './sunlight';

// The sky and the last visible fragments of each chunk must agree for every
// camera ray. Compute the water intersection analytically to avoid a far edge.
const landscape = /* glsl */ `
  uniform sampler2D panorama;
  uniform float travel;
  uniform sampler2D canyon;
  uniform vec3 climate;
  vec3 haze(){
    return mix(vec3(.37,.72,.87),vec3(.94,.59,.33),climate.x)
      +climate.y*vec3(.19,.082,-.03);
  }
  const float waterLevel = -9.0;

  // Three panoramas per revolution. Match vertical and horizontal pixel
  // density at the equator, then compensate for latitude (Mercator).
  const float turns = 3. / 6.2831853;
  vec3 paintedSky(sampler2D art, float u, float latitude, float horizonY, vec3 zenith) {
    vec2 pixels = vec2(textureSize(art, 0));
    float v = horizonY + latitude * (.895 * turns) * pixels.x / pixels.y;
    if (v >= 1.) return zenith;
    u = fract(u);
    vec3 c = texture2D(art, vec2(.105 + .895*u, v)).rgb;
    if (u > .883) {
      vec3 other = texture2D(art, vec2(.105 + .895*(u-1.), v)).rgb;
      c = mix(c, other, smoothstep(.883, 1., u));
    }
    return mix(c, zenith, smoothstep(.84, 1., v));
  }

  vec3 backdrop(float azimuth, float altitude) {
    float lat = asinh(tan(clamp(altitude,-1.2,1.2)));
    float u = .30 + azimuth * turns;
    vec3 blue = vec3(.038,.26,.77);
    // Crossfade fixed views so distant landmarks never rotate on arrival.
    vec3 c = vec3(0.);
    float coast = max(0., 1.-climate.x-climate.y-climate.z);
    if (coast > 0.) c += coast * paintedSky(panorama,u-.065,lat,.378,blue);
    if (climate.x > 0.) {
      vec3 mesas = paintedSky(canyon,u,lat,.301,vec3(.079,.32,.59));
      c += climate.x * mix(mesas,vec3(.94,.59,.33),.42*(1.-smoothstep(-.04,.22,altitude)));
    }
    if (climate.y > 0.) {
      vec3 sky = paintedSky(panorama,u+.245,lat,.29,blue);
      c += climate.y * mix(sky,vec3(.95,.75,.39),.52*(1.-smoothstep(-.04,.20,altitude)));
    }
    if (climate.z > 0.) c += climate.z * paintedSky(panorama,u+.42,lat,.305,blue);
    // Mist veils the overlap between the two silhouettes at a pass.
    float overlap = 1.-coast*coast-dot(climate,climate);
    return mix(c,haze(),1.6*overlap*(1.-smoothstep(.12,.49,altitude)));
  }

  vec3 horizon(vec3 ray) {
    float angle = atan(ray.x,-ray.z);
    float elev = asin(clamp(ray.y,-1.,1.));
    vec3 distant = backdrop(angle,elev);
    vec3 mist = mix(vec3(.52,.83,.94),haze(),climate.x+.5*climate.y);
    distant = mix(distant,mist,.43*(1.-smoothstep(.0,.145,abs(elev+.014))));
    if (ray.y >= -.004) return distant;

    float range = (cameraPosition.y - waterLevel) / -ray.y;
    vec2 pos = cameraPosition.xz + ray.xz*range - vec2(0.,travel);
    float ripple = sin(pos.y*2.6 + 2.1*sin(pos.x*.48)) + sin(pos.y*5.1+pos.x*.65)
                 + .42*sin(pos.x*2.+pos.y*3.8);
    ripple *= 1.-smoothstep(31.,94.,range);
    float swell = .5+.25*sin(pos.x*.16+pos.y*.25)+.25*sin(pos.y*.08-pos.x*.17);
    vec3 water = mix(vec3(.014,.35,.64),vec3(.016,.66,.66),mix(swell,.5,smoothstep(36.,144.,range)));
    vec3 reflection = backdrop(angle+.003*ripple,-elev*.86+.006*ripple);
    water = mix(water, reflection, .13+.22*smoothstep(18.,100.,range));
    water += (.37*smoothstep(1.82,2.25,ripple)+.013*ripple)*(1.-smoothstep(34.,94.,range));
    water = mix(water,mist,.49*smoothstep(38.,180.,range));
    return mix(water,distant,smoothstep(-.088,-.004,ray.y));
  }
`;

export function horizon(lighting: Record<string, T.IUniform>, loaded: () => void) {
  function painting(file: string) {
    const texture = new T.TextureLoader().load('./assets/railway/' + file, loaded);
    texture.colorSpace = T.SRGBColorSpace;
    // A derivative at the horizontal wrap would otherwise select the coarsest mip.
    texture.generateMipmaps = false;
    texture.minFilter = T.LinearFilter;
    return { value: texture };
  }
  const climate = new T.Vector3();
  const uniforms = {
    climate: { value: climate },
    panorama: painting('sky.png'),
    canyon: painting('brass.png'),
    travel: { value: 0 },
  };
  const sky = new T.Mesh(
    new T.SphereGeometry(460, 48, 24),
    new T.ShaderMaterial({
      uniforms,
      side: T.BackSide,
      depthWrite: false,
      vertexShader: `
      varying vec3 direction;
      void main(){
        direction=position;
        gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
      }`,
      fragmentShader:
        landscape +
        `
      varying vec3 direction;
      void main(){
        gl_FragColor=vec4(horizon(normalize(direction)),1.);
        #include <colorspace_fragment>
      }`,
    }),
  );
  // Draw last so opaque foreground pixels don't also shade the whole sky.
  sky.renderOrder = 10;
  const terrain = new T.ShaderMaterial({
    uniforms: { ...uniforms, ...lighting },
    vertexColors: true,
    side: T.DoubleSide,
    vertexShader: `
      varying vec3 world;
      varying vec3 tint;
      void main(){
        world=(modelMatrix*vec4(position,1.)).xyz;
        tint=color;
        gl_Position=projectionMatrix*viewMatrix*vec4(world,1.);
      }`,
    fragmentShader:
      landscape +
      lightShader +
      `
      varying vec3 world;
      varying vec3 tint;
      void main(){
        if (world.y < waterLevel) discard;
        vec3 delta=world-cameraPosition;
        float d=length(delta);
        float fade=max(smoothstep(141.,201.,d),smoothstep(101.,155.,world.z));
        vec3 c=mix(daylight(tint,world),haze(),.62*smoothstep(27.,185.,d));
        if(fade>0.) c=mix(c,horizon(delta/d),fade);
        gl_FragColor=vec4(c,1.);
        #include <colorspace_fragment>
      }`,
  });
  return { sky, terrain, climate, travel: uniforms.travel };
}
