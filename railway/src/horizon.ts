import * as T from 'three';
import { random } from './shapes';
import { cloudTexture } from './clouds';
import { lightShader } from './sunlight';

// The sky and the last visible fragments of each chunk must agree for every
// camera ray. Compute the water intersection analytically to avoid a far edge.
const landscape = /* glsl */ `
  uniform sampler2D panorama;
  uniform float travel;
  uniform float seconds;
  uniform sampler2D vapour;
  vec2 wind(){
    return vec2(-.0019,.00043)*seconds;
  }
  uniform vec2 portal;
  uniform sampler2D canyon;
  uniform vec3 climate;
  uniform vec3 atmosphere; // twilight, night, precipitation
  vec3 clearHaze(){
    return mix(vec3(.37,.72,.87),vec3(.94,.59,.33),climate.x)
      +climate.y*vec3(.19,.082,-.03);
  }
  vec3 palette(vec3 day, vec3 dusk, vec3 night) {
    return day + atmosphere.x*(dusk-day) + atmosphere.y*(night-day);
  }
  vec3 haze(){
    vec3 fog=palette(clearHaze(),vec3(.76,.292,.21),vec3(.045,.096,.213));
    return mix(fog, palette(vec3(.31,.44,.51),vec3(.39,.26,.27),vec3(.038,.07,.135)),atmosphere.z);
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
    return mix(c,clearHaze(),1.6*overlap*(1.-smoothstep(.12,.49,altitude)));
  }


  // Star positions belong to the sky sphere, including when viewed in the lake.
  float stars(float angle, float elev) {
    vec2 grid=vec2(angle*25.464791,elev*25.);
    vec2 cell=floor(grid);
    cell.x=mod(cell.x,160.);
    vec3 hash=fract(cell.xyx*vec3(.1031,.1030,.0973));
    hash+=dot(hash,hash.yzx+33.33);
    hash=fract((hash.xxy+hash.yxx)*hash.zyx);
    vec2 p=fract(grid)-(.12+.76*hash.xy);
    p.x*=max(.36,cos(elev));
    float radius=.027+.046*hash.z*hash.z;
    float glow=1.-smoothstep(.0,radius,length(p));
    if(hash.z>.94) glow+=.52*(1.-smoothstep(.0,.15,max(abs(p.x),abs(p.y))+6.*min(abs(p.x),abs(p.y))));
    return glow*smoothstep(.32,.8,hash.z)*(.77+.23*sin(seconds*1.35+hash.y*75.));
  }
  float reflectionPath(float angle, float ripple) {
    return exp(-abs(sin(angle)+.036*ripple)*17.)*step(0.,cos(angle));
  }
  // A curved upper sky keeps the drift finite near the horizon. Project
  // using the ray, not screen UVs, including the reflected ray in the lake.
  vec3 movingSky(vec3 sky,float angle,float elev,float clear){
    if(elev<.025)return sky;
    vec2 direction=vec2(sin(angle),-cos(angle));
    vec2 uv=direction*(.22*cos(elev)/(.26+sin(elev)));
    vec2 drift=wind();
    vec2 origin=(cameraPosition.xz-vec2(0.,travel))*.00018;
    float lower=texture2D(vapour,uv+drift+origin).r;
    float upper=texture2D(vapour,uv*1.62+drift*.47+origin*.54+.32).r;
    float wet=atmosphere.z;
    float density=.76*lower+.24*upper+.105*wet;
    float cover=smoothstep(.495,.635,density);
    float edge=smoothstep(.504,.57,density)*(1.-smoothstep(.57,.615,density));
    float veil=smoothstep(.025,.255,elev)*mix(clear,1.,smoothstep(.21,.36,elev));
    float high=smoothstep(.1,.8,elev);
    vec3 cloud=palette(vec3(.64,.85,1.),vec3(1.,.47,.32),vec3(.07,.126,.237));
    cloud=mix(cloud,haze()*.65,wet);
    float light=1.-.85*atmosphere.y;
    cloud+=vec3(.32,.24,.15)*light*(1.-wet)*edge;
    sky=mix(sky,cloud,veil*(.44+.19*high)*cover);
    // Thin, moving sunbeams converge toward the setting sun. Keep a soft
    // falloff over distant ridges and suppress them in rain and moonlight.
    float dusk=atmosphere.x;
    float az=angle-.205;
    vec2 sun=vec2(sin(az)*cos(elev),elev-.142);
    float reach=(1.-smoothstep(.09,.53,length(sun)))*smoothstep(.7,.93,cos(az));
    if(dusk>0. && reach>0.){
      vec2 axis=sun/max(.03,length(sun));
      float gaps=texture2D(vapour,axis*.22+drift+.19).r;
      float shaft=smoothstep(.5,.67,gaps)*smoothstep(.045,.11,length(sun));
      sky+=vec3(.43,.227,.085)*shaft*reach*dusk*(1.-wet)*clear*(1.-cover);
    }
    return sky;
  }
  vec3 skyColour(float angle, float elev) {
    vec3 c=backdrop(angle,elev);

    float brightness=dot(c,vec3(.23,.65,.12));
    float high=smoothstep(.016,.57,elev);
    float clouds=smoothstep(.39,.96,brightness);
    vec3 evening=mix(vec3(1.,.36,.115),vec3(.088,.046,.225),high);
    evening=mix(evening,vec3(1.,.46,.279)-high*vec3(.27,.17,.08),clouds);
    evening*=.41+.75*brightness;
    evening+=vec3(.10,.018,.063)*c;
    vec3 night=mix(vec3(.044,.134,.28),vec3(.003,.007,.052),smoothstep(-.025,.38,elev));
    night=night*(.46+.77*brightness)+c*vec3(.028,.039,.085);
    // Saturated blue sky and bright cloud tops transmit light. Keep the
    // lower, earth-coloured islands and buildings in front of the sky.
    float openSky=max(smoothstep(.32,.6,c.b-c.r),smoothstep(.57,.8,brightness));
    openSky=mix(openSky,1.,smoothstep(.19,.34,elev));
    openSky=mix(openSky,1.,climate.x*smoothstep(.04,.12,elev));
    if(dot(atmosphere,vec3(1.))<.0001) return movingSky(c,angle,elev,openSky);
    float clearSky=smoothstep(.075,.18,elev)*openSky;
    if(atmosphere.y>0. && clearSky>0.)
      night+=vec3(.84,.92,1.)*stars(angle,elev)*clearSky*(1.-.93*clouds);
    vec3 sky=palette(c,evening,night);
    // A warm sunset disk and a cool, textured moon, with a broad painted halo.
    if(atmosphere.x>0.) {
      vec2 uv=vec2(sin(angle-.205)*cos(elev),elev-.142+.17*atmosphere.y);
      float d=length(uv)+step(0.,-cos(angle-.205));
      float disc=1.-smoothstep(.044,.047,d);
      sky+=vec3(1.,.49,.13)*atmosphere.x*(exp(-d*10.)+.6*exp(-d*26.));
      sky=mix(sky,vec3(1.,.966,.64),disc*openSky*atmosphere.x);
    }
    if(atmosphere.y>0.) {
      vec2 uv=vec2(sin(angle+.096)*cos(elev),elev-.196*atmosphere.y);
      float d=length(uv)+step(0.,-cos(angle+.096));
      float disc=1.-smoothstep(.044,.047,d);
      float halo=exp(-d*10.)+.6*exp(-d*26.);
      float crater=sin(uv.x*146.+sin(uv.y*171.))+sin(177.*uv.y+uv.x*41.);
      vec3 moon=vec3(.85,.93,1.)-.12*smoothstep(.1,1.8,crater);
      sky+=halo*vec3(.08,.23,.37)*atmosphere.y;
      sky=mix(sky,moon,disc*openSky*atmosphere.y);
    }
    vec3 overcast=palette(vec3(.26,.37,.46),vec3(.38,.246,.25),vec3(.032,.064,.119));
    sky=mix(sky,overcast*(.39+.85*brightness-.27*high),atmosphere.z);
    return movingSky(sky,angle,elev,openSky);
  }
  vec3 horizon(vec3 ray) {
    float angle = atan(ray.x,-ray.z);
    float elev = asin(clamp(ray.y,-1.,1.));
    vec3 distant = skyColour(angle,elev);
    vec3 mist = mix(vec3(.52,.83,.94),haze(),climate.x+.5*climate.y);
    mist = mix(mist,haze(),max(atmosphere.x+atmosphere.y,atmosphere.z));
    distant = mix(distant,mist,.43*(1.-smoothstep(.0,.145,abs(elev+.014))));
    if (ray.y >= -.004) return distant;

    float range = (cameraPosition.y - waterLevel) / -ray.y;
    vec2 pos = cameraPosition.xz + ray.xz*range - vec2(0.,travel);
    pos += vec2(.42*seconds,.28*seconds);
    float ripple = sin(pos.y*2.6 + 2.1*sin(pos.x*.48+.69*seconds)) + sin(pos.y*5.1+pos.x*.65-.85*seconds)
                 + .42*sin(pos.x*2.+pos.y*3.8);
    ripple *= 1.-smoothstep(31.,94.,range);
    float swell = .5+.25*sin(pos.x*.16+pos.y*.25-.61*seconds)+.25*sin(pos.y*.08-pos.x*.17);
    vec3 water = mix(vec3(.014,.35,.64),vec3(.016,.66,.66),mix(swell,.5,smoothstep(36.,144.,range)));
    water=palette(water,vec3(.19,.086,.196)+water*.23,vec3(.003,.016,.054)+water*.07);
    water=mix(water,haze()*.54,.69*atmosphere.z);
    vec3 reflection = skyColour(angle+.005*ripple,-elev*.86+.009*ripple);
    water = mix(water, reflection, .13+.22*smoothstep(18.,100.,range));
    if(atmosphere.x+atmosphere.y>0.) {
      vec3 sunset=vec3(1.,.55,.19)*reflectionPath(angle-.205,ripple);
      vec3 moon=vec3(.3,.65,.98)*reflectionPath(angle+.096,ripple);
      water+=smoothstep(.12,2.2,ripple)*(1.-atmosphere.z)*palette(vec3(0.),sunset,moon);
    }
    water += (1.-.78*atmosphere.y-.2*atmosphere.z)*(.37*smoothstep(1.82,2.25,ripple)+.013*ripple)*(1.-smoothstep(34.,94.,range));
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
    atmosphere: { value: new T.Vector3() },
    climate: { value: climate },
    vapour: { value: cloudTexture() },
    panorama: painting('sky.png'),
    canyon: painting('brass.png'),
    travel: { value: 0 },
    seconds: { value: 0 },
    portal: { value: new T.Vector2() },
    headlight: { value: new T.Vector4() },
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
  // One mipmapped pigment swatch for the entire route. Coordinates follow
  // the railway origin, so the grain stays on the ground across chunk swaps.
  const rng = random(718);
  const pigment = new T.DataTexture(
    Uint8Array.from({ length: 128 * 128 }, () => rng() * 256),
    128,
    128,
    T.RedFormat,
  );
  pigment.wrapS = pigment.wrapT = T.RepeatWrapping;
  pigment.magFilter = T.LinearFilter;
  pigment.minFilter = T.LinearMipMapLinearFilter;
  pigment.generateMipmaps = true;
  pigment.needsUpdate = true;
  const terrain = new T.ShaderMaterial({
    uniforms: { ...uniforms, ...lighting, pigment: { value: pigment } },
    vertexColors: true,
    side: T.DoubleSide,
    vertexShader: `
      varying vec3 world;
      varying vec3 tint;
      attribute float bend, lamp, ground, finish;
      varying float emission, substrate, surfaceKind;
      varying vec3 localPos;
      uniform float travel;
      uniform float seconds;
      void main(){
        world=(modelMatrix*vec4(position,1.)).xyz;
        tint=color;
        emission=lamp;
        substrate=ground;
        surfaceKind=finish;
        localPos=position;
        if(bend>0.){
          vec2 field=vec2(world.x,world.z-travel);
          float gust=sin(dot(field,vec2(.53,.21))-seconds*2.)+.43*sin(dot(field,vec2(-.24,.61))-seconds*2.7);
          world.xz+=vec2(.16,.068)*gust;
          world.y-=.038*gust*gust;
          tint*=1.+.17*gust;
        }
        gl_Position=projectionMatrix*viewMatrix*vec4(world,1.);
      }`,
    fragmentShader:
      landscape +
      lightShader +
      `
      varying vec3 world;
      varying vec3 tint;
      varying float emission, substrate, surfaceKind;
      varying vec3 localPos;
      uniform vec4 headlight;
      uniform sampler2D pigment;
      void main(){
        vec3 normal=cross(dFdx(world),dFdy(world));
        normal*=inversesqrt(max(dot(normal,normal),1.e-18));
        if (world.y < waterLevel) discard;
        vec3 delta=world-cameraPosition;
        float d=length(delta);
        float fade=max(smoothstep(141.,201.,d),smoothstep(101.,155.,world.z));
        vec3 base=tint;
        if(substrate>.5 && substrate<2.5){
          vec2 p=vec2(world.x,world.z-travel);
          if(substrate>1.5){
            float gravel=texture2D(pigment,p/10.).r;
            base*=.56+.85*gravel;
          }else{
            float broad=texture2D(pigment,p*vec2(.003,.006)).r;
            float fine=texture2D(pigment,p*vec2(.026,.061)).r;
            float wash=.75+.31*broad+.16*fine;
            float crop=climate.y*smoothstep(.20,.50,tint.r-tint.b);
            float rows=sin(dot(p,vec2(1.32,.45))+.52*sin(p.y*.16)+world.y*.42);
            wash+=crop*(.105*rows+.07*smoothstep(.55,.7,broad))*(1.-smoothstep(46.,108.,d));
            base*=wash;
          }
        }
        vec3 litScene=daylight(base,world,normal,-delta/d,surfaceKind);
        float lamps=min(1.,.73*atmosphere.x+atmosphere.y+.24*atmosphere.z);
        litScene+=emission*lamps*vec3(1.,.48,.107)*(.66+.47*tint.r);
        if(surfaceKind>3.5 && lamps>0.){
          // A soft wash beneath each row of arched windows, in coach space.
          float side=smoothstep(1.18,1.32,abs(localPos.x))*(1.-smoothstep(3.4,3.92,abs(localPos.z)));
          float panes=.79+.21*cos(localPos.z*5.818);
          float rear=smoothstep(3.9,4.,abs(localPos.z))*(1.-smoothstep(.2,.92,abs(localPos.x)));
          float glow=1.-smoothstep(.22,1.19,abs(localPos.y-2.68));
          litScene+=vec3(.22,.072,.012)*glow*(side*panes+rear)*lamps;
        }
        float low=1.-smoothstep(1.,24.,world.y);
        float veil=mix(.57*smoothstep(27.,182.,d)+.22*low*smoothstep(55.,156.,d),
                       .87*smoothstep(8.,128.,d),atmosphere.z);
        vec3 c=mix(litScene,haze(),veil);
        float inside=smoothstep(-1.,5.,min(portal.x-world.z,world.z-portal.y))*
                     (1.-smoothstep(10.,11.,world.y));
        if(inside>0. && substrate<2.5) {
          float lamp=pow(.5+.5*cos((world.z-portal.x+4.)*.785398),3.);
          vec3 glow=vec3(.78,.34,.095)*lamp*(1.-smoothstep(1.,6.,abs(world.y-3.2)));
          float lit=smoothstep(.64,.91,tint.r)*smoothstep(.40,.71,tint.g);
          vec3 shade=tint*(vec3(.155,.175,.24)+glow)+vec3(.98,.55,.19)*lit;
          c=mix(c,shade,inside);
        }
        // Project a soft cone from the headlamp onto the track and verges.
        float beam=max(inside,.24*atmosphere.x+atmosphere.y+.19*atmosphere.z);
        if(beam>0.) {
          vec2 rel=world.xz-headlight.xy;
          float along=dot(rel,headlight.zw);
          float across=dot(rel,vec2(headlight.w,-headlight.z));
          float radius=length(vec2(across,world.y-3.2+.16*along));
          float focus=1.-smoothstep(.1,.43,radius/max(.1,along));
          float power=focus*smoothstep(0.,4.,along)*(1.-smoothstep(6.,38.,along));
          c+=beam*power*vec3(1.,.59,.22)*(tint+.06);
        }
        if(surfaceKind<.5 && world.y<.67 && world.y> -1.5 && d<78.)
          c=mix(c,undercarriage(c,world,lamps*(1.-inside),normal.y),1.-smoothstep(58.,78.,d));
        if(fade>0.) c=mix(c,horizon(delta/d),fade);
        gl_FragColor=vec4(c,1.);
        #include <colorspace_fragment>
      }`,
  });
  Object.assign(terrain.defaultAttributeValues, { bend: [0], lamp: [0], ground: [0], finish: [0] });
  return {
    sky,
    terrain,
    climate,
    travel: uniforms.travel,
    seconds: uniforms.seconds,
    portal: uniforms.portal.value,
    headlight: uniforms.headlight.value,
    atmosphere: uniforms.atmosphere.value,
  };
}
