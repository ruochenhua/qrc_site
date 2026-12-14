"use strict";(()=>{var Up={G:[43,50,59,62,69],D:[38,45,57,62,66],F:[42,50,57,62,69],E:[40,47,55,62,67],C:[36,43,55,59,64],A:[45,52,60,64,67],B:[47,54,57,62,66],S:[38,45,55,62,69],H:[35,42,57,63,66],T:[36,43,55,60,64]},Fp={A:69,B:71,C:60,D:62,E:64,F:66,G:67,c:72,d:74,e:76,f:78,g:79,h:63};function wo(i,t,e,n){let s=n.flatMap(([r,o])=>o.split("|").map((a,c)=>({notes:a,chord:Up[r[c]]})));return{title:i,bars:s,seconds:t*60/e}}var Ms=[wo("\u6674\u7A7A\u6162\u8F66",2,60,[["GFECGASD","B--d-A|A---F-|G--B--|e-----|..Bd-A|G-E---|...A--|..F-A-"],["GFEBCGAD","B--d-A|A--F-D|E-G-B-|A-----|G-B-e-|d--B-G|A-G-E-|F---A-"],["CDBEACSD","G--B-d|e-d-A-|B--F-A|G---E-|E-G-A-|B--G-E|D---G-|F--A--"],["GFEBCADG","B--d-e|d--A-F|G-B-d-|A--F--|E-G-B-|A-G-E-|D-F-A-|G-----"],["TCGDAESD","..EG-B|c---B-|d-B-G-|A---..|E-A-ce|B--G--|..D-G-|A--F--"],["ECGFCASD","......|...E--|d---B-|A-----|G--E--|C--E-G|A-----|...D-F"]]),wo("\u94DC\u57CE\u62A5\u65F6",4,96,[["EECTAGBH","E-.B-G.F|E--.GAB.|c--B.G--|E--...D.|A-.E-G.A|B--d-B-G|F--.D-F-|h---..F."],["ECGDACEH","E-G.B--d|c-.B-G--|B---.AG.|F--A.D--|E--G.A-c|B-G.E--D|E--.B-G-|F-h-.B.."],["TCGDAEHH","c---.B-G|E-G.c--e|d--B..G-|A-F.D---|A-c.B-G-|B--.E-G.|F--.h--F|B---..F."],["EBCGACTH","B---..GF|D--.F--A|G-E...c-|B---..G-|A-E-c---|G---E-D-|C-E-G-c-|B---..h-"],["ECGDAHEE","E-.B-G.F|G--.c-B-|d--B.G--|F---.A--|E--c.A-G|F-h-.F--|E-------|....G-F."]]),wo("\u9EA6\u6D6A\u5706\u821E\u66F2",3,108,[["TDGECGAD","E-G-cB|A--F-A|B-d-BG|E---.G|e-d-cB|d--B-G|A-E-GA|F---.D"],["GDCGACDG","G-B-dB|A-F-DA|G-E-Gc|B---AG|A-c-e-|d-c-BG|A-F-DA|G---.."],["ECGDAESD","B-G-EB|c-e-dc|B--d-G|A---.F|E-G-Ac|B-G-E-|D-G-BA|F---.D"],["AGCTDGAS","c---.E|B--G-D|E-G-B-|c---..|F--A-d|B-G-D-|E-A-cB|A-----"],["ECGDACTD","G--E-B|c-B-G-|d---BG|F--D-.|E-G-A-|B--G-E|G-c-e-|d--A-F"],["TCGDAEDG","E-G-cB|c-e-g-|d-B-GB|A---.F|A-c-e-|d-B-GE|F-A-DF|G-----"]]),wo("\u955C\u6E56\u4F59\u5149",4,64,[["CGEBACSD","e----.d-|B-------|G---..B-|A---....|E----.G-|B--.d---|A-----G-|F---...."],["GECDAGTS","d---.B--|G----...|E--G--B-|A---....|c---..E-|B----G--|E-----G-|D-------"],["CGBEACSD","....G-B-|d---..B-|F---.A--|G----...|E--A----|G---..E-|D---G---|A---.F--"],["ECGFAEDG","B---.d--|e-----G-|d---.B--|A---....|c---..B-|G----.E-|F--.A---|G-------"]])];function Np(i,t){function e(u,...f){let d=i.createStereoPanner();d.pan.value=u,d.connect(t);let g=i.createPeriodicWave(new Float32Array(f.length+1),Float32Array.from([0,...f]));return(x,m,p,_,y=.009,v=0)=>{let E=i.createOscillator(),A=i.createGain();if(E.setPeriodicWave(g),E.frequency.value=440*2**((x-69)/12),E.detune.value=v,y>=.03&&_>.44){let P=Float32Array.from({length:64},(S,M)=>{let T=_*M/63;return v-13*Math.exp(-32*T)+Math.min(1,T*2)*Math.sin(2*Math.PI*4.8*T)*(y>.2?2.4:6)});E.detune.setValueCurveAtTime(P,m,_)}let I=A.gain;I.setValueAtTime(0,m),I.linearRampToValueAtTime(p,m+y),y>=.03?(I.linearRampToValueAtTime(p*.8,m+_*.74),I.linearRampToValueAtTime(0,m+_)):(I.exponentialRampToValueAtTime(p*.37,m+_*.17),I.exponentialRampToValueAtTime(1e-5,m+_)),E.connect(A).connect(d),E.start(m),E.stop(m+_)}}let n=e(-.12,1,.43,.21,.11,.075,.038,.02,.007),s=e(.24,1,.48,.31,.2,.09,.061,.042,.025,.012),r=e(.38,1,.14,.017,.3,.013,.01,.09),o=e(-.16,1,.84,.55,.32,.16,.065,.04),a=e(.14,1,.11,.18,.025,.039),c=e(-.35,1,.5,.09,.28,.04,.16),l=e(0,1,.36,.12);function h(u,f){let d=i.createOscillator(),g=i.createGain();d.frequency.setValueAtTime(f?134:1730,u),d.frequency.exponentialRampToValueAtTime(f?53:890,u+.045),g.gain.setValueAtTime(0,u),g.gain.linearRampToValueAtTime(f?.14:.036,u+.003),g.gain.exponentialRampToValueAtTime(1e-5,u+(f?.28:.07)),d.connect(g).connect(t),d.start(u),d.stop(u+.29)}return(u,f,d)=>{let{bars:g,seconds:x}=Ms[u],{chord:m,notes:p}=g[f%g.length],_=x/p.length,y=f%8>=4,v=f%4===3,E=P=>d+_*P,A=Math.floor(f%g.length/8),I=.84+.16*Math.sin(Math.PI*(f%8)/8);if(u===0)(y?[0,1,3,4,2,1]:[0,1,2,3,2,1]).forEach((S,M)=>{(M<4||!v)&&n(m[S],E(M)+[0,.013,.006,0,.019,.008][M],[.18,.1,.08,.105,.067,.054][M],M===0?3.5:2.15)}),!v&&A%2===0&&r(m[3]+12,E(2),.04,2.55),A%2&&(y||v)&&(a(m[3],E(1),.058,_*2.8,.08),a(m[2],E(4),.052,_*1.9,.06));else if(u===1){for(let S of[0,3,4,7])v&&S===7||l(m[S===0||S===4?0:1],E(S),S%4===0?.21:.106,S%4===0?1.6:.74);let P=v?[0,2,4,6.5]:y?[0,1.5,2,3.5,4,5.5,6,7]:[0,2,3.5,4,6];for(let S of P)h(E(S),S===0||S===4);for(let S of v?[2]:[2,5,6.5])c(m[2],E(S),.089,.87),c(m[3],E(S)+.014,.086,.88);f%2===0&&r(m[3]+12,E(0),.097,3.7)}else if(u===2){l(m[0],d,.184,1.52);for(let P of[2,4])c(m[2],E(P)+.006,.114,.91),c(m[P===2?3:4],E(P)+.032,.088,1.12);v||n(m[1],E(y?3.5:5),.074,.89),(A===2||A===3)&&(s(m[1],d,.065,1.1,.14),s(m[2],E(3),.04,.8,.13))}else l(m[0],d,.145,4.7,.47),[1,2,3,4].forEach((P,S)=>n(m[P],E([0,1,2.5,5][S]),.13-S*.014,4.6)),v||r(m[y?2:3]+12,E(6.5),.068,4.5),A%2===1&&f%2===0&&(a(m[2]+12,E(3.5),.042,1.75,.18),a(m[3]+12,E(6),.035,1.6,.16));if(u!==2||y)for(let P of m.slice(1,4)){let S=[.035,.025,.021,.052][u];s(P,d,S,x+.74,.45,-4),s(P,d,S*.75,x+.9,.57,5)}for(let P=0;P<p.length;P++){let S=Fp[p[P]];if(!S)continue;let M=1;for(;p[P+M]==="-";)M++;let T=E(P)+.018,R=_*M;u===0?(n(S,T,.205*I,2.45+R*.44),n(S,T+.012,.053,1.76,.009,4)):u===1?(o(S-12,T,.145*I,R*.94+.075,.048),r(S,T,.062,1.78)):u===2?(a(S,T,.109*I,R*.93+.062,.041),c(S-12,T,.088,1.49)):(r(S,T,.134*I,4.9),n(S-12,T+.052,.143,4.8))}}}var Eo=class{constructor(t,e){this.ctx=t;let n=t.createGain();this.warmth=t.createBiquadFilter(),this.warmth.type="lowpass",this.warmth.frequency.value=9400,this.warmth.Q.value=-3,this.warmth.connect(e),n.connect(this.warmth),this.playBar=Np(t,n);let s=t.createConvolver(),r=t.createBuffer(2,Math.round(t.sampleRate*1.7),t.sampleRate);for(let a=0;a<2;a++){let c=r.getChannelData(a),l=0;for(let h=0;h<c.length;h++){let u=h/t.sampleRate;l+=.27*(Math.random()*2-1-l),u>.032&&(c[h]=l*Math.exp(-4.45*u))}for(let h of[.026,.047,.071,.113])c[Math.floor((h+a*.006)*t.sampleRate)]=1.8}s.buffer=r;let o=t.createGain();o.gain.value=.42,n.connect(s).connect(o).connect(this.warmth)}region=0;playBar;nextBar=Ms.map(()=>0);nextTime=0;timer;warmth;mood=0;setMood(t,e){let n=Math.round(Math.min(1,.76*t+.6*e)*32)/32;n!==this.mood&&(this.mood=n,this.warmth.frequency.setTargetAtTime(9400-7100*n,this.ctx.currentTime,.49))}scheduleThrough(t){for(;this.nextTime<t;){let e=this.nextBar[this.region];this.playBar(this.region,e,this.nextTime),this.nextBar[this.region]=(e+1)%Ms[this.region].bars.length,this.nextTime+=Ms[this.region].seconds}}setPlaying(t){if(!t)window.clearInterval(this.timer),this.timer=void 0;else if(this.timer===void 0){let e=()=>{let n=this.ctx.currentTime;this.nextTime<=n&&(this.nextTime=n+.035),this.scheduleThrough(n+.72)};e(),this.timer=window.setInterval(e,200)}}setRegion(t){this.region!==t&&(this.region=t)}};var Bu=0,Vl=1,Ou=2;var Hl=1,zu=2,Xn=3,ri=0,ke=1,Be=2,ci=0,Yi=1,Wl=2,Xl=3,ql=4,ku=5,Ei=100,Gu=101,Vu=102,Hu=103,Wu=104,Xu=200,qu=201,Yu=202,Zu=203,Qo=204,ta=205,Ju=206,$u=207,Ku=208,ju=209,Qu=210,tf=211,ef=212,nf=213,sf=214,Ra=0,Ia=1,Pa=2,Zi=3,Da=4,La=5,Ua=6,Fa=7,Na=0,rf=1,Ba=2,li=0,of=1,af=2,cf=3,lf=4,hf=5,uf=6,ff=7;var Yl=300,ls=301,hs=302,Oa=303,za=304,so=306,Hn=1e3,wi=1001,zs=1002,rn=1003,df=1004;var ro=1005;var We=1006,ka=1007;var qn=1008,Zl=1008,Un=1009,Jl=1010,$l=1011,js=1012,Ga=1013,Yn=1014,Fn=1015,Qs=1016,Va=1017,Ha=1018,tr=1020,Kl=35902,jl=35899,Ql=1021,th=1022,Tn=1023,ks=1026,er=1027,Di=1028,Wa=1029,eh=1030,Xa=1031;var qa=1033,oo=33776,ao=33777,co=33778,lo=33779,Ya=35840,Za=35841,Ja=35842,$a=35843,Ka=36196,ja=37492,Qa=37496,tc=37808,ec=37809,nc=37810,ic=37811,sc=37812,rc=37813,oc=37814,ac=37815,cc=37816,lc=37817,hc=37818,uc=37819,fc=37820,dc=37821,pc=36492,mc=36494,gc=36495,xc=36283,_c=36284,vc=36285,yc=36286;var Cr=2300,ea=2301,Ko=2302,Cl=2400,Rl=2401,Il=2402;var pf=3200,mf=3201;var nh=0,gf=1,hi="",we="srgb",Ji="srgb-linear",Rr="linear",ae="srgb";var qi=7680;var Pl=519,xf=512,_f=513,vf=514,ih=515,yf=516,bf=517,Mf=518,Sf=519,Dl=35044;var sh="300 es",Pn=2e3,Ir=2001;var oi=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},Ve=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],su=1234567,Tr=Math.PI/180,$i=180/Math.PI;function us(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Ve[i&255]+Ve[i>>8&255]+Ve[i>>16&255]+Ve[i>>24&255]+"-"+Ve[t&255]+Ve[t>>8&255]+"-"+Ve[t>>16&15|64]+Ve[t>>24&255]+"-"+Ve[e&63|128]+Ve[e>>8&255]+"-"+Ve[e>>16&255]+Ve[e>>24&255]+Ve[n&255]+Ve[n>>8&255]+Ve[n>>16&255]+Ve[n>>24&255]).toLowerCase()}function Kt(i,t,e){return Math.max(t,Math.min(e,i))}function rh(i,t){return(i%t+t)%t}function Bp(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function Op(i,t,e){return i!==t?(e-i)/(t-i):0}function wr(i,t,e){return(1-e)*i+e*t}function zp(i,t,e,n){return wr(i,t,1-Math.exp(-e*n))}function kp(i,t=1){return t-Math.abs(rh(i,t*2)-t)}function Gp(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function Vp(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function Hp(i,t){return i+Math.floor(Math.random()*(t-i+1))}function Wp(i,t){return i+Math.random()*(t-i)}function Xp(i){return i*(.5-Math.random())}function qp(i){i!==void 0&&(su=i);let t=su+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Yp(i){return i*Tr}function Zp(i){return i*$i}function Jp(i){return(i&i-1)===0&&i!==0}function $p(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function Kp(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function jp(i,t,e,n,s){let r=Math.cos,o=Math.sin,a=r(e/2),c=o(e/2),l=r((t+n)/2),h=o((t+n)/2),u=r((t-n)/2),f=o((t-n)/2),d=r((n-t)/2),g=o((n-t)/2);switch(s){case"XYX":i.set(a*h,c*u,c*f,a*l);break;case"YZY":i.set(c*f,a*h,c*u,a*l);break;case"ZXZ":i.set(c*u,c*f,a*h,a*l);break;case"XZX":i.set(a*h,c*g,c*d,a*l);break;case"YXY":i.set(c*d,a*h,c*g,a*l);break;case"ZYZ":i.set(c*g,c*d,a*h,a*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Bs(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function Ke(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var Xt={DEG2RAD:Tr,RAD2DEG:$i,generateUUID:us,clamp:Kt,euclideanModulo:rh,mapLinear:Bp,inverseLerp:Op,lerp:wr,damp:zp,pingpong:kp,smoothstep:Gp,smootherstep:Vp,randInt:Hp,randFloat:Wp,randFloatSpread:Xp,seededRandom:qp,degToRad:Yp,radToDeg:Zp,isPowerOfTwo:Jp,ceilPowerOfTwo:$p,floorPowerOfTwo:Kp,setQuaternionFromProperEuler:jp,normalize:Ke,denormalize:Bs},ft=class i{constructor(t=0,e=0){i.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Kt(this.x,t.x,e.x),this.y=Kt(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Kt(this.x,t,e),this.y=Kt(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Kt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Kt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},je=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let c=n[s+0],l=n[s+1],h=n[s+2],u=n[s+3],f=r[o+0],d=r[o+1],g=r[o+2],x=r[o+3];if(a===0){t[e+0]=c,t[e+1]=l,t[e+2]=h,t[e+3]=u;return}if(a===1){t[e+0]=f,t[e+1]=d,t[e+2]=g,t[e+3]=x;return}if(u!==x||c!==f||l!==d||h!==g){let m=1-a,p=c*f+l*d+h*g+u*x,_=p>=0?1:-1,y=1-p*p;if(y>Number.EPSILON){let E=Math.sqrt(y),A=Math.atan2(E,p*_);m=Math.sin(m*A)/E,a=Math.sin(a*A)/E}let v=a*_;if(c=c*m+f*v,l=l*m+d*v,h=h*m+g*v,u=u*m+x*v,m===1-a){let E=1/Math.sqrt(c*c+l*l+h*h+u*u);c*=E,l*=E,h*=E,u*=E}}t[e]=c,t[e+1]=l,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,s,r,o){let a=n[s],c=n[s+1],l=n[s+2],h=n[s+3],u=r[o],f=r[o+1],d=r[o+2],g=r[o+3];return t[e]=a*g+h*u+c*d-l*f,t[e+1]=c*g+h*f+l*u-a*d,t[e+2]=l*g+h*d+a*f-c*u,t[e+3]=h*g-a*u-c*f-l*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,c=Math.sin,l=a(n/2),h=a(s/2),u=a(r/2),f=c(n/2),d=c(s/2),g=c(r/2);switch(o){case"XYZ":this._x=f*h*u+l*d*g,this._y=l*d*u-f*h*g,this._z=l*h*g+f*d*u,this._w=l*h*u-f*d*g;break;case"YXZ":this._x=f*h*u+l*d*g,this._y=l*d*u-f*h*g,this._z=l*h*g-f*d*u,this._w=l*h*u+f*d*g;break;case"ZXY":this._x=f*h*u-l*d*g,this._y=l*d*u+f*h*g,this._z=l*h*g+f*d*u,this._w=l*h*u-f*d*g;break;case"ZYX":this._x=f*h*u-l*d*g,this._y=l*d*u+f*h*g,this._z=l*h*g-f*d*u,this._w=l*h*u+f*d*g;break;case"YZX":this._x=f*h*u+l*d*g,this._y=l*d*u+f*h*g,this._z=l*h*g-f*d*u,this._w=l*h*u-f*d*g;break;case"XZY":this._x=f*h*u-l*d*g,this._y=l*d*u-f*h*g,this._z=l*h*g+f*d*u,this._w=l*h*u+f*d*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],c=e[9],l=e[2],h=e[6],u=e[10],f=n+a+u;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(h-c)*d,this._y=(r-l)*d,this._z=(o-s)*d}else if(n>a&&n>u){let d=2*Math.sqrt(1+n-a-u);this._w=(h-c)/d,this._x=.25*d,this._y=(s+o)/d,this._z=(r+l)/d}else if(a>u){let d=2*Math.sqrt(1+a-n-u);this._w=(r-l)/d,this._x=(s+o)/d,this._y=.25*d,this._z=(c+h)/d}else{let d=2*Math.sqrt(1+u-n-a);this._w=(o-s)/d,this._x=(r+l)/d,this._y=(c+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Kt(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,c=e._y,l=e._z,h=e._w;return this._x=n*h+o*a+s*l-r*c,this._y=s*h+o*c+r*a-n*l,this._z=r*h+o*l+n*c-s*a,this._w=o*h-n*a-s*c-r*l,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,s=this._y,r=this._z,o=this._w,a=o*t._w+n*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;let c=1-a*a;if(c<=Number.EPSILON){let d=1-e;return this._w=d*o+e*this._w,this._x=d*n+e*this._x,this._y=d*s+e*this._y,this._z=d*r+e*this._z,this.normalize(),this}let l=Math.sqrt(c),h=Math.atan2(l,a),u=Math.sin((1-e)*h)/l,f=Math.sin(e*h)/l;return this._w=o*u+this._w*f,this._x=n*u+this._x*f,this._y=s*u+this._y*f,this._z=r*u+this._z*f,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},D=class i{constructor(t=0,e=0,n=0){i.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(ru.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(ru.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,c=t.w,l=2*(o*s-a*n),h=2*(a*e-r*s),u=2*(r*n-o*e);return this.x=e+c*l+o*u-a*h,this.y=n+c*h+a*l-r*u,this.z=s+c*u+r*h-o*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Kt(this.x,t.x,e.x),this.y=Kt(this.y,t.y,e.y),this.z=Kt(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Kt(this.x,t,e),this.y=Kt(this.y,t,e),this.z=Kt(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Kt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,c=e.z;return this.x=s*c-r*a,this.y=r*o-n*c,this.z=n*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return el.copy(this).projectOnVector(t),this.sub(el)}reflect(t){return this.sub(el.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Kt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},el=new D,ru=new je,Yt=class i{constructor(t,e,n,s,r,o,a,c,l){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,c,l)}set(t,e,n,s,r,o,a,c,l){let h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=c,h[6]=n,h[7]=o,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],h=n[4],u=n[7],f=n[2],d=n[5],g=n[8],x=s[0],m=s[3],p=s[6],_=s[1],y=s[4],v=s[7],E=s[2],A=s[5],I=s[8];return r[0]=o*x+a*_+c*E,r[3]=o*m+a*y+c*A,r[6]=o*p+a*v+c*I,r[1]=l*x+h*_+u*E,r[4]=l*m+h*y+u*A,r[7]=l*p+h*v+u*I,r[2]=f*x+d*_+g*E,r[5]=f*m+d*y+g*A,r[8]=f*p+d*v+g*I,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8];return e*o*h-e*a*l-n*r*h+n*a*c+s*r*l-s*o*c}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],u=h*o-a*l,f=a*c-h*r,d=l*r-o*c,g=e*u+n*f+s*d;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/g;return t[0]=u*x,t[1]=(s*l-h*n)*x,t[2]=(a*n-s*o)*x,t[3]=f*x,t[4]=(h*e-s*c)*x,t[5]=(s*r-a*e)*x,t[6]=d*x,t[7]=(n*c-l*e)*x,t[8]=(o*e-n*r)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*o+l*a)+o+t,-s*l,s*c,-s*(-l*o+c*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(nl.makeScale(t,e)),this}rotate(t){return this.premultiply(nl.makeRotation(-t)),this}translate(t,e){return this.premultiply(nl.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},nl=new Yt;function oh(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function Gs(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Tf(){let i=Gs("canvas");return i.style.display="block",i}var ou={};function Vs(i){i in ou||(ou[i]=!0,console.warn(i))}function wf(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var au=new Yt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),cu=new Yt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Qp(){let i={enabled:!0,workingColorSpace:Ji,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===ae&&(s.r=si(s.r),s.g=si(s.g),s.b=si(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===ae&&(s.r=Os(s.r),s.g=Os(s.g),s.b=Os(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===hi?Rr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return Vs("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return Vs("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(s,r)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Ji]:{primaries:t,whitePoint:n,transfer:Rr,toXYZ:au,fromXYZ:cu,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:we},outputColorSpaceConfig:{drawingBufferColorSpace:we}},[we]:{primaries:t,whitePoint:n,transfer:ae,toXYZ:au,fromXYZ:cu,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:we}}}),i}var ee=Qp();function si(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Os(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Ss,na=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Ss===void 0&&(Ss=Gs("canvas")),Ss.width=t.width,Ss.height=t.height;let s=Ss.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=Ss}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Gs("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=si(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(si(e[n]/255)*255):e[n]=si(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},tm=0,Hs=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:tm++}),this.uuid=us(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):e instanceof VideoFrame?t.set(e.displayHeight,e.displayWidth,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(il(s[o].image)):r.push(il(s[o]))}else r=il(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function il(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?na.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var em=0,sl=new D,Xe=class i extends oi{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=wi,s=wi,r=We,o=qn,a=Tn,c=Un,l=i.DEFAULT_ANISOTROPY,h=hi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:em++}),this.uuid=us(),this.name="",this.source=new Hs(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new ft(0,0),this.repeat=new ft(1,1),this.center=new ft(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Yt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(sl).x}get height(){return this.source.getSize(sl).y}get depth(){return this.source.getSize(sl).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Yl)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Hn:t.x=t.x-Math.floor(t.x);break;case wi:t.x=t.x<0?0:1;break;case zs:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Hn:t.y=t.y-Math.floor(t.y);break;case wi:t.y=t.y<0?0:1;break;case zs:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Xe.DEFAULT_IMAGE=null;Xe.DEFAULT_MAPPING=Yl;Xe.DEFAULT_ANISOTROPY=1;var ne=class i{constructor(t=0,e=0,n=0,s=1){i.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,c=t.elements,l=c[0],h=c[4],u=c[8],f=c[1],d=c[5],g=c[9],x=c[2],m=c[6],p=c[10];if(Math.abs(h-f)<.01&&Math.abs(u-x)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+x)<.1&&Math.abs(g+m)<.1&&Math.abs(l+d+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let y=(l+1)/2,v=(d+1)/2,E=(p+1)/2,A=(h+f)/4,I=(u+x)/4,P=(g+m)/4;return y>v&&y>E?y<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(y),s=A/n,r=I/n):v>E?v<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(v),n=A/s,r=P/s):E<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(E),n=I/r,s=P/r),this.set(n,s,r,e),this}let _=Math.sqrt((m-g)*(m-g)+(u-x)*(u-x)+(f-h)*(f-h));return Math.abs(_)<.001&&(_=1),this.x=(m-g)/_,this.y=(u-x)/_,this.z=(f-h)/_,this.w=Math.acos((l+d+p-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Kt(this.x,t.x,e.x),this.y=Kt(this.y,t.y,e.y),this.z=Kt(this.z,t.z,e.z),this.w=Kt(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Kt(this.x,t,e),this.y=Kt(this.y,t,e),this.z=Kt(this.z,t,e),this.w=Kt(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Kt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},ia=class extends oi{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:We,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new ne(0,0,t,e),this.scissorTest=!1,this.viewport=new ne(0,0,t,e);let s={width:t,height:e,depth:n.depth},r=new Xe(s);this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(t={}){let e={minFilter:We,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new Hs(s)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Mn=class extends ia{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Pr=class extends Xe{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=rn,this.minFilter=rn,this.wrapR=wi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var sa=class extends Xe{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=rn,this.minFilter=rn,this.wrapR=wi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Wn=class{constructor(t=new D(1/0,1/0,1/0),e=new D(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Cn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Cn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Cn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Cn):Cn.fromBufferAttribute(r,o),Cn.applyMatrix4(t.matrixWorld),this.expandByPoint(Cn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Ao.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Ao.copy(n.boundingBox)),Ao.applyMatrix4(t.matrixWorld),this.union(Ao)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Cn),Cn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(mr),Co.subVectors(this.max,mr),Ts.subVectors(t.a,mr),ws.subVectors(t.b,mr),Es.subVectors(t.c,mr),_i.subVectors(ws,Ts),vi.subVectors(Es,ws),Vi.subVectors(Ts,Es);let e=[0,-_i.z,_i.y,0,-vi.z,vi.y,0,-Vi.z,Vi.y,_i.z,0,-_i.x,vi.z,0,-vi.x,Vi.z,0,-Vi.x,-_i.y,_i.x,0,-vi.y,vi.x,0,-Vi.y,Vi.x,0];return!rl(e,Ts,ws,Es,Co)||(e=[1,0,0,0,1,0,0,0,1],!rl(e,Ts,ws,Es,Co))?!1:(Ro.crossVectors(_i,vi),e=[Ro.x,Ro.y,Ro.z],rl(e,Ts,ws,Es,Co))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Cn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Cn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Qn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Qn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Qn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Qn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Qn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Qn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Qn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Qn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Qn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Qn=[new D,new D,new D,new D,new D,new D,new D,new D],Cn=new D,Ao=new Wn,Ts=new D,ws=new D,Es=new D,_i=new D,vi=new D,Vi=new D,mr=new D,Co=new D,Ro=new D,Hi=new D;function rl(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){Hi.fromArray(i,r);let a=s.x*Math.abs(Hi.x)+s.y*Math.abs(Hi.y)+s.z*Math.abs(Hi.z),c=t.dot(Hi),l=e.dot(Hi),h=n.dot(Hi);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>a)return!1}return!0}var nm=new Wn,gr=new D,ol=new D,Dn=class{constructor(t=new D,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):nm.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;gr.subVectors(t,this.center);let e=gr.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(gr,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(ol.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(gr.copy(t.center).add(ol)),this.expandByPoint(gr.copy(t.center).sub(ol))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},ti=new D,al=new D,Io=new D,yi=new D,cl=new D,Po=new D,ll=new D,Ws=class{constructor(t=new D,e=new D(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,ti)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=ti.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(ti.copy(this.origin).addScaledVector(this.direction,e),ti.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){al.copy(t).add(e).multiplyScalar(.5),Io.copy(e).sub(t).normalize(),yi.copy(this.origin).sub(al);let r=t.distanceTo(e)*.5,o=-this.direction.dot(Io),a=yi.dot(this.direction),c=-yi.dot(Io),l=yi.lengthSq(),h=Math.abs(1-o*o),u,f,d,g;if(h>0)if(u=o*c-a,f=o*a-c,g=r*h,u>=0)if(f>=-g)if(f<=g){let x=1/h;u*=x,f*=x,d=u*(u+o*f+2*a)+f*(o*u+f+2*c)+l}else f=r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*c)+l;else f=-r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*c)+l;else f<=-g?(u=Math.max(0,-(-o*r+a)),f=u>0?-r:Math.min(Math.max(-r,-c),r),d=-u*u+f*(f+2*c)+l):f<=g?(u=0,f=Math.min(Math.max(-r,-c),r),d=f*(f+2*c)+l):(u=Math.max(0,-(o*r+a)),f=u>0?r:Math.min(Math.max(-r,-c),r),d=-u*u+f*(f+2*c)+l);else f=o>0?-r:r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(al).addScaledVector(Io,f),d}intersectSphere(t,e){ti.subVectors(t.center,this.origin);let n=ti.dot(this.direction),s=ti.dot(ti)-n*n,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,c,l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return l>=0?(n=(t.min.x-f.x)*l,s=(t.max.x-f.x)*l):(n=(t.max.x-f.x)*l,s=(t.min.x-f.x)*l),h>=0?(r=(t.min.y-f.y)*h,o=(t.max.y-f.y)*h):(r=(t.max.y-f.y)*h,o=(t.min.y-f.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(t.min.z-f.z)*u,c=(t.max.z-f.z)*u):(a=(t.max.z-f.z)*u,c=(t.min.z-f.z)*u),n>c||a>s)||((a>n||n!==n)&&(n=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,ti)!==null}intersectTriangle(t,e,n,s,r){cl.subVectors(e,t),Po.subVectors(n,t),ll.crossVectors(cl,Po);let o=this.direction.dot(ll),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;yi.subVectors(this.origin,t);let c=a*this.direction.dot(Po.crossVectors(yi,Po));if(c<0)return null;let l=a*this.direction.dot(cl.cross(yi));if(l<0||c+l>o)return null;let h=-a*yi.dot(ll);return h<0?null:this.at(h/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ie=class i{constructor(t,e,n,s,r,o,a,c,l,h,u,f,d,g,x,m){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,c,l,h,u,f,d,g,x,m)}set(t,e,n,s,r,o,a,c,l,h,u,f,d,g,x,m){let p=this.elements;return p[0]=t,p[4]=e,p[8]=n,p[12]=s,p[1]=r,p[5]=o,p[9]=a,p[13]=c,p[2]=l,p[6]=h,p[10]=u,p[14]=f,p[3]=d,p[7]=g,p[11]=x,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,s=1/As.setFromMatrixColumn(t,0).length(),r=1/As.setFromMatrixColumn(t,1).length(),o=1/As.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let f=o*h,d=o*u,g=a*h,x=a*u;e[0]=c*h,e[4]=-c*u,e[8]=l,e[1]=d+g*l,e[5]=f-x*l,e[9]=-a*c,e[2]=x-f*l,e[6]=g+d*l,e[10]=o*c}else if(t.order==="YXZ"){let f=c*h,d=c*u,g=l*h,x=l*u;e[0]=f+x*a,e[4]=g*a-d,e[8]=o*l,e[1]=o*u,e[5]=o*h,e[9]=-a,e[2]=d*a-g,e[6]=x+f*a,e[10]=o*c}else if(t.order==="ZXY"){let f=c*h,d=c*u,g=l*h,x=l*u;e[0]=f-x*a,e[4]=-o*u,e[8]=g+d*a,e[1]=d+g*a,e[5]=o*h,e[9]=x-f*a,e[2]=-o*l,e[6]=a,e[10]=o*c}else if(t.order==="ZYX"){let f=o*h,d=o*u,g=a*h,x=a*u;e[0]=c*h,e[4]=g*l-d,e[8]=f*l+x,e[1]=c*u,e[5]=x*l+f,e[9]=d*l-g,e[2]=-l,e[6]=a*c,e[10]=o*c}else if(t.order==="YZX"){let f=o*c,d=o*l,g=a*c,x=a*l;e[0]=c*h,e[4]=x-f*u,e[8]=g*u+d,e[1]=u,e[5]=o*h,e[9]=-a*h,e[2]=-l*h,e[6]=d*u+g,e[10]=f-x*u}else if(t.order==="XZY"){let f=o*c,d=o*l,g=a*c,x=a*l;e[0]=c*h,e[4]=-u,e[8]=l*h,e[1]=f*u+x,e[5]=o*h,e[9]=d*u-g,e[2]=g*u-d,e[6]=a*h,e[10]=x*u+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(im,t,sm)}lookAt(t,e,n){let s=this.elements;return dn.subVectors(t,e),dn.lengthSq()===0&&(dn.z=1),dn.normalize(),bi.crossVectors(n,dn),bi.lengthSq()===0&&(Math.abs(n.z)===1?dn.x+=1e-4:dn.z+=1e-4,dn.normalize(),bi.crossVectors(n,dn)),bi.normalize(),Do.crossVectors(dn,bi),s[0]=bi.x,s[4]=Do.x,s[8]=dn.x,s[1]=bi.y,s[5]=Do.y,s[9]=dn.y,s[2]=bi.z,s[6]=Do.z,s[10]=dn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],h=n[1],u=n[5],f=n[9],d=n[13],g=n[2],x=n[6],m=n[10],p=n[14],_=n[3],y=n[7],v=n[11],E=n[15],A=s[0],I=s[4],P=s[8],S=s[12],M=s[1],T=s[5],R=s[9],z=s[13],F=s[2],G=s[6],W=s[10],q=s[14],X=s[3],nt=s[7],at=s[11],dt=s[15];return r[0]=o*A+a*M+c*F+l*X,r[4]=o*I+a*T+c*G+l*nt,r[8]=o*P+a*R+c*W+l*at,r[12]=o*S+a*z+c*q+l*dt,r[1]=h*A+u*M+f*F+d*X,r[5]=h*I+u*T+f*G+d*nt,r[9]=h*P+u*R+f*W+d*at,r[13]=h*S+u*z+f*q+d*dt,r[2]=g*A+x*M+m*F+p*X,r[6]=g*I+x*T+m*G+p*nt,r[10]=g*P+x*R+m*W+p*at,r[14]=g*S+x*z+m*q+p*dt,r[3]=_*A+y*M+v*F+E*X,r[7]=_*I+y*T+v*G+E*nt,r[11]=_*P+y*R+v*W+E*at,r[15]=_*S+y*z+v*q+E*dt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],c=t[9],l=t[13],h=t[2],u=t[6],f=t[10],d=t[14],g=t[3],x=t[7],m=t[11],p=t[15];return g*(+r*c*u-s*l*u-r*a*f+n*l*f+s*a*d-n*c*d)+x*(+e*c*d-e*l*f+r*o*f-s*o*d+s*l*h-r*c*h)+m*(+e*l*u-e*a*d-r*o*u+n*o*d+r*a*h-n*l*h)+p*(-s*a*h-e*c*u+e*a*f+s*o*u-n*o*f+n*c*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],u=t[9],f=t[10],d=t[11],g=t[12],x=t[13],m=t[14],p=t[15],_=u*m*l-x*f*l+x*c*d-a*m*d-u*c*p+a*f*p,y=g*f*l-h*m*l-g*c*d+o*m*d+h*c*p-o*f*p,v=h*x*l-g*u*l+g*a*d-o*x*d-h*a*p+o*u*p,E=g*u*c-h*x*c-g*a*f+o*x*f+h*a*m-o*u*m,A=e*_+n*y+s*v+r*E;if(A===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let I=1/A;return t[0]=_*I,t[1]=(x*f*r-u*m*r-x*s*d+n*m*d+u*s*p-n*f*p)*I,t[2]=(a*m*r-x*c*r+x*s*l-n*m*l-a*s*p+n*c*p)*I,t[3]=(u*c*r-a*f*r-u*s*l+n*f*l+a*s*d-n*c*d)*I,t[4]=y*I,t[5]=(h*m*r-g*f*r+g*s*d-e*m*d-h*s*p+e*f*p)*I,t[6]=(g*c*r-o*m*r-g*s*l+e*m*l+o*s*p-e*c*p)*I,t[7]=(o*f*r-h*c*r+h*s*l-e*f*l-o*s*d+e*c*d)*I,t[8]=v*I,t[9]=(g*u*r-h*x*r-g*n*d+e*x*d+h*n*p-e*u*p)*I,t[10]=(o*x*r-g*a*r+g*n*l-e*x*l-o*n*p+e*a*p)*I,t[11]=(h*a*r-o*u*r-h*n*l+e*u*l+o*n*d-e*a*d)*I,t[12]=E*I,t[13]=(h*x*s-g*u*s+g*n*f-e*x*f-h*n*m+e*u*m)*I,t[14]=(g*a*s-o*x*s-g*n*c+e*x*c+o*n*m-e*a*m)*I,t[15]=(o*u*s-h*a*s+h*n*c-e*u*c-o*n*f+e*a*f)*I,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,c=t.z,l=r*o,h=r*a;return this.set(l*o+n,l*a-s*c,l*c+s*a,0,l*a+s*c,h*a+n,h*c-s*o,0,l*c-s*a,h*c+s*o,r*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,o=e._y,a=e._z,c=e._w,l=r+r,h=o+o,u=a+a,f=r*l,d=r*h,g=r*u,x=o*h,m=o*u,p=a*u,_=c*l,y=c*h,v=c*u,E=n.x,A=n.y,I=n.z;return s[0]=(1-(x+p))*E,s[1]=(d+v)*E,s[2]=(g-y)*E,s[3]=0,s[4]=(d-v)*A,s[5]=(1-(f+p))*A,s[6]=(m+_)*A,s[7]=0,s[8]=(g+y)*I,s[9]=(m-_)*I,s[10]=(1-(f+x))*I,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements,r=As.set(s[0],s[1],s[2]).length(),o=As.set(s[4],s[5],s[6]).length(),a=As.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],Rn.copy(this);let l=1/r,h=1/o,u=1/a;return Rn.elements[0]*=l,Rn.elements[1]*=l,Rn.elements[2]*=l,Rn.elements[4]*=h,Rn.elements[5]*=h,Rn.elements[6]*=h,Rn.elements[8]*=u,Rn.elements[9]*=u,Rn.elements[10]*=u,e.setFromRotationMatrix(Rn),n.x=r,n.y=o,n.z=a,this}makePerspective(t,e,n,s,r,o,a=Pn,c=!1){let l=this.elements,h=2*r/(e-t),u=2*r/(n-s),f=(e+t)/(e-t),d=(n+s)/(n-s),g,x;if(c)g=r/(o-r),x=o*r/(o-r);else if(a===Pn)g=-(o+r)/(o-r),x=-2*o*r/(o-r);else if(a===Ir)g=-o/(o-r),x=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=f,l[12]=0,l[1]=0,l[5]=u,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=g,l[14]=x,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=Pn,c=!1){let l=this.elements,h=2/(e-t),u=2/(n-s),f=-(e+t)/(e-t),d=-(n+s)/(n-s),g,x;if(c)g=1/(o-r),x=o/(o-r);else if(a===Pn)g=-2/(o-r),x=-(o+r)/(o-r);else if(a===Ir)g=-1/(o-r),x=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=0,l[12]=f,l[1]=0,l[5]=u,l[9]=0,l[13]=d,l[2]=0,l[6]=0,l[10]=g,l[14]=x,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},As=new D,Rn=new ie,im=new D(0,0,0),sm=new D(1,1,1),bi=new D,Do=new D,dn=new D,lu=new ie,hu=new je,Qe=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],c=s[1],l=s[5],h=s[9],u=s[2],f=s[6],d=s[10];switch(e){case"XYZ":this._y=Math.asin(Kt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Kt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Kt(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-Kt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(Kt(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-Kt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return lu.makeRotationFromQuaternion(t),this.setFromRotationMatrix(lu,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return hu.setFromEuler(this),this.setFromQuaternion(hu,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Qe.DEFAULT_ORDER="XYZ";var Xs=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},rm=0,uu=new D,Cs=new je,ei=new ie,Lo=new D,xr=new D,om=new D,am=new je,fu=new D(1,0,0),du=new D(0,1,0),pu=new D(0,0,1),mu={type:"added"},cm={type:"removed"},Rs={type:"childadded",child:null},hl={type:"childremoved",child:null},Re=class i extends oi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:rm++}),this.uuid=us(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new D,e=new Qe,n=new je,s=new D(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ie},normalMatrix:{value:new Yt}}),this.matrix=new ie,this.matrixWorld=new ie,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Xs,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Cs.setFromAxisAngle(t,e),this.quaternion.multiply(Cs),this}rotateOnWorldAxis(t,e){return Cs.setFromAxisAngle(t,e),this.quaternion.premultiply(Cs),this}rotateX(t){return this.rotateOnAxis(fu,t)}rotateY(t){return this.rotateOnAxis(du,t)}rotateZ(t){return this.rotateOnAxis(pu,t)}translateOnAxis(t,e){return uu.copy(t).applyQuaternion(this.quaternion),this.position.add(uu.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(fu,t)}translateY(t){return this.translateOnAxis(du,t)}translateZ(t){return this.translateOnAxis(pu,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(ei.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Lo.copy(t):Lo.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),xr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ei.lookAt(xr,Lo,this.up):ei.lookAt(Lo,xr,this.up),this.quaternion.setFromRotationMatrix(ei),s&&(ei.extractRotation(s.matrixWorld),Cs.setFromRotationMatrix(ei),this.quaternion.premultiply(Cs.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(mu),Rs.child=t,this.dispatchEvent(Rs),Rs.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(cm),hl.child=t,this.dispatchEvent(hl),hl.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),ei.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),ei.multiply(t.parent.matrixWorld)),t.applyMatrix4(ei),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(mu),Rs.child=t,this.dispatchEvent(Rs),Rs.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(xr,t,om),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(xr,am,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let u=c[l];r(t.shapes,u)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(t.materials,this.material[c]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];s.animations.push(r(t.animations,c))}}if(e){let a=o(t.geometries),c=o(t.materials),l=o(t.textures),h=o(t.images),u=o(t.shapes),f=o(t.skeletons),d=o(t.animations),g=o(t.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),g.length>0&&(n.nodes=g)}return n.object=s,n;function o(a){let c=[];for(let l in a){let h=a[l];delete h.metadata,c.push(h)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}};Re.DEFAULT_UP=new D(0,1,0);Re.DEFAULT_MATRIX_AUTO_UPDATE=!0;Re.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var In=new D,ni=new D,ul=new D,ii=new D,Is=new D,Ps=new D,gu=new D,fl=new D,dl=new D,pl=new D,ml=new ne,gl=new ne,xl=new ne,Ti=class i{constructor(t=new D,e=new D,n=new D){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),In.subVectors(t,e),s.cross(In);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){In.subVectors(s,e),ni.subVectors(n,e),ul.subVectors(t,e);let o=In.dot(In),a=In.dot(ni),c=In.dot(ul),l=ni.dot(ni),h=ni.dot(ul),u=o*l-a*a;if(u===0)return r.set(0,0,0),null;let f=1/u,d=(l*c-a*h)*f,g=(o*h-a*c)*f;return r.set(1-d-g,g,d)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,ii)===null?!1:ii.x>=0&&ii.y>=0&&ii.x+ii.y<=1}static getInterpolation(t,e,n,s,r,o,a,c){return this.getBarycoord(t,e,n,s,ii)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,ii.x),c.addScaledVector(o,ii.y),c.addScaledVector(a,ii.z),c)}static getInterpolatedAttribute(t,e,n,s,r,o){return ml.setScalar(0),gl.setScalar(0),xl.setScalar(0),ml.fromBufferAttribute(t,e),gl.fromBufferAttribute(t,n),xl.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(ml,r.x),o.addScaledVector(gl,r.y),o.addScaledVector(xl,r.z),o}static isFrontFacing(t,e,n,s){return In.subVectors(n,e),ni.subVectors(t,e),In.cross(ni).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return In.subVectors(this.c,this.b),ni.subVectors(this.a,this.b),In.cross(ni).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,o,a;Is.subVectors(s,n),Ps.subVectors(r,n),fl.subVectors(t,n);let c=Is.dot(fl),l=Ps.dot(fl);if(c<=0&&l<=0)return e.copy(n);dl.subVectors(t,s);let h=Is.dot(dl),u=Ps.dot(dl);if(h>=0&&u<=h)return e.copy(s);let f=c*u-h*l;if(f<=0&&c>=0&&h<=0)return o=c/(c-h),e.copy(n).addScaledVector(Is,o);pl.subVectors(t,r);let d=Is.dot(pl),g=Ps.dot(pl);if(g>=0&&d<=g)return e.copy(r);let x=d*l-c*g;if(x<=0&&l>=0&&g<=0)return a=l/(l-g),e.copy(n).addScaledVector(Ps,a);let m=h*g-d*u;if(m<=0&&u-h>=0&&d-g>=0)return gu.subVectors(r,s),a=(u-h)/(u-h+(d-g)),e.copy(s).addScaledVector(gu,a);let p=1/(m+x+f);return o=x*p,a=f*p,e.copy(n).addScaledVector(Is,o).addScaledVector(Ps,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Ef={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Mi={h:0,s:0,l:0},Uo={h:0,s:0,l:0};function _l(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var zt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=we){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ee.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=ee.workingColorSpace){return this.r=t,this.g=e,this.b=n,ee.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=ee.workingColorSpace){if(t=rh(t,1),e=Kt(e,0,1),n=Kt(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=_l(o,r,t+1/3),this.g=_l(o,r,t),this.b=_l(o,r,t-1/3)}return ee.colorSpaceToWorking(this,s),this}setStyle(t,e=we){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=we){let n=Ef[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=si(t.r),this.g=si(t.g),this.b=si(t.b),this}copyLinearToSRGB(t){return this.r=Os(t.r),this.g=Os(t.g),this.b=Os(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=we){return ee.workingToColorSpace(He.copy(this),t),Math.round(Kt(He.r*255,0,255))*65536+Math.round(Kt(He.g*255,0,255))*256+Math.round(Kt(He.b*255,0,255))}getHexString(t=we){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ee.workingColorSpace){ee.workingToColorSpace(He.copy(this),e);let n=He.r,s=He.g,r=He.b,o=Math.max(n,s,r),a=Math.min(n,s,r),c,l,h=(a+o)/2;if(a===o)c=0,l=0;else{let u=o-a;switch(l=h<=.5?u/(o+a):u/(2-o-a),o){case n:c=(s-r)/u+(s<r?6:0);break;case s:c=(r-n)/u+2;break;case r:c=(n-s)/u+4;break}c/=6}return t.h=c,t.s=l,t.l=h,t}getRGB(t,e=ee.workingColorSpace){return ee.workingToColorSpace(He.copy(this),e),t.r=He.r,t.g=He.g,t.b=He.b,t}getStyle(t=we){ee.workingToColorSpace(He.copy(this),t);let e=He.r,n=He.g,s=He.b;return t!==we?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Mi),this.setHSL(Mi.h+t,Mi.s+e,Mi.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Mi),t.getHSL(Uo);let n=wr(Mi.h,Uo.h,e),s=wr(Mi.s,Uo.s,e),r=wr(Mi.l,Uo.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},He=new zt;zt.NAMES=Ef;var lm=0,ai=class extends oi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:lm++}),this.uuid=us(),this.name="",this.type="Material",this.blending=Yi,this.side=ri,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Qo,this.blendDst=ta,this.blendEquation=Ei,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new zt(0,0,0),this.blendAlpha=0,this.depthFunc=Zi,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Pl,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=qi,this.stencilZFail=qi,this.stencilZPass=qi,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Yi&&(n.blending=this.blending),this.side!==ri&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Qo&&(n.blendSrc=this.blendSrc),this.blendDst!==ta&&(n.blendDst=this.blendDst),this.blendEquation!==Ei&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Zi&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Pl&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==qi&&(n.stencilFail=this.stencilFail),this.stencilZFail!==qi&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==qi&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let c=r[a];delete c.metadata,o.push(c)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},ze=class extends ai{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new zt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Qe,this.combine=Na,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var Te=new D,Fo=new ft,hm=0,ge=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:hm++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Dl,this.updateRanges=[],this.gpuType=Fn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Fo.fromBufferAttribute(this,e),Fo.applyMatrix3(t),this.setXY(e,Fo.x,Fo.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Te.fromBufferAttribute(this,e),Te.applyMatrix3(t),this.setXYZ(e,Te.x,Te.y,Te.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Te.fromBufferAttribute(this,e),Te.applyMatrix4(t),this.setXYZ(e,Te.x,Te.y,Te.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Te.fromBufferAttribute(this,e),Te.applyNormalMatrix(t),this.setXYZ(e,Te.x,Te.y,Te.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Te.fromBufferAttribute(this,e),Te.transformDirection(t),this.setXYZ(e,Te.x,Te.y,Te.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=Bs(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=Ke(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Bs(e,this.array)),e}setX(t,e){return this.normalized&&(e=Ke(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Bs(e,this.array)),e}setY(t,e){return this.normalized&&(e=Ke(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Bs(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Ke(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Bs(e,this.array)),e}setW(t,e){return this.normalized&&(e=Ke(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=Ke(e,this.array),n=Ke(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=Ke(e,this.array),n=Ke(n,this.array),s=Ke(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=Ke(e,this.array),n=Ke(n,this.array),s=Ke(s,this.array),r=Ke(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Dl&&(t.usage=this.usage),t}};var Dr=class extends ge{constructor(t,e,n){super(new Uint8Array(t),e,n)}};var Lr=class extends ge{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Ur=class extends ge{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var Qt=class extends ge{constructor(t,e,n){super(new Float32Array(t),e,n)}},um=0,bn=new ie,vl=new Re,Ds=new D,pn=new Wn,_r=new Wn,Ne=new D,ye=class i extends oi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:um++}),this.uuid=us(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(oh(t)?Ur:Lr)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Yt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return bn.makeRotationFromQuaternion(t),this.applyMatrix4(bn),this}rotateX(t){return bn.makeRotationX(t),this.applyMatrix4(bn),this}rotateY(t){return bn.makeRotationY(t),this.applyMatrix4(bn),this}rotateZ(t){return bn.makeRotationZ(t),this.applyMatrix4(bn),this}translate(t,e,n){return bn.makeTranslation(t,e,n),this.applyMatrix4(bn),this}scale(t,e,n){return bn.makeScale(t,e,n),this.applyMatrix4(bn),this}lookAt(t){return vl.lookAt(t),vl.updateMatrix(),this.applyMatrix4(vl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ds).negate(),this.translate(Ds.x,Ds.y,Ds.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Qt(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Wn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new D(-1/0,-1/0,-1/0),new D(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];pn.setFromBufferAttribute(r),this.morphTargetsRelative?(Ne.addVectors(this.boundingBox.min,pn.min),this.boundingBox.expandByPoint(Ne),Ne.addVectors(this.boundingBox.max,pn.max),this.boundingBox.expandByPoint(Ne)):(this.boundingBox.expandByPoint(pn.min),this.boundingBox.expandByPoint(pn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Dn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new D,1/0);return}if(t){let n=this.boundingSphere.center;if(pn.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];_r.setFromBufferAttribute(a),this.morphTargetsRelative?(Ne.addVectors(pn.min,_r.min),pn.expandByPoint(Ne),Ne.addVectors(pn.max,_r.max),pn.expandByPoint(Ne)):(pn.expandByPoint(_r.min),pn.expandByPoint(_r.max))}pn.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)Ne.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Ne));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],c=this.morphTargetsRelative;for(let l=0,h=a.count;l<h;l++)Ne.fromBufferAttribute(a,l),c&&(Ds.fromBufferAttribute(t,l),Ne.add(Ds)),s=Math.max(s,n.distanceToSquared(Ne))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new ge(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],c=[];for(let P=0;P<n.count;P++)a[P]=new D,c[P]=new D;let l=new D,h=new D,u=new D,f=new ft,d=new ft,g=new ft,x=new D,m=new D;function p(P,S,M){l.fromBufferAttribute(n,P),h.fromBufferAttribute(n,S),u.fromBufferAttribute(n,M),f.fromBufferAttribute(r,P),d.fromBufferAttribute(r,S),g.fromBufferAttribute(r,M),h.sub(l),u.sub(l),d.sub(f),g.sub(f);let T=1/(d.x*g.y-g.x*d.y);isFinite(T)&&(x.copy(h).multiplyScalar(g.y).addScaledVector(u,-d.y).multiplyScalar(T),m.copy(u).multiplyScalar(d.x).addScaledVector(h,-g.x).multiplyScalar(T),a[P].add(x),a[S].add(x),a[M].add(x),c[P].add(m),c[S].add(m),c[M].add(m))}let _=this.groups;_.length===0&&(_=[{start:0,count:t.count}]);for(let P=0,S=_.length;P<S;++P){let M=_[P],T=M.start,R=M.count;for(let z=T,F=T+R;z<F;z+=3)p(t.getX(z+0),t.getX(z+1),t.getX(z+2))}let y=new D,v=new D,E=new D,A=new D;function I(P){E.fromBufferAttribute(s,P),A.copy(E);let S=a[P];y.copy(S),y.sub(E.multiplyScalar(E.dot(S))).normalize(),v.crossVectors(A,S);let T=v.dot(c[P])<0?-1:1;o.setXYZW(P,y.x,y.y,y.z,T)}for(let P=0,S=_.length;P<S;++P){let M=_[P],T=M.start,R=M.count;for(let z=T,F=T+R;z<F;z+=3)I(t.getX(z+0)),I(t.getX(z+1)),I(t.getX(z+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new ge(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);let s=new D,r=new D,o=new D,a=new D,c=new D,l=new D,h=new D,u=new D;if(t)for(let f=0,d=t.count;f<d;f+=3){let g=t.getX(f+0),x=t.getX(f+1),m=t.getX(f+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,x),o.fromBufferAttribute(e,m),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),a.fromBufferAttribute(n,g),c.fromBufferAttribute(n,x),l.fromBufferAttribute(n,m),a.add(h),c.add(h),l.add(h),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(x,c.x,c.y,c.z),n.setXYZ(m,l.x,l.y,l.z)}else for(let f=0,d=e.count;f<d;f+=3)s.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),o.fromBufferAttribute(e,f+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Ne.fromBufferAttribute(t,e),Ne.normalize(),t.setXYZ(e,Ne.x,Ne.y,Ne.z)}toNonIndexed(){function t(a,c){let l=a.array,h=a.itemSize,u=a.normalized,f=new l.constructor(c.length*h),d=0,g=0;for(let x=0,m=c.length;x<m;x++){a.isInterleavedBufferAttribute?d=c[x]*a.data.stride+a.offset:d=c[x]*h;for(let p=0;p<h;p++)f[g++]=l[d++]}return new ge(f,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let a in s){let c=s[a],l=t(c,n);e.setAttribute(a,l)}let r=this.morphAttributes;for(let a in r){let c=[],l=r[a];for(let h=0,u=l.length;h<u;h++){let f=l[h],d=t(f,n);c.push(d)}e.morphAttributes[a]=c}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let c in n){let l=n[c];t.data.attributes[c]=l.toJSON(t.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let u=0,f=l.length;u<f;u++){let d=l[u];h.push(d.toJSON(t.data))}h.length>0&&(s[c]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let l in s){let h=s[l];this.setAttribute(l,h.clone(e))}let r=t.morphAttributes;for(let l in r){let h=[],u=r[l];for(let f=0,d=u.length;f<d;f++)h.push(u[f].clone(e));this.morphAttributes[l]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let l=0,h=o.length;l<h;l++){let u=o[l];this.addGroup(u.start,u.count,u.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},xu=new ie,Wi=new Ws,No=new Dn,_u=new D,Bo=new D,Oo=new D,zo=new D,yl=new D,ko=new D,vu=new D,Go=new D,Zt=class extends Re{constructor(t=new ye,e=new ze){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){ko.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let h=a[c],u=r[c];h!==0&&(yl.fromBufferAttribute(u,t),o?ko.addScaledVector(yl,h):ko.addScaledVector(yl.sub(e),h))}e.add(ko)}return e}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),No.copy(n.boundingSphere),No.applyMatrix4(r),Wi.copy(t.ray).recast(t.near),!(No.containsPoint(Wi.origin)===!1&&(Wi.intersectSphere(No,_u)===null||Wi.origin.distanceToSquared(_u)>(t.far-t.near)**2))&&(xu.copy(r).invert(),Wi.copy(t.ray).applyMatrix4(xu),!(n.boundingBox!==null&&Wi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Wi)))}_computeIntersections(t,e,n){let s,r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,x=f.length;g<x;g++){let m=f[g],p=o[m.materialIndex],_=Math.max(m.start,d.start),y=Math.min(a.count,Math.min(m.start+m.count,d.start+d.count));for(let v=_,E=y;v<E;v+=3){let A=a.getX(v),I=a.getX(v+1),P=a.getX(v+2);s=Vo(this,p,t,n,l,h,u,A,I,P),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let g=Math.max(0,d.start),x=Math.min(a.count,d.start+d.count);for(let m=g,p=x;m<p;m+=3){let _=a.getX(m),y=a.getX(m+1),v=a.getX(m+2);s=Vo(this,o,t,n,l,h,u,_,y,v),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let g=0,x=f.length;g<x;g++){let m=f[g],p=o[m.materialIndex],_=Math.max(m.start,d.start),y=Math.min(c.count,Math.min(m.start+m.count,d.start+d.count));for(let v=_,E=y;v<E;v+=3){let A=v,I=v+1,P=v+2;s=Vo(this,p,t,n,l,h,u,A,I,P),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let g=Math.max(0,d.start),x=Math.min(c.count,d.start+d.count);for(let m=g,p=x;m<p;m+=3){let _=m,y=m+1,v=m+2;s=Vo(this,o,t,n,l,h,u,_,y,v),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}};function fm(i,t,e,n,s,r,o,a){let c;if(t.side===ke?c=n.intersectTriangle(o,r,s,!0,a):c=n.intersectTriangle(s,r,o,t.side===ri,a),c===null)return null;Go.copy(a),Go.applyMatrix4(i.matrixWorld);let l=e.ray.origin.distanceTo(Go);return l<e.near||l>e.far?null:{distance:l,point:Go.clone(),object:i}}function Vo(i,t,e,n,s,r,o,a,c,l){i.getVertexPosition(a,Bo),i.getVertexPosition(c,Oo),i.getVertexPosition(l,zo);let h=fm(i,t,e,n,Bo,Oo,zo,vu);if(h){let u=new D;Ti.getBarycoord(vu,Bo,Oo,zo,u),s&&(h.uv=Ti.getInterpolatedAttribute(s,a,c,l,u,new ft)),r&&(h.uv1=Ti.getInterpolatedAttribute(r,a,c,l,u,new ft)),o&&(h.normal=Ti.getInterpolatedAttribute(o,a,c,l,u,new D),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let f={a,b:c,c:l,normal:new D,materialIndex:0};Ti.getNormal(Bo,Oo,zo,f.normal),h.face=f,h.barycoord=u}return h}var qe=class i extends ye{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let c=[],l=[],h=[],u=[],f=0,d=0;g("z","y","x",-1,-1,n,e,t,o,r,0),g("z","y","x",1,-1,n,e,-t,o,r,1),g("x","z","y",1,1,t,n,e,s,o,2),g("x","z","y",1,-1,t,n,-e,s,o,3),g("x","y","z",1,-1,t,e,n,s,r,4),g("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new Qt(l,3)),this.setAttribute("normal",new Qt(h,3)),this.setAttribute("uv",new Qt(u,2));function g(x,m,p,_,y,v,E,A,I,P,S){let M=v/I,T=E/P,R=v/2,z=E/2,F=A/2,G=I+1,W=P+1,q=0,X=0,nt=new D;for(let at=0;at<W;at++){let dt=at*T-z;for(let At=0;At<G;At++){let Dt=At*M-R;nt[x]=Dt*_,nt[m]=dt*y,nt[p]=F,l.push(nt.x,nt.y,nt.z),nt[x]=0,nt[m]=0,nt[p]=A>0?1:-1,h.push(nt.x,nt.y,nt.z),u.push(At/I),u.push(1-at/P),q+=1}}for(let at=0;at<P;at++)for(let dt=0;dt<I;dt++){let At=f+dt+G*at,Dt=f+dt+G*(at+1),qt=f+(dt+1)+G*(at+1),Gt=f+(dt+1)+G*at;c.push(At,Dt,Gt),c.push(Dt,qt,Gt),X+=6}a.addGroup(d,X,S),d+=X,f+=q}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function fs(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function Ze(i){let t={};for(let e=0;e<i.length;e++){let n=fs(i[e]);for(let s in n)t[s]=n[s]}return t}function dm(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function ah(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ee.workingColorSpace}var Af={clone:fs,merge:Ze},pm=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,mm=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,be=class extends ai{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=pm,this.fragmentShader=mm,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=fs(t.uniforms),this.uniformsGroups=dm(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}},Fr=class extends Re{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ie,this.projectionMatrix=new ie,this.projectionMatrixInverse=new ie,this.coordinateSystem=Pn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Si=new D,yu=new ft,bu=new ft,Ee=class extends Fr{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=$i*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Tr*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return $i*2*Math.atan(Math.tan(Tr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Si.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Si.x,Si.y).multiplyScalar(-t/Si.z),Si.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Si.x,Si.y).multiplyScalar(-t/Si.z)}getViewSize(t,e){return this.getViewBounds(t,yu,bu),e.subVectors(bu,yu)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Tr*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*s/c,e-=o.offsetY*n/l,s*=o.width/c,n*=o.height/l}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},Ls=-90,Us=1,ra=class extends Re{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Ee(Ls,Us,t,e);s.layers=this.layers,this.add(s);let r=new Ee(Ls,Us,t,e);r.layers=this.layers,this.add(r);let o=new Ee(Ls,Us,t,e);o.layers=this.layers,this.add(o);let a=new Ee(Ls,Us,t,e);a.layers=this.layers,this.add(a);let c=new Ee(Ls,Us,t,e);c.layers=this.layers,this.add(c);let l=new Ee(Ls,Us,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,c]=e;for(let l of e)this.remove(l);if(t===Pn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===Ir)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,c,l,h]=this.children,u=t.getRenderTarget(),f=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,o),t.setRenderTarget(n,2,s),t.render(e,a),t.setRenderTarget(n,3,s),t.render(e,c),t.setRenderTarget(n,4,s),t.render(e,l),n.texture.generateMipmaps=x,t.setRenderTarget(n,5,s),t.render(e,h),t.setRenderTarget(u,f,d),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},Ki=class extends Xe{constructor(t=[],e=ls,n,s,r,o,a,c,l,h){super(t,e,n,s,r,o,a,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},oa=class extends Mn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Ki(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},s=new qe(5,5,5),r=new be({name:"CubemapFromEquirect",uniforms:fs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:ke,blending:ci});r.uniforms.tEquirect.value=e;let o=new Zt(s,r),a=e.minFilter;return e.minFilter===qn&&(e.minFilter=We),new ra(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}},fe=class extends Re{constructor(){super(),this.isGroup=!0,this.type="Group"}},gm={type:"move"},qs=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new fe,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new fe,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new D,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new D),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new fe,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new D,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new D),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){o=!0;for(let x of t.hand.values()){let m=e.getJointPose(x,n),p=this._getHandJoint(l,x);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],f=h.position.distanceTo(u.position),d=.02,g=.005;l.inputState.pinching&&f>d+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&f<=d-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(gm)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new fe;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}};var ji=class extends Re{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Qe,this.environmentIntensity=1,this.environmentRotation=new Qe,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}};var Ai=class extends Xe{constructor(t=null,e=1,n=1,s,r,o,a,c,l=rn,h=rn,u,f){super(null,o,a,c,l,h,s,r,u,f),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Ci=class extends ge{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Fs=new ie,Mu=new ie,Ho=[],Su=new Wn,xm=new ie,vr=new Zt,yr=new Dn,Nr=class extends Zt{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Ci(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,xm)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Wn),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Fs),Su.copy(t.boundingBox).applyMatrix4(Fs),this.boundingBox.union(Su)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Dn),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Fs),yr.copy(t.boundingSphere).applyMatrix4(Fs),this.boundingSphere.union(yr)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(vr.geometry=this.geometry,vr.material=this.material,vr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),yr.copy(this.boundingSphere),yr.applyMatrix4(n),t.ray.intersectsSphere(yr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Fs),Mu.multiplyMatrices(n,Fs),vr.matrixWorld=Mu,vr.raycast(t,Ho);for(let o=0,a=Ho.length;o<a;o++){let c=Ho[o];c.instanceId=r,c.object=this,e.push(c)}Ho.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new Ci(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Ai(new Float32Array(s*this.count),s,this.count,Di,Fn));let r=this.morphTexture.source.data.data,o=0;for(let l=0;l<n.length;l++)o+=n[l];let a=this.geometry.morphTargetsRelative?1:1-o,c=s*t;r[c]=a,r.set(n,c+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},bl=new D,_m=new D,vm=new Yt,Gn=class{constructor(t=new D(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=bl.subVectors(n,e).cross(_m.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let n=t.delta(bl),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||vm.getNormalMatrix(t),s=this.coplanarPoint(bl).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},Xi=new Dn,ym=new ft(.5,.5),Wo=new D,Ys=class{constructor(t=new Gn,e=new Gn,n=new Gn,s=new Gn,r=new Gn,o=new Gn){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Pn,n=!1){let s=this.planes,r=t.elements,o=r[0],a=r[1],c=r[2],l=r[3],h=r[4],u=r[5],f=r[6],d=r[7],g=r[8],x=r[9],m=r[10],p=r[11],_=r[12],y=r[13],v=r[14],E=r[15];if(s[0].setComponents(l-o,d-h,p-g,E-_).normalize(),s[1].setComponents(l+o,d+h,p+g,E+_).normalize(),s[2].setComponents(l+a,d+u,p+x,E+y).normalize(),s[3].setComponents(l-a,d-u,p-x,E-y).normalize(),n)s[4].setComponents(c,f,m,v).normalize(),s[5].setComponents(l-c,d-f,p-m,E-v).normalize();else if(s[4].setComponents(l-c,d-f,p-m,E-v).normalize(),e===Pn)s[5].setComponents(l+c,d+f,p+m,E+v).normalize();else if(e===Ir)s[5].setComponents(c,f,m,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Xi.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Xi.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Xi)}intersectsSprite(t){Xi.center.set(0,0,0);let e=ym.distanceTo(t.center);return Xi.radius=.7071067811865476+e,Xi.applyMatrix4(t.matrixWorld),this.intersectsSphere(Xi)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(Wo.x=s.normal.x>0?t.max.x:t.min.x,Wo.y=s.normal.y>0?t.max.y:t.min.y,Wo.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Wo)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var aa=class extends ai{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new zt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},ca=new D,la=new D,Tu=new ie,br=new Ws,Xo=new Dn,Ml=new D,wu=new D,ha=class extends Re{constructor(t=new ye,e=new aa){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[0];for(let s=1,r=e.count;s<r;s++)ca.fromBufferAttribute(e,s-1),la.fromBufferAttribute(e,s),n[s]=n[s-1],n[s]+=ca.distanceTo(la);t.setAttribute("lineDistance",new Qt(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Xo.copy(n.boundingSphere),Xo.applyMatrix4(s),Xo.radius+=r,t.ray.intersectsSphere(Xo)===!1)return;Tu.copy(s).invert(),br.copy(t.ray).applyMatrix4(Tu);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=this.isLineSegments?2:1,h=n.index,f=n.attributes.position;if(h!==null){let d=Math.max(0,o.start),g=Math.min(h.count,o.start+o.count);for(let x=d,m=g-1;x<m;x+=l){let p=h.getX(x),_=h.getX(x+1),y=qo(this,t,br,c,p,_,x);y&&e.push(y)}if(this.isLineLoop){let x=h.getX(g-1),m=h.getX(d),p=qo(this,t,br,c,x,m,g-1);p&&e.push(p)}}else{let d=Math.max(0,o.start),g=Math.min(f.count,o.start+o.count);for(let x=d,m=g-1;x<m;x+=l){let p=qo(this,t,br,c,x,x+1,x);p&&e.push(p)}if(this.isLineLoop){let x=qo(this,t,br,c,g-1,d,g-1);x&&e.push(x)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function qo(i,t,e,n,s,r,o){let a=i.geometry.attributes.position;if(ca.fromBufferAttribute(a,s),la.fromBufferAttribute(a,r),e.distanceSqToSegment(ca,la,Ml,wu)>n)return;Ml.applyMatrix4(i.matrixWorld);let l=t.ray.origin.distanceTo(Ml);if(!(l<t.near||l>t.far))return{distance:l,point:wu.clone().applyMatrix4(i.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:i}}var Eu=new D,Au=new D,Br=class extends ha{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[];for(let s=0,r=e.count;s<r;s+=2)Eu.fromBufferAttribute(e,s),Au.fromBufferAttribute(e,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+Eu.distanceTo(Au);t.setAttribute("lineDistance",new Qt(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var Qi=class extends Xe{constructor(t,e,n,s,r,o,a,c,l){super(t,e,n,s,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},ts=class extends Xe{constructor(t,e,n=Yn,s,r,o,a=rn,c=rn,l,h=ks,u=1){if(h!==ks&&h!==er)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:t,height:e,depth:u};super(f,s,r,o,a,c,h,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Hs(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},Or=class extends Xe{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}};var zr=class i extends ye{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);let r=[],o=[],a=[],c=[],l=new D,h=new ft;o.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let u=0,f=3;u<=e;u++,f+=3){let d=n+u/e*s;l.x=t*Math.cos(d),l.y=t*Math.sin(d),o.push(l.x,l.y,l.z),a.push(0,0,1),h.x=(o[f]/t+1)/2,h.y=(o[f+1]/t+1)/2,c.push(h.x,h.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new Qt(o,3)),this.setAttribute("normal",new Qt(a,3)),this.setAttribute("uv",new Qt(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}},on=class i extends ye{constructor(t=1,e=1,n=1,s=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],f=[],d=[],g=0,x=[],m=n/2,p=0;_(),o===!1&&(t>0&&y(!0),e>0&&y(!1)),this.setIndex(h),this.setAttribute("position",new Qt(u,3)),this.setAttribute("normal",new Qt(f,3)),this.setAttribute("uv",new Qt(d,2));function _(){let v=new D,E=new D,A=0,I=(e-t)/n;for(let P=0;P<=r;P++){let S=[],M=P/r,T=M*(e-t)+t;for(let R=0;R<=s;R++){let z=R/s,F=z*c+a,G=Math.sin(F),W=Math.cos(F);E.x=T*G,E.y=-M*n+m,E.z=T*W,u.push(E.x,E.y,E.z),v.set(G,I,W).normalize(),f.push(v.x,v.y,v.z),d.push(z,1-M),S.push(g++)}x.push(S)}for(let P=0;P<s;P++)for(let S=0;S<r;S++){let M=x[S][P],T=x[S+1][P],R=x[S+1][P+1],z=x[S][P+1];(t>0||S!==0)&&(h.push(M,T,z),A+=3),(e>0||S!==r-1)&&(h.push(T,R,z),A+=3)}l.addGroup(p,A,0),p+=A}function y(v){let E=g,A=new ft,I=new D,P=0,S=v===!0?t:e,M=v===!0?1:-1;for(let R=1;R<=s;R++)u.push(0,m*M,0),f.push(0,M,0),d.push(.5,.5),g++;let T=g;for(let R=0;R<=s;R++){let F=R/s*c+a,G=Math.cos(F),W=Math.sin(F);I.x=S*W,I.y=m*M,I.z=S*G,u.push(I.x,I.y,I.z),f.push(0,M,0),A.x=G*.5+.5,A.y=W*.5*M+.5,d.push(A.x,A.y),g++}for(let R=0;R<s;R++){let z=E+R,F=T+R;v===!0?h.push(F,F+1,z):h.push(F+1,F,z),P+=3}l.addGroup(p,P,v===!0?1:2),p+=P}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},es=class i extends on{constructor(t=1,e=1,n=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,t,e,n,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(t){return new i(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},kr=class i extends ye{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};let r=[],o=[];a(s),l(n),h(),this.setAttribute("position",new Qt(r,3)),this.setAttribute("normal",new Qt(r.slice(),3)),this.setAttribute("uv",new Qt(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(_){let y=new D,v=new D,E=new D;for(let A=0;A<e.length;A+=3)d(e[A+0],y),d(e[A+1],v),d(e[A+2],E),c(y,v,E,_)}function c(_,y,v,E){let A=E+1,I=[];for(let P=0;P<=A;P++){I[P]=[];let S=_.clone().lerp(v,P/A),M=y.clone().lerp(v,P/A),T=A-P;for(let R=0;R<=T;R++)R===0&&P===A?I[P][R]=S:I[P][R]=S.clone().lerp(M,R/T)}for(let P=0;P<A;P++)for(let S=0;S<2*(A-P)-1;S++){let M=Math.floor(S/2);S%2===0?(f(I[P][M+1]),f(I[P+1][M]),f(I[P][M])):(f(I[P][M+1]),f(I[P+1][M+1]),f(I[P+1][M]))}}function l(_){let y=new D;for(let v=0;v<r.length;v+=3)y.x=r[v+0],y.y=r[v+1],y.z=r[v+2],y.normalize().multiplyScalar(_),r[v+0]=y.x,r[v+1]=y.y,r[v+2]=y.z}function h(){let _=new D;for(let y=0;y<r.length;y+=3){_.x=r[y+0],_.y=r[y+1],_.z=r[y+2];let v=m(_)/2/Math.PI+.5,E=p(_)/Math.PI+.5;o.push(v,1-E)}g(),u()}function u(){for(let _=0;_<o.length;_+=6){let y=o[_+0],v=o[_+2],E=o[_+4],A=Math.max(y,v,E),I=Math.min(y,v,E);A>.9&&I<.1&&(y<.2&&(o[_+0]+=1),v<.2&&(o[_+2]+=1),E<.2&&(o[_+4]+=1))}}function f(_){r.push(_.x,_.y,_.z)}function d(_,y){let v=_*3;y.x=t[v+0],y.y=t[v+1],y.z=t[v+2]}function g(){let _=new D,y=new D,v=new D,E=new D,A=new ft,I=new ft,P=new ft;for(let S=0,M=0;S<r.length;S+=9,M+=6){_.set(r[S+0],r[S+1],r[S+2]),y.set(r[S+3],r[S+4],r[S+5]),v.set(r[S+6],r[S+7],r[S+8]),A.set(o[M+0],o[M+1]),I.set(o[M+2],o[M+3]),P.set(o[M+4],o[M+5]),E.copy(_).add(y).add(v).divideScalar(3);let T=m(E);x(A,M+0,_,T),x(I,M+2,y,T),x(P,M+4,v,T)}}function x(_,y,v,E){E<0&&_.x===1&&(o[y]=_.x-1),v.x===0&&v.z===0&&(o[y]=E/2/Math.PI+.5)}function m(_){return Math.atan2(_.z,-_.x)}function p(_){return Math.atan2(-_.y,Math.sqrt(_.x*_.x+_.z*_.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.vertices,t.indices,t.radius,t.details)}};var mn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),s=0,r=n.length,o;e?o=e:o=t*n[r-1];let a=0,c=r-1,l;for(;a<=c;)if(s=Math.floor(a+(c-a)/2),l=n[s]-o,l<0)a=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,n[s]===o)return s/(r-1);let h=n[s],f=n[s+1]-h,d=(o-h)/f;return(s+d)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),c=e||(o.isVector2?new ft:new D);return c.copy(a).sub(o).normalize(),c}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new D,s=[],r=[],o=[],a=new D,c=new ie;for(let d=0;d<=t;d++){let g=d/t;s[d]=this.getTangentAt(g,new D)}r[0]=new D,o[0]=new D;let l=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),f=Math.abs(s[0].z);h<=l&&(l=h,n.set(1,0,0)),u<=l&&(l=u,n.set(0,1,0)),f<=l&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let d=1;d<=t;d++){if(r[d]=r[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(s[d-1],s[d]),a.length()>Number.EPSILON){a.normalize();let g=Math.acos(Kt(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(c.makeRotationAxis(a,g))}o[d].crossVectors(s[d],r[d])}if(e===!0){let d=Math.acos(Kt(r[0].dot(r[t]),-1,1));d/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(d=-d);for(let g=1;g<=t;g++)r[g].applyMatrix4(c.makeRotationAxis(s[g],d*g)),o[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},Zs=class extends mn{constructor(t=0,e=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(t,e=new ft){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+t*r,c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),f=c-this.aX,d=l-this.aY;c=f*h-d*u+this.aX,l=f*u+d*h+this.aY}return n.set(c,l)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},ua=class extends Zs{constructor(t,e,n,s,r,o){super(t,e,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function ch(){let i=0,t=0,e=0,n=0;function s(r,o,a,c){i=r,t=a,e=-3*r+3*o-2*a-c,n=2*r-2*o+a+c}return{initCatmullRom:function(r,o,a,c,l){s(o,a,l*(a-r),l*(c-o))},initNonuniformCatmullRom:function(r,o,a,c,l,h,u){let f=(o-r)/l-(a-r)/(l+h)+(a-o)/h,d=(a-o)/h-(c-o)/(h+u)+(c-a)/u;f*=h,d*=h,s(o,a,f,d)},calc:function(r){let o=r*r,a=o*r;return i+t*r+e*o+n*a}}}var Yo=new D,Sl=new ch,Tl=new ch,wl=new ch,fa=class extends mn{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new D){let n=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:c===0&&a===r-1&&(a=r-2,c=1);let l,h;this.closed||a>0?l=s[(a-1)%r]:(Yo.subVectors(s[0],s[1]).add(s[0]),l=Yo);let u=s[a%r],f=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(Yo.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Yo),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,g=Math.pow(l.distanceToSquared(u),d),x=Math.pow(u.distanceToSquared(f),d),m=Math.pow(f.distanceToSquared(h),d);x<1e-4&&(x=1),g<1e-4&&(g=x),m<1e-4&&(m=x),Sl.initNonuniformCatmullRom(l.x,u.x,f.x,h.x,g,x,m),Tl.initNonuniformCatmullRom(l.y,u.y,f.y,h.y,g,x,m),wl.initNonuniformCatmullRom(l.z,u.z,f.z,h.z,g,x,m)}else this.curveType==="catmullrom"&&(Sl.initCatmullRom(l.x,u.x,f.x,h.x,this.tension),Tl.initCatmullRom(l.y,u.y,f.y,h.y,this.tension),wl.initCatmullRom(l.z,u.z,f.z,h.z,this.tension));return n.set(Sl.calc(c),Tl.calc(c),wl.calc(c)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new D().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function Cu(i,t,e,n,s){let r=(n-t)*.5,o=(s-e)*.5,a=i*i,c=i*a;return(2*e-2*n+r+o)*c+(-3*e+3*n-2*r-o)*a+r*i+e}function bm(i,t){let e=1-i;return e*e*t}function Mm(i,t){return 2*(1-i)*i*t}function Sm(i,t){return i*i*t}function Er(i,t,e,n){return bm(i,t)+Mm(i,e)+Sm(i,n)}function Tm(i,t){let e=1-i;return e*e*e*t}function wm(i,t){let e=1-i;return 3*e*e*i*t}function Em(i,t){return 3*(1-i)*i*i*t}function Am(i,t){return i*i*i*t}function Ar(i,t,e,n,s){return Tm(i,t)+wm(i,e)+Em(i,n)+Am(i,s)}var Gr=class extends mn{constructor(t=new ft,e=new ft,n=new ft,s=new ft){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new ft){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Ar(t,s.x,r.x,o.x,a.x),Ar(t,s.y,r.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},da=class extends mn{constructor(t=new D,e=new D,n=new D,s=new D){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new D){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Ar(t,s.x,r.x,o.x,a.x),Ar(t,s.y,r.y,o.y,a.y),Ar(t,s.z,r.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Vr=class extends mn{constructor(t=new ft,e=new ft){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new ft){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new ft){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},pa=class extends mn{constructor(t=new D,e=new D){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new D){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new D){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Hr=class extends mn{constructor(t=new ft,e=new ft,n=new ft){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new ft){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(Er(t,s.x,r.x,o.x),Er(t,s.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ma=class extends mn{constructor(t=new D,e=new D,n=new D){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new D){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(Er(t,s.x,r.x,o.x),Er(t,s.y,r.y,o.y),Er(t,s.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Wr=class extends mn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new ft){let n=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,c=s[o===0?o:o-1],l=s[o],h=s[o>s.length-2?s.length-1:o+1],u=s[o>s.length-3?s.length-1:o+2];return n.set(Cu(a,c.x,l.x,h.x,u.x),Cu(a,c.y,l.y,h.y,u.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new ft().fromArray(s))}return this}},Ll=Object.freeze({__proto__:null,ArcCurve:ua,CatmullRomCurve3:fa,CubicBezierCurve:Gr,CubicBezierCurve3:da,EllipseCurve:Zs,LineCurve:Vr,LineCurve3:pa,QuadraticBezierCurve:Hr,QuadraticBezierCurve3:ma,SplineCurve:Wr}),ga=class extends mn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Ll[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let o=s[r]-n,a=this.curves[r],c=a.getLength(),l=c===0?0:1-o/c;return a.getPointAt(l,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,c=o.getPoints(a);for(let l=0;l<c.length;l++){let h=c[l];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new Ll[s.type]().fromJSON(s))}return this}},ns=class extends ga{constructor(t){super(),this.type="Path",this.currentPoint=new ft,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new Vr(this.currentPoint.clone(),new ft(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new Hr(this.currentPoint.clone(),new ft(t,e),new ft(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,o){let a=new Gr(this.currentPoint.clone(),new ft(t,e),new ft(n,s),new ft(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new Wr(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,o){let a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(t+a,e+c,n,s,r,o),this}absarc(t,e,n,s,r,o){return this.absellipse(t,e,n,n,s,r,o),this}ellipse(t,e,n,s,r,o,a,c){let l=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+l,e+h,n,s,r,o,a,c),this}absellipse(t,e,n,s,r,o,a,c){let l=new Zs(t,e,n,s,r,o,a,c);if(this.curves.length>0){let u=l.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(l);let h=l.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},Ri=class extends ns{constructor(t){super(t),this.uuid=us(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(new ns().fromJSON(s))}return this}};function Cm(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=Cf(i,0,s,e,!0),o=[];if(!r||r.next===r.prev)return o;let a,c,l;if(n&&(r=Lm(i,t,r,e)),i.length>80*e){a=1/0,c=1/0;let h=-1/0,u=-1/0;for(let f=e;f<s;f+=e){let d=i[f],g=i[f+1];d<a&&(a=d),g<c&&(c=g),d>h&&(h=d),g>u&&(u=g)}l=Math.max(h-a,u-c),l=l!==0?32767/l:0}return Xr(r,o,e,a,c,l,0),o}function Cf(i,t,e,n,s){let r;if(s===Wm(i,t,e,n)>0)for(let o=t;o<e;o+=n)r=Ru(o/n|0,i[o],i[o+1],r);else for(let o=e-n;o>=t;o-=n)r=Ru(o/n|0,i[o],i[o+1],r);return r&&Js(r,r.next)&&(Yr(r),r=r.next),r}function is(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(Js(e,e.next)||ve(e.prev,e,e.next)===0)){if(Yr(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function Xr(i,t,e,n,s,r,o){if(!i)return;!o&&r&&Om(i,n,s,r);let a=i;for(;i.prev!==i.next;){let c=i.prev,l=i.next;if(r?Im(i,n,s,r):Rm(i)){t.push(c.i,i.i,l.i),Yr(i),i=l.next,a=l.next;continue}if(i=l,i===a){o?o===1?(i=Pm(is(i),t),Xr(i,t,e,n,s,r,2)):o===2&&Dm(i,t,e,n,s,r):Xr(is(i),t,e,n,s,r,1);break}}}function Rm(i){let t=i.prev,e=i,n=i.next;if(ve(t,e,n)>=0)return!1;let s=t.x,r=e.x,o=n.x,a=t.y,c=e.y,l=n.y,h=Math.min(s,r,o),u=Math.min(a,c,l),f=Math.max(s,r,o),d=Math.max(a,c,l),g=n.next;for(;g!==t;){if(g.x>=h&&g.x<=f&&g.y>=u&&g.y<=d&&Sr(s,a,r,c,o,l,g.x,g.y)&&ve(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function Im(i,t,e,n){let s=i.prev,r=i,o=i.next;if(ve(s,r,o)>=0)return!1;let a=s.x,c=r.x,l=o.x,h=s.y,u=r.y,f=o.y,d=Math.min(a,c,l),g=Math.min(h,u,f),x=Math.max(a,c,l),m=Math.max(h,u,f),p=Ul(d,g,t,e,n),_=Ul(x,m,t,e,n),y=i.prevZ,v=i.nextZ;for(;y&&y.z>=p&&v&&v.z<=_;){if(y.x>=d&&y.x<=x&&y.y>=g&&y.y<=m&&y!==s&&y!==o&&Sr(a,h,c,u,l,f,y.x,y.y)&&ve(y.prev,y,y.next)>=0||(y=y.prevZ,v.x>=d&&v.x<=x&&v.y>=g&&v.y<=m&&v!==s&&v!==o&&Sr(a,h,c,u,l,f,v.x,v.y)&&ve(v.prev,v,v.next)>=0))return!1;v=v.nextZ}for(;y&&y.z>=p;){if(y.x>=d&&y.x<=x&&y.y>=g&&y.y<=m&&y!==s&&y!==o&&Sr(a,h,c,u,l,f,y.x,y.y)&&ve(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;v&&v.z<=_;){if(v.x>=d&&v.x<=x&&v.y>=g&&v.y<=m&&v!==s&&v!==o&&Sr(a,h,c,u,l,f,v.x,v.y)&&ve(v.prev,v,v.next)>=0)return!1;v=v.nextZ}return!0}function Pm(i,t){let e=i;do{let n=e.prev,s=e.next.next;!Js(n,s)&&If(n,e,e.next,s)&&qr(n,s)&&qr(s,n)&&(t.push(n.i,e.i,s.i),Yr(e),Yr(e.next),e=i=s),e=e.next}while(e!==i);return is(e)}function Dm(i,t,e,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&Gm(o,a)){let c=Pf(o,a);o=is(o,o.next),c=is(c,c.next),Xr(o,t,e,n,s,r,0),Xr(c,t,e,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function Lm(i,t,e,n){let s=[];for(let r=0,o=t.length;r<o;r++){let a=t[r]*n,c=r<o-1?t[r+1]*n:i.length,l=Cf(i,a,c,n,!1);l===l.next&&(l.steiner=!0),s.push(km(l))}s.sort(Um);for(let r=0;r<s.length;r++)e=Fm(s[r],e);return e}function Um(i,t){let e=i.x-t.x;if(e===0&&(e=i.y-t.y,e===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=n-s}return e}function Fm(i,t){let e=Nm(i,t);if(!e)return t;let n=Pf(e,i);return is(n,n.next),is(e,e.next)}function Nm(i,t){let e=t,n=i.x,s=i.y,r=-1/0,o;if(Js(i,e))return e;do{if(Js(i,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let u=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(u<=n&&u>r&&(r=u,o=e.x<e.next.x?e:e.next,u===n))return o}e=e.next}while(e!==t);if(!o)return null;let a=o,c=o.x,l=o.y,h=1/0;e=o;do{if(n>=e.x&&e.x>=c&&n!==e.x&&Rf(s<l?n:r,s,c,l,s<l?r:n,s,e.x,e.y)){let u=Math.abs(s-e.y)/(n-e.x);qr(e,i)&&(u<h||u===h&&(e.x>o.x||e.x===o.x&&Bm(o,e)))&&(o=e,h=u)}e=e.next}while(e!==a);return o}function Bm(i,t){return ve(i.prev,i,t.prev)<0&&ve(t.next,i,i.next)<0}function Om(i,t,e,n){let s=i;do s.z===0&&(s.z=Ul(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,zm(s)}function zm(i){let t,e=1;do{let n=i,s;i=null;let r=null;for(t=0;n;){t++;let o=n,a=0;for(let l=0;l<e&&(a++,o=o.nextZ,!!o);l++);let c=e;for(;a>0||c>0&&o;)a!==0&&(c===0||!o||n.z<=o.z)?(s=n,n=n.nextZ,a--):(s=o,o=o.nextZ,c--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=o}r.nextZ=null,e*=2}while(t>1);return i}function Ul(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function km(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function Rf(i,t,e,n,s,r,o,a){return(s-o)*(t-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(n-a)}function Sr(i,t,e,n,s,r,o,a){return!(i===o&&t===a)&&Rf(i,t,e,n,s,r,o,a)}function Gm(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!Vm(i,t)&&(qr(i,t)&&qr(t,i)&&Hm(i,t)&&(ve(i.prev,i,t.prev)||ve(i,t.prev,t))||Js(i,t)&&ve(i.prev,i,i.next)>0&&ve(t.prev,t,t.next)>0)}function ve(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function Js(i,t){return i.x===t.x&&i.y===t.y}function If(i,t,e,n){let s=Jo(ve(i,t,e)),r=Jo(ve(i,t,n)),o=Jo(ve(e,n,i)),a=Jo(ve(e,n,t));return!!(s!==r&&o!==a||s===0&&Zo(i,e,t)||r===0&&Zo(i,n,t)||o===0&&Zo(e,i,n)||a===0&&Zo(e,t,n))}function Zo(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function Jo(i){return i>0?1:i<0?-1:0}function Vm(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&If(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function qr(i,t){return ve(i.prev,i,i.next)<0?ve(i,t,i.next)>=0&&ve(i,i.prev,t)>=0:ve(i,t,i.prev)<0||ve(i,i.next,t)<0}function Hm(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function Pf(i,t){let e=Fl(i.i,i.x,i.y),n=Fl(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function Ru(i,t,e,n){let s=Fl(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Yr(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Fl(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Wm(i,t,e,n){let s=0;for(let r=t,o=e-n;r<e;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}var Nl=class{static triangulate(t,e,n=2){return Cm(t,e,n)}},Vn=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];Iu(t),Pu(n,t);let o=t.length;e.forEach(Iu);for(let c=0;c<e.length;c++)s.push(o),o+=e[c].length,Pu(n,e[c]);let a=Nl.triangulate(n,s);for(let c=0;c<a.length;c+=3)r.push(a.slice(c,c+3));return r}};function Iu(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function Pu(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var Zr=class i extends ye{constructor(t=new Ri([new ft(.5,.5),new ft(-.5,.5),new ft(-.5,-.5),new ft(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,s=[],r=[];for(let a=0,c=t.length;a<c;a++){let l=t[a];o(l)}this.setAttribute("position",new Qt(s,3)),this.setAttribute("uv",new Qt(r,2)),this.computeVertexNormals();function o(a){let c=[],l=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,u=e.depth!==void 0?e.depth:1,f=e.bevelEnabled!==void 0?e.bevelEnabled:!0,d=e.bevelThickness!==void 0?e.bevelThickness:.2,g=e.bevelSize!==void 0?e.bevelSize:d-.1,x=e.bevelOffset!==void 0?e.bevelOffset:0,m=e.bevelSegments!==void 0?e.bevelSegments:3,p=e.extrudePath,_=e.UVGenerator!==void 0?e.UVGenerator:Xm,y,v=!1,E,A,I,P;p&&(y=p.getSpacedPoints(h),v=!0,f=!1,E=p.computeFrenetFrames(h,!1),A=new D,I=new D,P=new D),f||(m=0,d=0,g=0,x=0);let S=a.extractPoints(l),M=S.shape,T=S.holes;if(!Vn.isClockWise(M)){M=M.reverse();for(let st=0,B=T.length;st<B;st++){let L=T[st];Vn.isClockWise(L)&&(T[st]=L.reverse())}}function z(st){let L=10000000000000001e-36,N=st[0];for(let Q=1;Q<=st.length;Q++){let j=Q%st.length,rt=st[j],yt=rt.x-N.x,Rt=rt.y-N.y,C=yt*yt+Rt*Rt,b=Math.max(Math.abs(rt.x),Math.abs(rt.y),Math.abs(N.x),Math.abs(N.y)),k=L*b*b;if(C<=k){st.splice(j,1),Q--;continue}N=rt}}z(M),T.forEach(z);let F=T.length,G=M;for(let st=0;st<F;st++){let B=T[st];M=M.concat(B)}function W(st,B,L){return B||console.error("THREE.ExtrudeGeometry: vec does not exist"),st.clone().addScaledVector(B,L)}let q=M.length;function X(st,B,L){let N,Q,j,rt=st.x-B.x,yt=st.y-B.y,Rt=L.x-st.x,C=L.y-st.y,b=rt*rt+yt*yt,k=rt*C-yt*Rt;if(Math.abs(k)>Number.EPSILON){let Y=Math.sqrt(b),et=Math.sqrt(Rt*Rt+C*C),$=B.x-yt/Y,Pt=B.y+rt/Y,ut=L.x-C/et,Ct=L.y+Rt/et,bt=((ut-$)*C-(Ct-Pt)*Rt)/(rt*C-yt*Rt);N=$+rt*bt-st.x,Q=Pt+yt*bt-st.y;let ot=N*N+Q*Q;if(ot<=2)return new ft(N,Q);j=Math.sqrt(ot/2)}else{let Y=!1;rt>Number.EPSILON?Rt>Number.EPSILON&&(Y=!0):rt<-Number.EPSILON?Rt<-Number.EPSILON&&(Y=!0):Math.sign(yt)===Math.sign(C)&&(Y=!0),Y?(N=-yt,Q=rt,j=Math.sqrt(b)):(N=rt,Q=yt,j=Math.sqrt(b/2))}return new ft(N/j,Q/j)}let nt=[];for(let st=0,B=G.length,L=B-1,N=st+1;st<B;st++,L++,N++)L===B&&(L=0),N===B&&(N=0),nt[st]=X(G[st],G[L],G[N]);let at=[],dt,At=nt.concat();for(let st=0,B=F;st<B;st++){let L=T[st];dt=[];for(let N=0,Q=L.length,j=Q-1,rt=N+1;N<Q;N++,j++,rt++)j===Q&&(j=0),rt===Q&&(rt=0),dt[N]=X(L[N],L[j],L[rt]);at.push(dt),At=At.concat(dt)}let Dt;if(m===0)Dt=Vn.triangulateShape(G,T);else{let st=[],B=[];for(let L=0;L<m;L++){let N=L/m,Q=d*Math.cos(N*Math.PI/2),j=g*Math.sin(N*Math.PI/2)+x;for(let rt=0,yt=G.length;rt<yt;rt++){let Rt=W(G[rt],nt[rt],j);Lt(Rt.x,Rt.y,-Q),N===0&&st.push(Rt)}for(let rt=0,yt=F;rt<yt;rt++){let Rt=T[rt];dt=at[rt];let C=[];for(let b=0,k=Rt.length;b<k;b++){let Y=W(Rt[b],dt[b],j);Lt(Y.x,Y.y,-Q),N===0&&C.push(Y)}N===0&&B.push(C)}}Dt=Vn.triangulateShape(st,B)}let qt=Dt.length,Gt=g+x;for(let st=0;st<q;st++){let B=f?W(M[st],At[st],Gt):M[st];v?(I.copy(E.normals[0]).multiplyScalar(B.x),A.copy(E.binormals[0]).multiplyScalar(B.y),P.copy(y[0]).add(I).add(A),Lt(P.x,P.y,P.z)):Lt(B.x,B.y,0)}for(let st=1;st<=h;st++)for(let B=0;B<q;B++){let L=f?W(M[B],At[B],Gt):M[B];v?(I.copy(E.normals[st]).multiplyScalar(L.x),A.copy(E.binormals[st]).multiplyScalar(L.y),P.copy(y[st]).add(I).add(A),Lt(P.x,P.y,P.z)):Lt(L.x,L.y,u/h*st)}for(let st=m-1;st>=0;st--){let B=st/m,L=d*Math.cos(B*Math.PI/2),N=g*Math.sin(B*Math.PI/2)+x;for(let Q=0,j=G.length;Q<j;Q++){let rt=W(G[Q],nt[Q],N);Lt(rt.x,rt.y,u+L)}for(let Q=0,j=T.length;Q<j;Q++){let rt=T[Q];dt=at[Q];for(let yt=0,Rt=rt.length;yt<Rt;yt++){let C=W(rt[yt],dt[yt],N);v?Lt(C.x,C.y+y[h-1].y,y[h-1].x+L):Lt(C.x,C.y,u+L)}}}K(),it();function K(){let st=s.length/3;if(f){let B=0,L=q*B;for(let N=0;N<qt;N++){let Q=Dt[N];Et(Q[2]+L,Q[1]+L,Q[0]+L)}B=h+m*2,L=q*B;for(let N=0;N<qt;N++){let Q=Dt[N];Et(Q[0]+L,Q[1]+L,Q[2]+L)}}else{for(let B=0;B<qt;B++){let L=Dt[B];Et(L[2],L[1],L[0])}for(let B=0;B<qt;B++){let L=Dt[B];Et(L[0]+q*h,L[1]+q*h,L[2]+q*h)}}n.addGroup(st,s.length/3-st,0)}function it(){let st=s.length/3,B=0;vt(G,B),B+=G.length;for(let L=0,N=T.length;L<N;L++){let Q=T[L];vt(Q,B),B+=Q.length}n.addGroup(st,s.length/3-st,1)}function vt(st,B){let L=st.length;for(;--L>=0;){let N=L,Q=L-1;Q<0&&(Q=st.length-1);for(let j=0,rt=h+m*2;j<rt;j++){let yt=q*j,Rt=q*(j+1),C=B+N+yt,b=B+Q+yt,k=B+Q+Rt,Y=B+N+Rt;Jt(C,b,k,Y)}}}function Lt(st,B,L){c.push(st),c.push(B),c.push(L)}function Et(st,B,L){re(st),re(B),re(L);let N=s.length/3,Q=_.generateTopUV(n,s,N-3,N-2,N-1);U(Q[0]),U(Q[1]),U(Q[2])}function Jt(st,B,L,N){re(st),re(B),re(N),re(B),re(L),re(N);let Q=s.length/3,j=_.generateSideWallUV(n,s,Q-6,Q-3,Q-2,Q-1);U(j[0]),U(j[1]),U(j[3]),U(j[1]),U(j[2]),U(j[3])}function re(st){s.push(c[st*3+0]),s.push(c[st*3+1]),s.push(c[st*3+2])}function U(st){r.push(st.x),r.push(st.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return qm(e,n,t)}static fromJSON(t,e){let n=[];for(let r=0,o=t.shapes.length;r<o;r++){let a=e[t.shapes[r]];n.push(a)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new Ll[s.type]().fromJSON(s)),new i(n,t.options)}},Xm={generateTopUV:function(i,t,e,n,s){let r=t[e*3],o=t[e*3+1],a=t[n*3],c=t[n*3+1],l=t[s*3],h=t[s*3+1];return[new ft(r,o),new ft(a,c),new ft(l,h)]},generateSideWallUV:function(i,t,e,n,s,r){let o=t[e*3],a=t[e*3+1],c=t[e*3+2],l=t[n*3],h=t[n*3+1],u=t[n*3+2],f=t[s*3],d=t[s*3+1],g=t[s*3+2],x=t[r*3],m=t[r*3+1],p=t[r*3+2];return Math.abs(a-h)<Math.abs(o-l)?[new ft(o,1-c),new ft(l,1-u),new ft(f,1-g),new ft(x,1-p)]:[new ft(a,1-c),new ft(h,1-u),new ft(d,1-g),new ft(m,1-p)]}};function qm(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var Jr=class i extends kr{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}};var ss=class i extends kr{constructor(t=1,e=0){let n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,s,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}},Ie=class i extends ye{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(n),c=Math.floor(s),l=a+1,h=c+1,u=t/a,f=e/c,d=[],g=[],x=[],m=[];for(let p=0;p<h;p++){let _=p*f-o;for(let y=0;y<l;y++){let v=y*u-r;g.push(v,-_,0),x.push(0,0,1),m.push(y/a),m.push(1-p/c)}}for(let p=0;p<c;p++)for(let _=0;_<a;_++){let y=_+l*p,v=_+l*(p+1),E=_+1+l*(p+1),A=_+1+l*p;d.push(y,v,A),d.push(v,E,A)}this.setIndex(d),this.setAttribute("position",new Qt(g,3)),this.setAttribute("normal",new Qt(x,3)),this.setAttribute("uv",new Qt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}};var $r=class i extends ye{constructor(t=new Ri([new ft(0,.5),new ft(-.5,-.5),new ft(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};let n=[],s=[],r=[],o=[],a=0,c=0;if(Array.isArray(t)===!1)l(t);else for(let h=0;h<t.length;h++)l(t[h]),this.addGroup(a,c,h),a+=c,c=0;this.setIndex(n),this.setAttribute("position",new Qt(s,3)),this.setAttribute("normal",new Qt(r,3)),this.setAttribute("uv",new Qt(o,2));function l(h){let u=s.length/3,f=h.extractPoints(e),d=f.shape,g=f.holes;Vn.isClockWise(d)===!1&&(d=d.reverse());for(let m=0,p=g.length;m<p;m++){let _=g[m];Vn.isClockWise(_)===!0&&(g[m]=_.reverse())}let x=Vn.triangulateShape(d,g);for(let m=0,p=g.length;m<p;m++){let _=g[m];d=d.concat(_)}for(let m=0,p=d.length;m<p;m++){let _=d[m];s.push(_.x,_.y,0),r.push(0,0,1),o.push(_.x,_.y)}for(let m=0,p=x.length;m<p;m++){let _=x[m],y=_[0]+u,v=_[1]+u,E=_[2]+u;n.push(y,v,E),c+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes;return Ym(e,t)}static fromJSON(t,e){let n=[];for(let s=0,r=t.shapes.length;s<r;s++){let o=e[t.shapes[s]];n.push(o)}return new i(n,t.curveSegments)}};function Ym(i,t){if(t.shapes=[],Array.isArray(i))for(let e=0,n=i.length;e<n;e++){let s=i[e];t.shapes.push(s.uuid)}else t.shapes.push(i.uuid);return t}var Ln=class i extends ye{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let c=Math.min(o+a,Math.PI),l=0,h=[],u=new D,f=new D,d=[],g=[],x=[],m=[];for(let p=0;p<=n;p++){let _=[],y=p/n,v=0;p===0&&o===0?v=.5/e:p===n&&c===Math.PI&&(v=-.5/e);for(let E=0;E<=e;E++){let A=E/e;u.x=-t*Math.cos(s+A*r)*Math.sin(o+y*a),u.y=t*Math.cos(o+y*a),u.z=t*Math.sin(s+A*r)*Math.sin(o+y*a),g.push(u.x,u.y,u.z),f.copy(u).normalize(),x.push(f.x,f.y,f.z),m.push(A+v,1-y),_.push(l++)}h.push(_)}for(let p=0;p<n;p++)for(let _=0;_<e;_++){let y=h[p][_+1],v=h[p][_],E=h[p+1][_],A=h[p+1][_+1];(p!==0||o>0)&&d.push(y,v,A),(p!==n-1||c<Math.PI)&&d.push(v,E,A)}this.setIndex(d),this.setAttribute("position",new Qt(g,3)),this.setAttribute("normal",new Qt(x,3)),this.setAttribute("uv",new Qt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var Sn=class i extends ye{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);let o=[],a=[],c=[],l=[],h=new D,u=new D,f=new D;for(let d=0;d<=n;d++)for(let g=0;g<=s;g++){let x=g/s*r,m=d/n*Math.PI*2;u.x=(t+e*Math.cos(m))*Math.cos(x),u.y=(t+e*Math.cos(m))*Math.sin(x),u.z=e*Math.sin(m),a.push(u.x,u.y,u.z),h.x=t*Math.cos(x),h.y=t*Math.sin(x),f.subVectors(u,h).normalize(),c.push(f.x,f.y,f.z),l.push(g/s),l.push(d/n)}for(let d=1;d<=n;d++)for(let g=1;g<=s;g++){let x=(s+1)*d+g-1,m=(s+1)*(d-1)+g-1,p=(s+1)*(d-1)+g,_=(s+1)*d+g;o.push(x,m,_),o.push(m,p,_)}this.setIndex(o),this.setAttribute("position",new Qt(a,3)),this.setAttribute("normal",new Qt(c,3)),this.setAttribute("uv",new Qt(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}};var Ye=class extends ai{constructor(t){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new zt(16777215),this.specular=new zt(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new zt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=nh,this.normalScale=new ft(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Qe,this.combine=Na,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.specular.copy(t.specular),this.shininess=t.shininess,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var xa=class extends ai{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=pf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},_a=class extends ai{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function $o(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function Zm(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var rs=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=e[++n],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},va=class extends rs{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Cl,endingEnd:Cl}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],c=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Rl:r=t,a=2*e-n;break;case Il:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=n}if(c===void 0)switch(this.getSettings_().endingEnd){case Rl:o=t,c=2*n-e;break;case Il:o=1,c=n+s[1]-s[0];break;default:o=t-1,c=e}let l=(n-e)*.5,h=this.valueSize;this._weightPrev=l/(e-a),this._weightNext=l/(c-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,d=this._weightNext,g=(n-e)/(s-e),x=g*g,m=x*g,p=-f*m+2*f*x-f*g,_=(1+f)*m+(-1.5-2*f)*x+(-.5+f)*g+1,y=(-1-d)*m+(1.5+d)*x+.5*g,v=d*m-d*x;for(let E=0;E!==a;++E)r[E]=p*o[h+E]+_*o[l+E]+y*o[c+E]+v*o[u+E];return r}},ya=class extends rs{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,h=(n-e)/(s-e),u=1-h;for(let f=0;f!==a;++f)r[f]=o[l+f]*u+o[c+f]*h;return r}},ba=class extends rs{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},gn=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=$o(e,this.TimeBufferType),this.values=$o(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:$o(t.times,Array),values:$o(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new ba(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new ya(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new va(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case Cr:e=this.InterpolantFactoryMethodDiscrete;break;case ea:e=this.InterpolantFactoryMethodLinear;break;case Ko:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Cr;case this.InterpolantFactoryMethodLinear:return ea;case this.InterpolantFactoryMethodSmooth:return Ko}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t}return this}trim(t,e){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let c=n[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),t=!1;break}if(o!==null&&o>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,o),t=!1;break}o=c}if(s!==void 0&&Zm(s))for(let a=0,c=s.length;a!==c;++a){let l=s[a];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,l),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Ko,r=t.length-1,o=1;for(let a=1;a<r;++a){let c=!1,l=t[a],h=t[a+1];if(l!==h&&(a!==1||l!==t[0]))if(s)c=!0;else{let u=a*n,f=u-n,d=u+n;for(let g=0;g!==n;++g){let x=e[u+g];if(x!==e[f+g]||x!==e[d+g]){c=!0;break}}}if(c){if(a!==o){t[o]=t[a];let u=a*n,f=o*n;for(let d=0;d!==n;++d)e[f+d]=e[u+d]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,c=o*n,l=0;l!==n;++l)e[c+l]=e[a+l];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};gn.prototype.ValueTypeName="";gn.prototype.TimeBufferType=Float32Array;gn.prototype.ValueBufferType=Float32Array;gn.prototype.DefaultInterpolation=ea;var Ii=class extends gn{constructor(t,e,n){super(t,e,n)}};Ii.prototype.ValueTypeName="bool";Ii.prototype.ValueBufferType=Array;Ii.prototype.DefaultInterpolation=Cr;Ii.prototype.InterpolantFactoryMethodLinear=void 0;Ii.prototype.InterpolantFactoryMethodSmooth=void 0;var Ma=class extends gn{constructor(t,e,n,s){super(t,e,n,s)}};Ma.prototype.ValueTypeName="color";var Sa=class extends gn{constructor(t,e,n,s){super(t,e,n,s)}};Sa.prototype.ValueTypeName="number";var Ta=class extends rs{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(n-e)/(s-e),l=t*a;for(let h=l+a;l!==h;l+=4)je.slerpFlat(r,0,o,l-a,o,l,c);return r}},Kr=class extends gn{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new Ta(this.times,this.values,this.getValueSize(),t)}};Kr.prototype.ValueTypeName="quaternion";Kr.prototype.InterpolantFactoryMethodSmooth=void 0;var Pi=class extends gn{constructor(t,e,n){super(t,e,n)}};Pi.prototype.ValueTypeName="string";Pi.prototype.ValueBufferType=Array;Pi.prototype.DefaultInterpolation=Cr;Pi.prototype.InterpolantFactoryMethodLinear=void 0;Pi.prototype.InterpolantFactoryMethodSmooth=void 0;var wa=class extends gn{constructor(t,e,n,s){super(t,e,n,s)}};wa.prototype.ValueTypeName="vector";var jo={enabled:!1,files:{},add:function(i,t){this.enabled!==!1&&(this.files[i]=t)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}},Ea=class{constructor(t,e,n){let s=this,r=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.abortController=new AbortController,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,u){return l.push(h,u),this},this.removeHandler=function(h){let u=l.indexOf(h);return u!==-1&&l.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=l.length;u<f;u+=2){let d=l[u],g=l[u+1];if(d.global&&(d.lastIndex=0),d.test(h))return g}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},Df=new Ea,$s=class{constructor(t){this.manager=t!==void 0?t:Df,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}abort(){return this}};$s.DEFAULT_MATERIAL_NAME="__DEFAULT";var Ns=new WeakMap,Aa=class extends $s{constructor(t){super(t)}load(t,e,n,s){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=this,o=jo.get(`image:${t}`);if(o!==void 0){if(o.complete===!0)r.manager.itemStart(t),setTimeout(function(){e&&e(o),r.manager.itemEnd(t)},0);else{let u=Ns.get(o);u===void 0&&(u=[],Ns.set(o,u)),u.push({onLoad:e,onError:s})}return o}let a=Gs("img");function c(){h(),e&&e(this);let u=Ns.get(this)||[];for(let f=0;f<u.length;f++){let d=u[f];d.onLoad&&d.onLoad(this)}Ns.delete(this),r.manager.itemEnd(t)}function l(u){h(),s&&s(u),jo.remove(`image:${t}`);let f=Ns.get(this)||[];for(let d=0;d<f.length;d++){let g=f[d];g.onError&&g.onError(u)}Ns.delete(this),r.manager.itemError(t),r.manager.itemEnd(t)}function h(){a.removeEventListener("load",c,!1),a.removeEventListener("error",l,!1)}return a.addEventListener("load",c,!1),a.addEventListener("error",l,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),jo.add(`image:${t}`,a),r.manager.itemStart(t),a.src=t,a}};var jr=class extends $s{constructor(t){super(t)}load(t,e,n,s){let r=new Xe,o=new Aa(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(t,function(a){r.image=a,r.needsUpdate=!0,e!==void 0&&e(r)},n,s),r}},os=class extends Re{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new zt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}},Qr=class extends os{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Re.DEFAULT_UP),this.updateMatrix(),this.groundColor=new zt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},El=new ie,Du=new D,Lu=new D,to=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ft(512,512),this.mapType=Un,this.map=null,this.mapPass=null,this.matrix=new ie,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ys,this._frameExtents=new ft(1,1),this._viewportCount=1,this._viewports=[new ne(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,n=this.matrix;Du.setFromMatrixPosition(t.matrixWorld),e.position.copy(Du),Lu.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Lu),e.updateMatrixWorld(),El.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(El,e.coordinateSystem,e.reversedDepth),e.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(El)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},Bl=class extends to{constructor(){super(new Ee(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(t){let e=this.camera,n=$i*2*t.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,r=t.distance||e.far;(n!==e.fov||s!==e.aspect||r!==e.far)&&(e.fov=n,e.aspect=s,e.far=r,e.updateProjectionMatrix()),super.updateMatrices(t)}copy(t){return super.copy(t),this.focus=t.focus,this}},eo=class extends os{constructor(t,e,n=0,s=Math.PI/3,r=0,o=2){super(t,e),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Re.DEFAULT_UP),this.updateMatrix(),this.target=new Re,this.distance=n,this.angle=s,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new Bl}get power(){return this.intensity*Math.PI}set power(t){this.intensity=t/Math.PI}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.angle=t.angle,this.penumbra=t.penumbra,this.decay=t.decay,this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}},Uu=new ie,Mr=new D,Al=new D,Ol=class extends to{constructor(){super(new Ee(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new ft(4,2),this._viewportCount=6,this._viewports=[new ne(2,1,1,1),new ne(0,1,1,1),new ne(3,1,1,1),new ne(1,1,1,1),new ne(3,0,1,1),new ne(1,0,1,1)],this._cubeDirections=[new D(1,0,0),new D(-1,0,0),new D(0,0,1),new D(0,0,-1),new D(0,1,0),new D(0,-1,0)],this._cubeUps=[new D(0,1,0),new D(0,1,0),new D(0,1,0),new D(0,1,0),new D(0,0,1),new D(0,0,-1)]}updateMatrices(t,e=0){let n=this.camera,s=this.matrix,r=t.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),Mr.setFromMatrixPosition(t.matrixWorld),n.position.copy(Mr),Al.copy(n.position),Al.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(Al),n.updateMatrixWorld(),s.makeTranslation(-Mr.x,-Mr.y,-Mr.z),Uu.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Uu,n.coordinateSystem,n.reversedDepth)}},no=class extends os{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Ol}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}},as=class extends Fr{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,o=n+t,a=s+e,c=s-e;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=h*this.view.offsetY,c=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},zl=class extends to{constructor(){super(new as(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Ks=class extends os{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Re.DEFAULT_UP),this.updateMatrix(),this.target=new Re,this.shadow=new zl}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var io=class extends ye{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}};var Ca=class extends Ee{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}};var lh="\\[\\]\\.:\\/",Jm=new RegExp("["+lh+"]","g"),hh="[^"+lh+"]",$m="[^"+lh.replace("\\.","")+"]",Km=/((?:WC+[\/:])*)/.source.replace("WC",hh),jm=/(WCOD+)?/.source.replace("WCOD",$m),Qm=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",hh),t0=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",hh),e0=new RegExp("^"+Km+jm+Qm+t0+"$"),n0=["material","materials","bones","map"],kl=class{constructor(t,e,n){let s=n||me.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},me=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Jm,"")}static parseTrackName(t){let e=e0.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);n0.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let c=n(a.children);if(c)return c}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===l){l=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(l!==void 0){if(t[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[l]}}let o=t[s];if(o===void 0){let l=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};me.Composite=kl;me.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};me.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};me.prototype.GetterByBindingType=[me.prototype._getValue_direct,me.prototype._getValue_array,me.prototype._getValue_arrayElement,me.prototype._getValue_toArray];me.prototype.SetterByBindingTypeAndVersioning=[[me.prototype._setValue_direct,me.prototype._setValue_direct_setNeedsUpdate,me.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[me.prototype._setValue_array,me.prototype._setValue_array_setNeedsUpdate,me.prototype._setValue_array_setMatrixWorldNeedsUpdate],[me.prototype._setValue_arrayElement,me.prototype._setValue_arrayElement_setNeedsUpdate,me.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[me.prototype._setValue_fromArray,me.prototype._setValue_fromArray_setNeedsUpdate,me.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var h1=new Float32Array(1);var Fu=new ie,cs=class{constructor(t,e,n=0,s=1/0){this.ray=new Ws(t,e),this.near=n,this.far=s,this.camera=null,this.layers=new Xs,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return Fu.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Fu),this}intersectObject(t,e=!0,n=[]){return Gl(t,this,n,e),n.sort(Nu),n}intersectObjects(t,e=!0,n=[]){for(let s=0,r=t.length;s<r;s++)Gl(t[s],this,n,e);return n.sort(Nu),n}};function Nu(i,t){return i.distance-t.distance}function Gl(i,t,e,n){let s=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let o=0,a=r.length;o<a;o++)Gl(r[o],t,e,!0)}}function uh(i,t,e,n){let s=i0(n);switch(e){case Ql:return i*t;case Di:return i*t/s.components*s.byteLength;case Wa:return i*t/s.components*s.byteLength;case eh:return i*t*2/s.components*s.byteLength;case Xa:return i*t*2/s.components*s.byteLength;case th:return i*t*3/s.components*s.byteLength;case Tn:return i*t*4/s.components*s.byteLength;case qa:return i*t*4/s.components*s.byteLength;case oo:case ao:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case co:case lo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Za:case $a:return Math.max(i,16)*Math.max(t,8)/4;case Ya:case Ja:return Math.max(i,8)*Math.max(t,8)/2;case Ka:case ja:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Qa:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case tc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case ec:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case nc:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case ic:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case sc:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case rc:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case oc:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case ac:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case cc:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case lc:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case hc:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case uc:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case fc:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case dc:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case pc:case mc:case gc:return Math.ceil(i/4)*Math.ceil(t/4)*16;case xc:case _c:return Math.ceil(i/4)*Math.ceil(t/4)*8;case vc:case yc:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function i0(i){switch(i){case Un:case Jl:return{byteLength:1,components:1};case js:case $l:case Qs:return{byteLength:2,components:1};case Va:case Ha:return{byteLength:2,components:4};case Yn:case Ga:case Fn:return{byteLength:4,components:1};case Kl:case jl:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");function nd(){let i=null,t=!1,e=null,n=null;function s(r,o){e(r,o),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function h0(i){let t=new WeakMap;function e(a,c){let l=a.array,h=a.usage,u=l.byteLength,f=i.createBuffer();i.bindBuffer(c,f),i.bufferData(c,l,h),a.onUploadCallback();let d;if(l instanceof Float32Array)d=i.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)d=i.HALF_FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?d=i.HALF_FLOAT:d=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)d=i.SHORT;else if(l instanceof Uint32Array)d=i.UNSIGNED_INT;else if(l instanceof Int32Array)d=i.INT;else if(l instanceof Int8Array)d=i.BYTE;else if(l instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:f,type:d,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:u}}function n(a,c,l){let h=c.array,u=c.updateRanges;if(i.bindBuffer(l,a),u.length===0)i.bufferSubData(l,0,h);else{u.sort((d,g)=>d.start-g.start);let f=0;for(let d=1;d<u.length;d++){let g=u[f],x=u[d];x.start<=g.start+g.count+1?g.count=Math.max(g.count,x.start+x.count-g.start):(++f,u[f]=x)}u.length=f+1;for(let d=0,g=u.length;d<g;d++){let x=u[d];i.bufferSubData(l,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=t.get(a);c&&(i.deleteBuffer(c.buffer),t.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let l=t.get(a);if(l===void 0)t.set(a,e(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,a,c),l.version=a.version}}return{get:s,remove:r,update:o}}var u0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,f0=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,d0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,p0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,m0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,g0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,x0=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,_0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,v0=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,y0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,b0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,M0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,S0=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,T0=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,w0=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,E0=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,A0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,C0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,R0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,I0=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,P0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,D0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,L0=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,U0=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,F0=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,N0=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,B0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,O0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,z0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,k0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,G0="gl_FragColor = linearToOutputTexel( gl_FragColor );",V0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,H0=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,W0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,X0=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,q0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Y0=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,Z0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,J0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,$0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,K0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,j0=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,Q0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,tg=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,eg=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,ng=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif`,ig=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,sg=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,rg=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,og=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,ag=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,cg=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,lg=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		float v = 0.5 / ( gv + gl );
		return saturate(v);
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,hg=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,ug=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,fg=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,dg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,pg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,mg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,gg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,xg=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,_g=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,vg=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,yg=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,bg=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Mg=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Sg=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Tg=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,wg=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Eg=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,Ag=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Cg=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,Rg=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,Ig=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Pg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Dg=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Lg=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,Ug=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Fg=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Ng=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Bg=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Og=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,zg=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,kg=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Gg=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Vg=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Hg=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Wg=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Xg=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,qg=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		float depth = unpackRGBAToDepth( texture2D( depths, uv ) );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			return step( depth, compare );
		#else
			return step( compare, depth );
		#endif
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow( sampler2D shadow, vec2 uv, float compare ) {
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			float hard_shadow = step( distribution.x, compare );
		#else
			float hard_shadow = step( compare, distribution.x );
		#endif
		if ( hard_shadow != 1.0 ) {
			float distance = compare - distribution.x;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,Yg=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,Zg=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,Jg=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,$g=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Kg=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,jg=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Qg=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,tx=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,ex=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,nx=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,ix=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,sx=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,rx=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,ox=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,ax=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,cx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,lx=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,hx=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,ux=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,fx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,dx=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,px=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,mx=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,gx=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,xx=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,_x=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,vx=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,yx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,bx=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Mx=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,Sx=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Tx=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,wx=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Ex=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Ax=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Cx=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,Rx=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Ix=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,Px=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,Dx=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Lx=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Ux=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,Fx=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Nx=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Bx=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Ox=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,zx=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,kx=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Gx=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,Vx=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,Hx=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,$t={alphahash_fragment:u0,alphahash_pars_fragment:f0,alphamap_fragment:d0,alphamap_pars_fragment:p0,alphatest_fragment:m0,alphatest_pars_fragment:g0,aomap_fragment:x0,aomap_pars_fragment:_0,batching_pars_vertex:v0,batching_vertex:y0,begin_vertex:b0,beginnormal_vertex:M0,bsdfs:S0,iridescence_fragment:T0,bumpmap_pars_fragment:w0,clipping_planes_fragment:E0,clipping_planes_pars_fragment:A0,clipping_planes_pars_vertex:C0,clipping_planes_vertex:R0,color_fragment:I0,color_pars_fragment:P0,color_pars_vertex:D0,color_vertex:L0,common:U0,cube_uv_reflection_fragment:F0,defaultnormal_vertex:N0,displacementmap_pars_vertex:B0,displacementmap_vertex:O0,emissivemap_fragment:z0,emissivemap_pars_fragment:k0,colorspace_fragment:G0,colorspace_pars_fragment:V0,envmap_fragment:H0,envmap_common_pars_fragment:W0,envmap_pars_fragment:X0,envmap_pars_vertex:q0,envmap_physical_pars_fragment:ig,envmap_vertex:Y0,fog_vertex:Z0,fog_pars_vertex:J0,fog_fragment:$0,fog_pars_fragment:K0,gradientmap_pars_fragment:j0,lightmap_pars_fragment:Q0,lights_lambert_fragment:tg,lights_lambert_pars_fragment:eg,lights_pars_begin:ng,lights_toon_fragment:sg,lights_toon_pars_fragment:rg,lights_phong_fragment:og,lights_phong_pars_fragment:ag,lights_physical_fragment:cg,lights_physical_pars_fragment:lg,lights_fragment_begin:hg,lights_fragment_maps:ug,lights_fragment_end:fg,logdepthbuf_fragment:dg,logdepthbuf_pars_fragment:pg,logdepthbuf_pars_vertex:mg,logdepthbuf_vertex:gg,map_fragment:xg,map_pars_fragment:_g,map_particle_fragment:vg,map_particle_pars_fragment:yg,metalnessmap_fragment:bg,metalnessmap_pars_fragment:Mg,morphinstance_vertex:Sg,morphcolor_vertex:Tg,morphnormal_vertex:wg,morphtarget_pars_vertex:Eg,morphtarget_vertex:Ag,normal_fragment_begin:Cg,normal_fragment_maps:Rg,normal_pars_fragment:Ig,normal_pars_vertex:Pg,normal_vertex:Dg,normalmap_pars_fragment:Lg,clearcoat_normal_fragment_begin:Ug,clearcoat_normal_fragment_maps:Fg,clearcoat_pars_fragment:Ng,iridescence_pars_fragment:Bg,opaque_fragment:Og,packing:zg,premultiplied_alpha_fragment:kg,project_vertex:Gg,dithering_fragment:Vg,dithering_pars_fragment:Hg,roughnessmap_fragment:Wg,roughnessmap_pars_fragment:Xg,shadowmap_pars_fragment:qg,shadowmap_pars_vertex:Yg,shadowmap_vertex:Zg,shadowmask_pars_fragment:Jg,skinbase_vertex:$g,skinning_pars_vertex:Kg,skinning_vertex:jg,skinnormal_vertex:Qg,specularmap_fragment:tx,specularmap_pars_fragment:ex,tonemapping_fragment:nx,tonemapping_pars_fragment:ix,transmission_fragment:sx,transmission_pars_fragment:rx,uv_pars_fragment:ox,uv_pars_vertex:ax,uv_vertex:cx,worldpos_vertex:lx,background_vert:hx,background_frag:ux,backgroundCube_vert:fx,backgroundCube_frag:dx,cube_vert:px,cube_frag:mx,depth_vert:gx,depth_frag:xx,distanceRGBA_vert:_x,distanceRGBA_frag:vx,equirect_vert:yx,equirect_frag:bx,linedashed_vert:Mx,linedashed_frag:Sx,meshbasic_vert:Tx,meshbasic_frag:wx,meshlambert_vert:Ex,meshlambert_frag:Ax,meshmatcap_vert:Cx,meshmatcap_frag:Rx,meshnormal_vert:Ix,meshnormal_frag:Px,meshphong_vert:Dx,meshphong_frag:Lx,meshphysical_vert:Ux,meshphysical_frag:Fx,meshtoon_vert:Nx,meshtoon_frag:Bx,points_vert:Ox,points_frag:zx,shadow_vert:kx,shadow_frag:Gx,sprite_vert:Vx,sprite_frag:Hx},_t={common:{diffuse:{value:new zt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Yt},alphaMap:{value:null},alphaMapTransform:{value:new Yt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Yt}},envmap:{envMap:{value:null},envMapRotation:{value:new Yt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Yt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Yt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Yt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Yt},normalScale:{value:new ft(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Yt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Yt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Yt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Yt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new zt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new zt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Yt},alphaTest:{value:0},uvTransform:{value:new Yt}},sprite:{diffuse:{value:new zt(16777215)},opacity:{value:1},center:{value:new ft(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Yt},alphaMap:{value:null},alphaMapTransform:{value:new Yt},alphaTest:{value:0}}},Zn={basic:{uniforms:Ze([_t.common,_t.specularmap,_t.envmap,_t.aomap,_t.lightmap,_t.fog]),vertexShader:$t.meshbasic_vert,fragmentShader:$t.meshbasic_frag},lambert:{uniforms:Ze([_t.common,_t.specularmap,_t.envmap,_t.aomap,_t.lightmap,_t.emissivemap,_t.bumpmap,_t.normalmap,_t.displacementmap,_t.fog,_t.lights,{emissive:{value:new zt(0)}}]),vertexShader:$t.meshlambert_vert,fragmentShader:$t.meshlambert_frag},phong:{uniforms:Ze([_t.common,_t.specularmap,_t.envmap,_t.aomap,_t.lightmap,_t.emissivemap,_t.bumpmap,_t.normalmap,_t.displacementmap,_t.fog,_t.lights,{emissive:{value:new zt(0)},specular:{value:new zt(1118481)},shininess:{value:30}}]),vertexShader:$t.meshphong_vert,fragmentShader:$t.meshphong_frag},standard:{uniforms:Ze([_t.common,_t.envmap,_t.aomap,_t.lightmap,_t.emissivemap,_t.bumpmap,_t.normalmap,_t.displacementmap,_t.roughnessmap,_t.metalnessmap,_t.fog,_t.lights,{emissive:{value:new zt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:$t.meshphysical_vert,fragmentShader:$t.meshphysical_frag},toon:{uniforms:Ze([_t.common,_t.aomap,_t.lightmap,_t.emissivemap,_t.bumpmap,_t.normalmap,_t.displacementmap,_t.gradientmap,_t.fog,_t.lights,{emissive:{value:new zt(0)}}]),vertexShader:$t.meshtoon_vert,fragmentShader:$t.meshtoon_frag},matcap:{uniforms:Ze([_t.common,_t.bumpmap,_t.normalmap,_t.displacementmap,_t.fog,{matcap:{value:null}}]),vertexShader:$t.meshmatcap_vert,fragmentShader:$t.meshmatcap_frag},points:{uniforms:Ze([_t.points,_t.fog]),vertexShader:$t.points_vert,fragmentShader:$t.points_frag},dashed:{uniforms:Ze([_t.common,_t.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:$t.linedashed_vert,fragmentShader:$t.linedashed_frag},depth:{uniforms:Ze([_t.common,_t.displacementmap]),vertexShader:$t.depth_vert,fragmentShader:$t.depth_frag},normal:{uniforms:Ze([_t.common,_t.bumpmap,_t.normalmap,_t.displacementmap,{opacity:{value:1}}]),vertexShader:$t.meshnormal_vert,fragmentShader:$t.meshnormal_frag},sprite:{uniforms:Ze([_t.sprite,_t.fog]),vertexShader:$t.sprite_vert,fragmentShader:$t.sprite_frag},background:{uniforms:{uvTransform:{value:new Yt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:$t.background_vert,fragmentShader:$t.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Yt}},vertexShader:$t.backgroundCube_vert,fragmentShader:$t.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:$t.cube_vert,fragmentShader:$t.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:$t.equirect_vert,fragmentShader:$t.equirect_frag},distanceRGBA:{uniforms:Ze([_t.common,_t.displacementmap,{referencePosition:{value:new D},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:$t.distanceRGBA_vert,fragmentShader:$t.distanceRGBA_frag},shadow:{uniforms:Ze([_t.lights,_t.fog,{color:{value:new zt(0)},opacity:{value:1}}]),vertexShader:$t.shadow_vert,fragmentShader:$t.shadow_frag}};Zn.physical={uniforms:Ze([Zn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Yt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Yt},clearcoatNormalScale:{value:new ft(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Yt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Yt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Yt},sheen:{value:0},sheenColor:{value:new zt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Yt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Yt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Yt},transmissionSamplerSize:{value:new ft},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Yt},attenuationDistance:{value:0},attenuationColor:{value:new zt(0)},specularColor:{value:new zt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Yt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Yt},anisotropyVector:{value:new ft},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Yt}}]),vertexShader:$t.meshphysical_vert,fragmentShader:$t.meshphysical_frag};var bc={r:0,b:0,g:0},ds=new Qe,Wx=new ie;function Xx(i,t,e,n,s,r,o){let a=new zt(0),c=r===!0?0:1,l,h,u=null,f=0,d=null;function g(y){let v=y.isScene===!0?y.background:null;return v&&v.isTexture&&(v=(y.backgroundBlurriness>0?e:t).get(v)),v}function x(y){let v=!1,E=g(y);E===null?p(a,c):E&&E.isColor&&(p(E,1),v=!0);let A=i.xr.getEnvironmentBlendMode();A==="additive"?n.buffers.color.setClear(0,0,0,1,o):A==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||v)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(y,v){let E=g(v);E&&(E.isCubeTexture||E.mapping===so)?(h===void 0&&(h=new Zt(new qe(1,1,1),new be({name:"BackgroundCubeMaterial",uniforms:fs(Zn.backgroundCube.uniforms),vertexShader:Zn.backgroundCube.vertexShader,fragmentShader:Zn.backgroundCube.fragmentShader,side:ke,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(A,I,P){this.matrixWorld.copyPosition(P.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),ds.copy(v.backgroundRotation),ds.x*=-1,ds.y*=-1,ds.z*=-1,E.isCubeTexture&&E.isRenderTargetTexture===!1&&(ds.y*=-1,ds.z*=-1),h.material.uniforms.envMap.value=E,h.material.uniforms.flipEnvMap.value=E.isCubeTexture&&E.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(Wx.makeRotationFromEuler(ds)),h.material.toneMapped=ee.getTransfer(E.colorSpace)!==ae,(u!==E||f!==E.version||d!==i.toneMapping)&&(h.material.needsUpdate=!0,u=E,f=E.version,d=i.toneMapping),h.layers.enableAll(),y.unshift(h,h.geometry,h.material,0,0,null)):E&&E.isTexture&&(l===void 0&&(l=new Zt(new Ie(2,2),new be({name:"BackgroundMaterial",uniforms:fs(Zn.background.uniforms),vertexShader:Zn.background.vertexShader,fragmentShader:Zn.background.fragmentShader,side:ri,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=E,l.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,l.material.toneMapped=ee.getTransfer(E.colorSpace)!==ae,E.matrixAutoUpdate===!0&&E.updateMatrix(),l.material.uniforms.uvTransform.value.copy(E.matrix),(u!==E||f!==E.version||d!==i.toneMapping)&&(l.material.needsUpdate=!0,u=E,f=E.version,d=i.toneMapping),l.layers.enableAll(),y.unshift(l,l.geometry,l.material,0,0,null))}function p(y,v){y.getRGB(bc,ah(i)),n.buffers.color.setClear(bc.r,bc.g,bc.b,v,o)}function _(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(y,v=1){a.set(y),c=v,p(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(y){c=y,p(a,c)},render:x,addToRenderList:m,dispose:_}}function qx(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null),r=s,o=!1;function a(M,T,R,z,F){let G=!1,W=u(z,R,T);r!==W&&(r=W,l(r.object)),G=d(M,z,R,F),G&&g(M,z,R,F),F!==null&&t.update(F,i.ELEMENT_ARRAY_BUFFER),(G||o)&&(o=!1,v(M,T,R,z),F!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(F).buffer))}function c(){return i.createVertexArray()}function l(M){return i.bindVertexArray(M)}function h(M){return i.deleteVertexArray(M)}function u(M,T,R){let z=R.wireframe===!0,F=n[M.id];F===void 0&&(F={},n[M.id]=F);let G=F[T.id];G===void 0&&(G={},F[T.id]=G);let W=G[z];return W===void 0&&(W=f(c()),G[z]=W),W}function f(M){let T=[],R=[],z=[];for(let F=0;F<e;F++)T[F]=0,R[F]=0,z[F]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:T,enabledAttributes:R,attributeDivisors:z,object:M,attributes:{},index:null}}function d(M,T,R,z){let F=r.attributes,G=T.attributes,W=0,q=R.getAttributes();for(let X in q)if(q[X].location>=0){let at=F[X],dt=G[X];if(dt===void 0&&(X==="instanceMatrix"&&M.instanceMatrix&&(dt=M.instanceMatrix),X==="instanceColor"&&M.instanceColor&&(dt=M.instanceColor)),at===void 0||at.attribute!==dt||dt&&at.data!==dt.data)return!0;W++}return r.attributesNum!==W||r.index!==z}function g(M,T,R,z){let F={},G=T.attributes,W=0,q=R.getAttributes();for(let X in q)if(q[X].location>=0){let at=G[X];at===void 0&&(X==="instanceMatrix"&&M.instanceMatrix&&(at=M.instanceMatrix),X==="instanceColor"&&M.instanceColor&&(at=M.instanceColor));let dt={};dt.attribute=at,at&&at.data&&(dt.data=at.data),F[X]=dt,W++}r.attributes=F,r.attributesNum=W,r.index=z}function x(){let M=r.newAttributes;for(let T=0,R=M.length;T<R;T++)M[T]=0}function m(M){p(M,0)}function p(M,T){let R=r.newAttributes,z=r.enabledAttributes,F=r.attributeDivisors;R[M]=1,z[M]===0&&(i.enableVertexAttribArray(M),z[M]=1),F[M]!==T&&(i.vertexAttribDivisor(M,T),F[M]=T)}function _(){let M=r.newAttributes,T=r.enabledAttributes;for(let R=0,z=T.length;R<z;R++)T[R]!==M[R]&&(i.disableVertexAttribArray(R),T[R]=0)}function y(M,T,R,z,F,G,W){W===!0?i.vertexAttribIPointer(M,T,R,F,G):i.vertexAttribPointer(M,T,R,z,F,G)}function v(M,T,R,z){x();let F=z.attributes,G=R.getAttributes(),W=T.defaultAttributeValues;for(let q in G){let X=G[q];if(X.location>=0){let nt=F[q];if(nt===void 0&&(q==="instanceMatrix"&&M.instanceMatrix&&(nt=M.instanceMatrix),q==="instanceColor"&&M.instanceColor&&(nt=M.instanceColor)),nt!==void 0){let at=nt.normalized,dt=nt.itemSize,At=t.get(nt);if(At===void 0)continue;let Dt=At.buffer,qt=At.type,Gt=At.bytesPerElement,K=qt===i.INT||qt===i.UNSIGNED_INT||nt.gpuType===Ga;if(nt.isInterleavedBufferAttribute){let it=nt.data,vt=it.stride,Lt=nt.offset;if(it.isInstancedInterleavedBuffer){for(let Et=0;Et<X.locationSize;Et++)p(X.location+Et,it.meshPerAttribute);M.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=it.meshPerAttribute*it.count)}else for(let Et=0;Et<X.locationSize;Et++)m(X.location+Et);i.bindBuffer(i.ARRAY_BUFFER,Dt);for(let Et=0;Et<X.locationSize;Et++)y(X.location+Et,dt/X.locationSize,qt,at,vt*Gt,(Lt+dt/X.locationSize*Et)*Gt,K)}else{if(nt.isInstancedBufferAttribute){for(let it=0;it<X.locationSize;it++)p(X.location+it,nt.meshPerAttribute);M.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=nt.meshPerAttribute*nt.count)}else for(let it=0;it<X.locationSize;it++)m(X.location+it);i.bindBuffer(i.ARRAY_BUFFER,Dt);for(let it=0;it<X.locationSize;it++)y(X.location+it,dt/X.locationSize,qt,at,dt*Gt,dt/X.locationSize*it*Gt,K)}}else if(W!==void 0){let at=W[q];if(at!==void 0)switch(at.length){case 2:i.vertexAttrib2fv(X.location,at);break;case 3:i.vertexAttrib3fv(X.location,at);break;case 4:i.vertexAttrib4fv(X.location,at);break;default:i.vertexAttrib1fv(X.location,at)}}}}_()}function E(){P();for(let M in n){let T=n[M];for(let R in T){let z=T[R];for(let F in z)h(z[F].object),delete z[F];delete T[R]}delete n[M]}}function A(M){if(n[M.id]===void 0)return;let T=n[M.id];for(let R in T){let z=T[R];for(let F in z)h(z[F].object),delete z[F];delete T[R]}delete n[M.id]}function I(M){for(let T in n){let R=n[T];if(R[M.id]===void 0)continue;let z=R[M.id];for(let F in z)h(z[F].object),delete z[F];delete R[M.id]}}function P(){S(),o=!0,r!==s&&(r=s,l(r.object))}function S(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:P,resetDefaultState:S,dispose:E,releaseStatesOfGeometry:A,releaseStatesOfProgram:I,initAttributes:x,enableAttribute:m,disableUnusedAttributes:_}}function Yx(i,t,e){let n;function s(l){n=l}function r(l,h){i.drawArrays(n,l,h),e.update(h,n,1)}function o(l,h,u){u!==0&&(i.drawArraysInstanced(n,l,h,u),e.update(h,n,u))}function a(l,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,h,0,u);let d=0;for(let g=0;g<u;g++)d+=h[g];e.update(d,n,1)}function c(l,h,u,f){if(u===0)return;let d=t.get("WEBGL_multi_draw");if(d===null)for(let g=0;g<l.length;g++)o(l[g],h[g],f[g]);else{d.multiDrawArraysInstancedWEBGL(n,l,0,h,0,f,0,u);let g=0;for(let x=0;x<u;x++)g+=h[x]*f[x];e.update(g,n,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function Zx(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let I=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(I.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(I){return!(I!==Tn&&n.convert(I)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(I){let P=I===Qs&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(I!==Un&&n.convert(I)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&I!==Fn&&!P)}function c(I){if(I==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";I="mediump"}return I==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp",h=c(l);h!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let u=e.logarithmicDepthBuffer===!0,f=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),_=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),y=i.getParameter(i.MAX_VARYING_VECTORS),v=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),E=g>0,A=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:u,reversedDepthBuffer:f,maxTextures:d,maxVertexTextures:g,maxTextureSize:x,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:_,maxVaryings:y,maxFragmentUniforms:v,vertexTextures:E,maxSamples:A}}function Jx(i){let t=this,e=null,n=0,s=!1,r=!1,o=new Gn,a=new Yt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){let d=u.length!==0||f||n!==0||s;return s=f,n=u.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){e=h(u,f,0)},this.setState=function(u,f,d){let g=u.clippingPlanes,x=u.clipIntersection,m=u.clipShadows,p=i.get(u);if(!s||g===null||g.length===0||r&&!m)r?h(null):l();else{let _=r?0:n,y=_*4,v=p.clippingState||null;c.value=v,v=h(g,f,y,d);for(let E=0;E!==y;++E)v[E]=e[E];p.clippingState=v,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=_}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,f,d,g){let x=u!==null?u.length:0,m=null;if(x!==0){if(m=c.value,g!==!0||m===null){let p=d+x*4,_=f.matrixWorldInverse;a.getNormalMatrix(_),(m===null||m.length<p)&&(m=new Float32Array(p));for(let y=0,v=d;y!==x;++y,v+=4)o.copy(u[y]).applyMatrix4(_,a),o.normal.toArray(m,v),m[v+3]=o.constant}c.value=m,c.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,m}}function $x(i){let t=new WeakMap;function e(o,a){return a===Oa?o.mapping=ls:a===za&&(o.mapping=hs),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===Oa||a===za)if(t.has(o)){let c=t.get(o).texture;return e(c,o.mapping)}else{let c=o.image;if(c&&c.height>0){let l=new oa(c.height);return l.fromEquirectangularTexture(i,o),t.set(o,l),o.addEventListener("dispose",s),e(l.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let c=t.get(a);c!==void 0&&(t.delete(a),c.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}var ir=4,Lf=[.125,.215,.35,.446,.526,.582],gs=20,fh=new as,Uf=new zt,dh=null,ph=0,mh=0,gh=!1,ms=(1+Math.sqrt(5))/2,nr=1/ms,Ff=[new D(-ms,nr,0),new D(ms,nr,0),new D(-nr,0,ms),new D(nr,0,ms),new D(0,ms,-nr),new D(0,ms,nr),new D(-1,1,-1),new D(1,1,-1),new D(-1,1,1),new D(1,1,1)],Kx=new D,Tc=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100,r={}){let{size:o=256,position:a=Kx}=r;dh=this._renderer.getRenderTarget(),ph=this._renderer.getActiveCubeFace(),mh=this._renderer.getActiveMipmapLevel(),gh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(t,n,s,c,a),e>0&&this._blur(c,0,0,e),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Of(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Bf(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(dh,ph,mh),this._renderer.xr.enabled=gh,t.scissorTest=!1,Mc(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===ls||t.mapping===hs?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),dh=this._renderer.getRenderTarget(),ph=this._renderer.getActiveCubeFace(),mh=this._renderer.getActiveMipmapLevel(),gh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:We,minFilter:We,generateMipmaps:!1,type:Qs,format:Tn,colorSpace:Ji,depthBuffer:!1},s=Nf(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Nf(t,e,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=jx(r)),this._blurMaterial=Qx(r,t,e)}return s}_compileMaterial(t){let e=new Zt(this._lodPlanes[0],t);this._renderer.compile(e,fh)}_sceneToCubeUV(t,e,n,s,r){let c=new Ee(90,1,e,n),l=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,f=u.autoClear,d=u.toneMapping;u.getClearColor(Uf),u.toneMapping=li,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(s),u.clearDepth(),u.setRenderTarget(null));let x=new ze({name:"PMREM.Background",side:ke,depthWrite:!1,depthTest:!1}),m=new Zt(new qe,x),p=!1,_=t.background;_?_.isColor&&(x.color.copy(_),t.background=null,p=!0):(x.color.copy(Uf),p=!0);for(let y=0;y<6;y++){let v=y%3;v===0?(c.up.set(0,l[y],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x+h[y],r.y,r.z)):v===1?(c.up.set(0,0,l[y]),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y+h[y],r.z)):(c.up.set(0,l[y],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y,r.z+h[y]));let E=this._cubeSize;Mc(s,v*E,y>2?E:0,E,E),u.setRenderTarget(s),p&&u.render(m,c),u.render(t,c)}m.geometry.dispose(),m.material.dispose(),u.toneMapping=d,u.autoClear=f,t.background=_}_textureToCubeUV(t,e){let n=this._renderer,s=t.mapping===ls||t.mapping===hs;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Of()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Bf());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new Zt(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;let c=this._cubeSize;Mc(e,0,0,3*c,2*c),n.setRenderTarget(e),n.render(o,fh)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=Ff[(s-r-1)%Ff.length];this._blur(t,r-1,r,o,a)}e.autoClear=n}_blur(t,e,n,s,r){let o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,s,"latitudinal",r),this._halfBlur(o,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,o,a){let c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new Zt(this._lodPlanes[s],l),f=l.uniforms,d=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*gs-1),x=r/g,m=isFinite(r)?1+Math.floor(h*x):gs;m>gs&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${gs}`);let p=[],_=0;for(let I=0;I<gs;++I){let P=I/x,S=Math.exp(-P*P/2);p.push(S),I===0?_+=S:I<m&&(_+=2*S)}for(let I=0;I<p.length;I++)p[I]=p[I]/_;f.envMap.value=t.texture,f.samples.value=m,f.weights.value=p,f.latitudinal.value=o==="latitudinal",a&&(f.poleAxis.value=a);let{_lodMax:y}=this;f.dTheta.value=g,f.mipInt.value=y-n;let v=this._sizeLods[s],E=3*v*(s>y-ir?s-y+ir:0),A=4*(this._cubeSize-v);Mc(e,E,A,3*v,2*v),c.setRenderTarget(e),c.render(u,fh)}};function jx(i){let t=[],e=[],n=[],s=i,r=i-ir+1+Lf.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);e.push(a);let c=1/a;o>i-ir?c=Lf[o-i+ir-1]:o===0&&(c=0),n.push(c);let l=1/(a-2),h=-l,u=1+l,f=[h,h,u,h,u,u,h,h,u,u,h,u],d=6,g=6,x=3,m=2,p=1,_=new Float32Array(x*g*d),y=new Float32Array(m*g*d),v=new Float32Array(p*g*d);for(let A=0;A<d;A++){let I=A%3*2/3-1,P=A>2?0:-1,S=[I,P,0,I+2/3,P,0,I+2/3,P+1,0,I,P,0,I+2/3,P+1,0,I,P+1,0];_.set(S,x*g*A),y.set(f,m*g*A);let M=[A,A,A,A,A,A];v.set(M,p*g*A)}let E=new ye;E.setAttribute("position",new ge(_,x)),E.setAttribute("uv",new ge(y,m)),E.setAttribute("faceIndex",new ge(v,p)),t.push(E),s>ir&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function Nf(i,t,e){let n=new Mn(i,t,e);return n.texture.mapping=so,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Mc(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function Qx(i,t,e){let n=new Float32Array(gs),s=new D(0,1,0);return new be({name:"SphericalGaussianBlur",defines:{n:gs,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Eh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:ci,depthTest:!1,depthWrite:!1})}function Bf(){return new be({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Eh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:ci,depthTest:!1,depthWrite:!1})}function Of(){return new be({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Eh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:ci,depthTest:!1,depthWrite:!1})}function Eh(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function t_(i){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){let c=a.mapping,l=c===Oa||c===za,h=c===ls||c===hs;if(l||h){let u=t.get(a),f=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==f)return e===null&&(e=new Tc(i)),u=l?e.fromEquirectangular(a,u):e.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),u.texture;if(u!==void 0)return u.texture;{let d=a.image;return l&&d&&d.height>0||h&&d&&s(d)?(e===null&&(e=new Tc(i)),u=l?e.fromEquirectangular(a):e.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),a.addEventListener("dispose",r),u.texture):null}}}return a}function s(a){let c=0,l=6;for(let h=0;h<l;h++)a[h]!==void 0&&c++;return c===l}function r(a){let c=a.target;c.removeEventListener("dispose",r);let l=t.get(c);l!==void 0&&(t.delete(c),l.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:o}}function e_(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&Vs("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function n_(i,t,e,n){let s={},r=new WeakMap;function o(u){let f=u.target;f.index!==null&&t.remove(f.index);for(let g in f.attributes)t.remove(f.attributes[g]);f.removeEventListener("dispose",o),delete s[f.id];let d=r.get(f);d&&(t.remove(d),r.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,e.memory.geometries--}function a(u,f){return s[f.id]===!0||(f.addEventListener("dispose",o),s[f.id]=!0,e.memory.geometries++),f}function c(u){let f=u.attributes;for(let d in f)t.update(f[d],i.ARRAY_BUFFER)}function l(u){let f=[],d=u.index,g=u.attributes.position,x=0;if(d!==null){let _=d.array;x=d.version;for(let y=0,v=_.length;y<v;y+=3){let E=_[y+0],A=_[y+1],I=_[y+2];f.push(E,A,A,I,I,E)}}else if(g!==void 0){let _=g.array;x=g.version;for(let y=0,v=_.length/3-1;y<v;y+=3){let E=y+0,A=y+1,I=y+2;f.push(E,A,A,I,I,E)}}else return;let m=new(oh(f)?Ur:Lr)(f,1);m.version=x;let p=r.get(u);p&&t.remove(p),r.set(u,m)}function h(u){let f=r.get(u);if(f){let d=u.index;d!==null&&f.version<d.version&&l(u)}else l(u);return r.get(u)}return{get:a,update:c,getWireframeAttribute:h}}function i_(i,t,e){let n;function s(f){n=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function c(f,d){i.drawElements(n,d,r,f*o),e.update(d,n,1)}function l(f,d,g){g!==0&&(i.drawElementsInstanced(n,d,r,f*o,g),e.update(d,n,g))}function h(f,d,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,f,0,g);let m=0;for(let p=0;p<g;p++)m+=d[p];e.update(m,n,1)}function u(f,d,g,x){if(g===0)return;let m=t.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<f.length;p++)l(f[p]/o,d[p],x[p]);else{m.multiDrawElementsInstancedWEBGL(n,d,0,r,f,0,x,0,g);let p=0;for(let _=0;_<g;_++)p+=d[_]*x[_];e.update(p,n,1)}}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function s_(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function r_(i,t,e){let n=new WeakMap,s=new ne;function r(o,a,c){let l=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,f=n.get(a);if(f===void 0||f.count!==u){let S=function(){I.dispose(),n.delete(a),a.removeEventListener("dispose",S)};f!==void 0&&f.texture.dispose();let d=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],_=a.morphAttributes.color||[],y=0;d===!0&&(y=1),g===!0&&(y=2),x===!0&&(y=3);let v=a.attributes.position.count*y,E=1;v>t.maxTextureSize&&(E=Math.ceil(v/t.maxTextureSize),v=t.maxTextureSize);let A=new Float32Array(v*E*4*u),I=new Pr(A,v,E,u);I.type=Fn,I.needsUpdate=!0;let P=y*4;for(let M=0;M<u;M++){let T=m[M],R=p[M],z=_[M],F=v*E*4*M;for(let G=0;G<T.count;G++){let W=G*P;d===!0&&(s.fromBufferAttribute(T,G),A[F+W+0]=s.x,A[F+W+1]=s.y,A[F+W+2]=s.z,A[F+W+3]=0),g===!0&&(s.fromBufferAttribute(R,G),A[F+W+4]=s.x,A[F+W+5]=s.y,A[F+W+6]=s.z,A[F+W+7]=0),x===!0&&(s.fromBufferAttribute(z,G),A[F+W+8]=s.x,A[F+W+9]=s.y,A[F+W+10]=s.z,A[F+W+11]=z.itemSize===4?s.w:1)}}f={count:u,texture:I,size:new ft(v,E)},n.set(a,f),a.addEventListener("dispose",S)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let d=0;for(let x=0;x<l.length;x++)d+=l[x];let g=a.morphTargetsRelative?1:1-d;c.getUniforms().setValue(i,"morphTargetBaseInfluence",g),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",f.texture,e),c.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function o_(i,t,e,n){let s=new WeakMap;function r(c){let l=n.render.frame,h=c.geometry,u=t.get(c,h);if(s.get(u)!==l&&(t.update(u),s.set(u,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),s.get(c)!==l&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){let f=c.skeleton;s.get(f)!==l&&(f.update(),s.set(f,l))}return u}function o(){s=new WeakMap}function a(c){let l=c.target;l.removeEventListener("dispose",a),e.remove(l.instanceMatrix),l.instanceColor!==null&&e.remove(l.instanceColor)}return{update:r,dispose:o}}var id=new Xe,zf=new ts(1,1),sd=new Pr,rd=new sa,od=new Ki,kf=[],Gf=[],Vf=new Float32Array(16),Hf=new Float32Array(9),Wf=new Float32Array(4);function rr(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=kf[s];if(r===void 0&&(r=new Float32Array(s),kf[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function Pe(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function De(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Ec(i,t){let e=Gf[t];e===void 0&&(e=new Int32Array(t),Gf[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function a_(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function c_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Pe(e,t))return;i.uniform2fv(this.addr,t),De(e,t)}}function l_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Pe(e,t))return;i.uniform3fv(this.addr,t),De(e,t)}}function h_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Pe(e,t))return;i.uniform4fv(this.addr,t),De(e,t)}}function u_(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Pe(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),De(e,t)}else{if(Pe(e,n))return;Wf.set(n),i.uniformMatrix2fv(this.addr,!1,Wf),De(e,n)}}function f_(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Pe(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),De(e,t)}else{if(Pe(e,n))return;Hf.set(n),i.uniformMatrix3fv(this.addr,!1,Hf),De(e,n)}}function d_(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Pe(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),De(e,t)}else{if(Pe(e,n))return;Vf.set(n),i.uniformMatrix4fv(this.addr,!1,Vf),De(e,n)}}function p_(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function m_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Pe(e,t))return;i.uniform2iv(this.addr,t),De(e,t)}}function g_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Pe(e,t))return;i.uniform3iv(this.addr,t),De(e,t)}}function x_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Pe(e,t))return;i.uniform4iv(this.addr,t),De(e,t)}}function __(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function v_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Pe(e,t))return;i.uniform2uiv(this.addr,t),De(e,t)}}function y_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Pe(e,t))return;i.uniform3uiv(this.addr,t),De(e,t)}}function b_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Pe(e,t))return;i.uniform4uiv(this.addr,t),De(e,t)}}function M_(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(zf.compareFunction=ih,r=zf):r=id,e.setTexture2D(t||r,s)}function S_(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||rd,s)}function T_(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||od,s)}function w_(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||sd,s)}function E_(i){switch(i){case 5126:return a_;case 35664:return c_;case 35665:return l_;case 35666:return h_;case 35674:return u_;case 35675:return f_;case 35676:return d_;case 5124:case 35670:return p_;case 35667:case 35671:return m_;case 35668:case 35672:return g_;case 35669:case 35673:return x_;case 5125:return __;case 36294:return v_;case 36295:return y_;case 36296:return b_;case 35678:case 36198:case 36298:case 36306:case 35682:return M_;case 35679:case 36299:case 36307:return S_;case 35680:case 36300:case 36308:case 36293:return T_;case 36289:case 36303:case 36311:case 36292:return w_}}function A_(i,t){i.uniform1fv(this.addr,t)}function C_(i,t){let e=rr(t,this.size,2);i.uniform2fv(this.addr,e)}function R_(i,t){let e=rr(t,this.size,3);i.uniform3fv(this.addr,e)}function I_(i,t){let e=rr(t,this.size,4);i.uniform4fv(this.addr,e)}function P_(i,t){let e=rr(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function D_(i,t){let e=rr(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function L_(i,t){let e=rr(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function U_(i,t){i.uniform1iv(this.addr,t)}function F_(i,t){i.uniform2iv(this.addr,t)}function N_(i,t){i.uniform3iv(this.addr,t)}function B_(i,t){i.uniform4iv(this.addr,t)}function O_(i,t){i.uniform1uiv(this.addr,t)}function z_(i,t){i.uniform2uiv(this.addr,t)}function k_(i,t){i.uniform3uiv(this.addr,t)}function G_(i,t){i.uniform4uiv(this.addr,t)}function V_(i,t,e){let n=this.cache,s=t.length,r=Ec(e,s);Pe(n,r)||(i.uniform1iv(this.addr,r),De(n,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||id,r[o])}function H_(i,t,e){let n=this.cache,s=t.length,r=Ec(e,s);Pe(n,r)||(i.uniform1iv(this.addr,r),De(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||rd,r[o])}function W_(i,t,e){let n=this.cache,s=t.length,r=Ec(e,s);Pe(n,r)||(i.uniform1iv(this.addr,r),De(n,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||od,r[o])}function X_(i,t,e){let n=this.cache,s=t.length,r=Ec(e,s);Pe(n,r)||(i.uniform1iv(this.addr,r),De(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||sd,r[o])}function q_(i){switch(i){case 5126:return A_;case 35664:return C_;case 35665:return R_;case 35666:return I_;case 35674:return P_;case 35675:return D_;case 35676:return L_;case 5124:case 35670:return U_;case 35667:case 35671:return F_;case 35668:case 35672:return N_;case 35669:case 35673:return B_;case 5125:return O_;case 36294:return z_;case 36295:return k_;case 36296:return G_;case 35678:case 36198:case 36298:case 36306:case 35682:return V_;case 35679:case 36299:case 36307:return H_;case 35680:case 36300:case 36308:case 36293:return W_;case 36289:case 36303:case 36311:case 36292:return X_}}var _h=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=E_(e.type)}},vh=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=q_(e.type)}},yh=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],n)}}},xh=/(\w+)(\])?(\[|\.)?/g;function Xf(i,t){i.seq.push(t),i.map[t.id]=t}function Y_(i,t,e){let n=i.name,s=n.length;for(xh.lastIndex=0;;){let r=xh.exec(n),o=xh.lastIndex,a=r[1],c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===s){Xf(e,l===void 0?new _h(a,i,t):new vh(a,i,t));break}else{let u=e.map[a];u===void 0&&(u=new yh(a),Xf(e,u)),e=u}}}var sr=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);Y_(r,o,this)}}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],c=n[a.id];c.needsUpdate!==!1&&a.setValue(t,c.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&n.push(o)}return n}};function qf(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var Z_=37297,J_=0;function $_(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}var Yf=new Yt;function K_(i){ee._getMatrix(Yf,ee.workingColorSpace,i);let t=`mat3( ${Yf.elements.map(e=>e.toFixed(4))} )`;switch(ee.getTransfer(i)){case Rr:return[t,"LinearTransferOETF"];case ae:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Zf(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+$_(i.getShaderSource(t),a)}else return r}function j_(i,t){let e=K_(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function Q_(i,t){let e;switch(t){case of:e="Linear";break;case af:e="Reinhard";break;case cf:e="Cineon";break;case lf:e="ACESFilmic";break;case uf:e="AgX";break;case ff:e="Neutral";break;case hf:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Sc=new D;function tv(){ee.getLuminanceCoefficients(Sc);let i=Sc.x.toFixed(4),t=Sc.y.toFixed(4),e=Sc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function ev(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ho).join(`
`)}function nv(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function iv(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function ho(i){return i!==""}function Jf(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function $f(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var sv=/^[ \t]*#include +<([\w\d./]+)>/gm;function bh(i){return i.replace(sv,ov)}var rv=new Map;function ov(i,t){let e=$t[t];if(e===void 0){let n=rv.get(t);if(n!==void 0)e=$t[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return bh(e)}var av=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Kf(i){return i.replace(av,cv)}function cv(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function jf(i){let t=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;return i.precision==="highp"?t+=`
#define HIGH_PRECISION`:i.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function lv(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Hl?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===zu?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Xn&&(t="SHADOWMAP_TYPE_VSM"),t}function hv(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case ls:case hs:t="ENVMAP_TYPE_CUBE";break;case so:t="ENVMAP_TYPE_CUBE_UV";break}return t}function uv(i){let t="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case hs:t="ENVMAP_MODE_REFRACTION";break}return t}function fv(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Na:t="ENVMAP_BLENDING_MULTIPLY";break;case rf:t="ENVMAP_BLENDING_MIX";break;case Ba:t="ENVMAP_BLENDING_ADD";break}return t}function dv(i){let t=i.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function pv(i,t,e,n){let s=i.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,c=lv(e),l=hv(e),h=uv(e),u=fv(e),f=dv(e),d=ev(e),g=nv(r),x=s.createProgram(),m,p,_=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(ho).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(ho).join(`
`),p.length>0&&(p+=`
`)):(m=[jf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ho).join(`
`),p=[jf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==li?"#define TONE_MAPPING":"",e.toneMapping!==li?$t.tonemapping_pars_fragment:"",e.toneMapping!==li?Q_("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",$t.colorspace_pars_fragment,j_("linearToOutputTexel",e.outputColorSpace),tv(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(ho).join(`
`)),o=bh(o),o=Jf(o,e),o=$f(o,e),a=bh(a),a=Jf(a,e),a=$f(a,e),o=Kf(o),a=Kf(a),e.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,m=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",e.glslVersion===sh?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===sh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let y=_+m+o,v=_+p+a,E=qf(s,s.VERTEX_SHADER,y),A=qf(s,s.FRAGMENT_SHADER,v);s.attachShader(x,E),s.attachShader(x,A),e.index0AttributeName!==void 0?s.bindAttribLocation(x,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function I(T){if(i.debug.checkShaderErrors){let R=s.getProgramInfoLog(x)||"",z=s.getShaderInfoLog(E)||"",F=s.getShaderInfoLog(A)||"",G=R.trim(),W=z.trim(),q=F.trim(),X=!0,nt=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(X=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,x,E,A);else{let at=Zf(s,E,"vertex"),dt=Zf(s,A,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+T.name+`
Material Type: `+T.type+`

Program Info Log: `+G+`
`+at+`
`+dt)}else G!==""?console.warn("THREE.WebGLProgram: Program Info Log:",G):(W===""||q==="")&&(nt=!1);nt&&(T.diagnostics={runnable:X,programLog:G,vertexShader:{log:W,prefix:m},fragmentShader:{log:q,prefix:p}})}s.deleteShader(E),s.deleteShader(A),P=new sr(s,x),S=iv(s,x)}let P;this.getUniforms=function(){return P===void 0&&I(this),P};let S;this.getAttributes=function(){return S===void 0&&I(this),S};let M=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return M===!1&&(M=s.getProgramParameter(x,Z_)),M},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=J_++,this.cacheKey=t,this.usedTimes=1,this.program=x,this.vertexShader=E,this.fragmentShader=A,this}var mv=0,Mh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Sh(t),e.set(t,n)),n}},Sh=class{constructor(t){this.id=mv++,this.code=t,this.usedTimes=0}};function gv(i,t,e,n,s,r,o){let a=new Xs,c=new Mh,l=new Set,h=[],u=s.logarithmicDepthBuffer,f=s.vertexTextures,d=s.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(S){return l.add(S),S===0?"uv":`uv${S}`}function m(S,M,T,R,z){let F=R.fog,G=z.geometry,W=S.isMeshStandardMaterial?R.environment:null,q=(S.isMeshStandardMaterial?e:t).get(S.envMap||W),X=q&&q.mapping===so?q.image.height:null,nt=g[S.type];S.precision!==null&&(d=s.getMaxPrecision(S.precision),d!==S.precision&&console.warn("THREE.WebGLProgram.getParameters:",S.precision,"not supported, using",d,"instead."));let at=G.morphAttributes.position||G.morphAttributes.normal||G.morphAttributes.color,dt=at!==void 0?at.length:0,At=0;G.morphAttributes.position!==void 0&&(At=1),G.morphAttributes.normal!==void 0&&(At=2),G.morphAttributes.color!==void 0&&(At=3);let Dt,qt,Gt,K;if(nt){let te=Zn[nt];Dt=te.vertexShader,qt=te.fragmentShader}else Dt=S.vertexShader,qt=S.fragmentShader,c.update(S),Gt=c.getVertexShaderID(S),K=c.getFragmentShaderID(S);let it=i.getRenderTarget(),vt=i.state.buffers.depth.getReversed(),Lt=z.isInstancedMesh===!0,Et=z.isBatchedMesh===!0,Jt=!!S.map,re=!!S.matcap,U=!!q,st=!!S.aoMap,B=!!S.lightMap,L=!!S.bumpMap,N=!!S.normalMap,Q=!!S.displacementMap,j=!!S.emissiveMap,rt=!!S.metalnessMap,yt=!!S.roughnessMap,Rt=S.anisotropy>0,C=S.clearcoat>0,b=S.dispersion>0,k=S.iridescence>0,Y=S.sheen>0,et=S.transmission>0,$=Rt&&!!S.anisotropyMap,Pt=C&&!!S.clearcoatMap,ut=C&&!!S.clearcoatNormalMap,Ct=C&&!!S.clearcoatRoughnessMap,bt=k&&!!S.iridescenceMap,ot=k&&!!S.iridescenceThicknessMap,mt=Y&&!!S.sheenColorMap,Tt=Y&&!!S.sheenRoughnessMap,St=!!S.specularMap,pt=!!S.specularColorMap,kt=!!S.specularIntensityMap,O=et&&!!S.transmissionMap,lt=et&&!!S.thicknessMap,gt=!!S.gradientMap,wt=!!S.alphaMap,ct=S.alphaTest>0,tt=!!S.alphaHash,Ut=!!S.extensions,Ht=li;S.toneMapped&&(it===null||it.isXRRenderTarget===!0)&&(Ht=i.toneMapping);let le={shaderID:nt,shaderType:S.type,shaderName:S.name,vertexShader:Dt,fragmentShader:qt,defines:S.defines,customVertexShaderID:Gt,customFragmentShaderID:K,isRawShaderMaterial:S.isRawShaderMaterial===!0,glslVersion:S.glslVersion,precision:d,batching:Et,batchingColor:Et&&z._colorsTexture!==null,instancing:Lt,instancingColor:Lt&&z.instanceColor!==null,instancingMorph:Lt&&z.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:it===null?i.outputColorSpace:it.isXRRenderTarget===!0?it.texture.colorSpace:Ji,alphaToCoverage:!!S.alphaToCoverage,map:Jt,matcap:re,envMap:U,envMapMode:U&&q.mapping,envMapCubeUVHeight:X,aoMap:st,lightMap:B,bumpMap:L,normalMap:N,displacementMap:f&&Q,emissiveMap:j,normalMapObjectSpace:N&&S.normalMapType===gf,normalMapTangentSpace:N&&S.normalMapType===nh,metalnessMap:rt,roughnessMap:yt,anisotropy:Rt,anisotropyMap:$,clearcoat:C,clearcoatMap:Pt,clearcoatNormalMap:ut,clearcoatRoughnessMap:Ct,dispersion:b,iridescence:k,iridescenceMap:bt,iridescenceThicknessMap:ot,sheen:Y,sheenColorMap:mt,sheenRoughnessMap:Tt,specularMap:St,specularColorMap:pt,specularIntensityMap:kt,transmission:et,transmissionMap:O,thicknessMap:lt,gradientMap:gt,opaque:S.transparent===!1&&S.blending===Yi&&S.alphaToCoverage===!1,alphaMap:wt,alphaTest:ct,alphaHash:tt,combine:S.combine,mapUv:Jt&&x(S.map.channel),aoMapUv:st&&x(S.aoMap.channel),lightMapUv:B&&x(S.lightMap.channel),bumpMapUv:L&&x(S.bumpMap.channel),normalMapUv:N&&x(S.normalMap.channel),displacementMapUv:Q&&x(S.displacementMap.channel),emissiveMapUv:j&&x(S.emissiveMap.channel),metalnessMapUv:rt&&x(S.metalnessMap.channel),roughnessMapUv:yt&&x(S.roughnessMap.channel),anisotropyMapUv:$&&x(S.anisotropyMap.channel),clearcoatMapUv:Pt&&x(S.clearcoatMap.channel),clearcoatNormalMapUv:ut&&x(S.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Ct&&x(S.clearcoatRoughnessMap.channel),iridescenceMapUv:bt&&x(S.iridescenceMap.channel),iridescenceThicknessMapUv:ot&&x(S.iridescenceThicknessMap.channel),sheenColorMapUv:mt&&x(S.sheenColorMap.channel),sheenRoughnessMapUv:Tt&&x(S.sheenRoughnessMap.channel),specularMapUv:St&&x(S.specularMap.channel),specularColorMapUv:pt&&x(S.specularColorMap.channel),specularIntensityMapUv:kt&&x(S.specularIntensityMap.channel),transmissionMapUv:O&&x(S.transmissionMap.channel),thicknessMapUv:lt&&x(S.thicknessMap.channel),alphaMapUv:wt&&x(S.alphaMap.channel),vertexTangents:!!G.attributes.tangent&&(N||Rt),vertexColors:S.vertexColors,vertexAlphas:S.vertexColors===!0&&!!G.attributes.color&&G.attributes.color.itemSize===4,pointsUvs:z.isPoints===!0&&!!G.attributes.uv&&(Jt||wt),fog:!!F,useFog:S.fog===!0,fogExp2:!!F&&F.isFogExp2,flatShading:S.flatShading===!0&&S.wireframe===!1,sizeAttenuation:S.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:vt,skinning:z.isSkinnedMesh===!0,morphTargets:G.morphAttributes.position!==void 0,morphNormals:G.morphAttributes.normal!==void 0,morphColors:G.morphAttributes.color!==void 0,morphTargetsCount:dt,morphTextureStride:At,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:S.dithering,shadowMapEnabled:i.shadowMap.enabled&&T.length>0,shadowMapType:i.shadowMap.type,toneMapping:Ht,decodeVideoTexture:Jt&&S.map.isVideoTexture===!0&&ee.getTransfer(S.map.colorSpace)===ae,decodeVideoTextureEmissive:j&&S.emissiveMap.isVideoTexture===!0&&ee.getTransfer(S.emissiveMap.colorSpace)===ae,premultipliedAlpha:S.premultipliedAlpha,doubleSided:S.side===Be,flipSided:S.side===ke,useDepthPacking:S.depthPacking>=0,depthPacking:S.depthPacking||0,index0AttributeName:S.index0AttributeName,extensionClipCullDistance:Ut&&S.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ut&&S.extensions.multiDraw===!0||Et)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:S.customProgramCacheKey()};return le.vertexUv1s=l.has(1),le.vertexUv2s=l.has(2),le.vertexUv3s=l.has(3),l.clear(),le}function p(S){let M=[];if(S.shaderID?M.push(S.shaderID):(M.push(S.customVertexShaderID),M.push(S.customFragmentShaderID)),S.defines!==void 0)for(let T in S.defines)M.push(T),M.push(S.defines[T]);return S.isRawShaderMaterial===!1&&(_(M,S),y(M,S),M.push(i.outputColorSpace)),M.push(S.customProgramCacheKey),M.join()}function _(S,M){S.push(M.precision),S.push(M.outputColorSpace),S.push(M.envMapMode),S.push(M.envMapCubeUVHeight),S.push(M.mapUv),S.push(M.alphaMapUv),S.push(M.lightMapUv),S.push(M.aoMapUv),S.push(M.bumpMapUv),S.push(M.normalMapUv),S.push(M.displacementMapUv),S.push(M.emissiveMapUv),S.push(M.metalnessMapUv),S.push(M.roughnessMapUv),S.push(M.anisotropyMapUv),S.push(M.clearcoatMapUv),S.push(M.clearcoatNormalMapUv),S.push(M.clearcoatRoughnessMapUv),S.push(M.iridescenceMapUv),S.push(M.iridescenceThicknessMapUv),S.push(M.sheenColorMapUv),S.push(M.sheenRoughnessMapUv),S.push(M.specularMapUv),S.push(M.specularColorMapUv),S.push(M.specularIntensityMapUv),S.push(M.transmissionMapUv),S.push(M.thicknessMapUv),S.push(M.combine),S.push(M.fogExp2),S.push(M.sizeAttenuation),S.push(M.morphTargetsCount),S.push(M.morphAttributeCount),S.push(M.numDirLights),S.push(M.numPointLights),S.push(M.numSpotLights),S.push(M.numSpotLightMaps),S.push(M.numHemiLights),S.push(M.numRectAreaLights),S.push(M.numDirLightShadows),S.push(M.numPointLightShadows),S.push(M.numSpotLightShadows),S.push(M.numSpotLightShadowsWithMaps),S.push(M.numLightProbes),S.push(M.shadowMapType),S.push(M.toneMapping),S.push(M.numClippingPlanes),S.push(M.numClipIntersection),S.push(M.depthPacking)}function y(S,M){a.disableAll(),M.supportsVertexTextures&&a.enable(0),M.instancing&&a.enable(1),M.instancingColor&&a.enable(2),M.instancingMorph&&a.enable(3),M.matcap&&a.enable(4),M.envMap&&a.enable(5),M.normalMapObjectSpace&&a.enable(6),M.normalMapTangentSpace&&a.enable(7),M.clearcoat&&a.enable(8),M.iridescence&&a.enable(9),M.alphaTest&&a.enable(10),M.vertexColors&&a.enable(11),M.vertexAlphas&&a.enable(12),M.vertexUv1s&&a.enable(13),M.vertexUv2s&&a.enable(14),M.vertexUv3s&&a.enable(15),M.vertexTangents&&a.enable(16),M.anisotropy&&a.enable(17),M.alphaHash&&a.enable(18),M.batching&&a.enable(19),M.dispersion&&a.enable(20),M.batchingColor&&a.enable(21),M.gradientMap&&a.enable(22),S.push(a.mask),a.disableAll(),M.fog&&a.enable(0),M.useFog&&a.enable(1),M.flatShading&&a.enable(2),M.logarithmicDepthBuffer&&a.enable(3),M.reversedDepthBuffer&&a.enable(4),M.skinning&&a.enable(5),M.morphTargets&&a.enable(6),M.morphNormals&&a.enable(7),M.morphColors&&a.enable(8),M.premultipliedAlpha&&a.enable(9),M.shadowMapEnabled&&a.enable(10),M.doubleSided&&a.enable(11),M.flipSided&&a.enable(12),M.useDepthPacking&&a.enable(13),M.dithering&&a.enable(14),M.transmission&&a.enable(15),M.sheen&&a.enable(16),M.opaque&&a.enable(17),M.pointsUvs&&a.enable(18),M.decodeVideoTexture&&a.enable(19),M.decodeVideoTextureEmissive&&a.enable(20),M.alphaToCoverage&&a.enable(21),S.push(a.mask)}function v(S){let M=g[S.type],T;if(M){let R=Zn[M];T=Af.clone(R.uniforms)}else T=S.uniforms;return T}function E(S,M){let T;for(let R=0,z=h.length;R<z;R++){let F=h[R];if(F.cacheKey===M){T=F,++T.usedTimes;break}}return T===void 0&&(T=new pv(i,M,S,r),h.push(T)),T}function A(S){if(--S.usedTimes===0){let M=h.indexOf(S);h[M]=h[h.length-1],h.pop(),S.destroy()}}function I(S){c.remove(S)}function P(){c.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:v,acquireProgram:E,releaseProgram:A,releaseShaderCache:I,programs:h,dispose:P}}function xv(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,c){i.get(o)[a]=c}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function _v(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function Qf(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function td(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(u,f,d,g,x,m){let p=i[t];return p===void 0?(p={id:u.id,object:u,geometry:f,material:d,groupOrder:g,renderOrder:u.renderOrder,z:x,group:m},i[t]=p):(p.id=u.id,p.object=u,p.geometry=f,p.material=d,p.groupOrder=g,p.renderOrder=u.renderOrder,p.z=x,p.group=m),t++,p}function a(u,f,d,g,x,m){let p=o(u,f,d,g,x,m);d.transmission>0?n.push(p):d.transparent===!0?s.push(p):e.push(p)}function c(u,f,d,g,x,m){let p=o(u,f,d,g,x,m);d.transmission>0?n.unshift(p):d.transparent===!0?s.unshift(p):e.unshift(p)}function l(u,f){e.length>1&&e.sort(u||_v),n.length>1&&n.sort(f||Qf),s.length>1&&s.sort(f||Qf)}function h(){for(let u=t,f=i.length;u<f;u++){let d=i[u];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:a,unshift:c,finish:h,sort:l}}function vv(){let i=new WeakMap;function t(n,s){let r=i.get(n),o;return r===void 0?(o=new td,i.set(n,[o])):s>=r.length?(o=new td,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function yv(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new D,color:new zt};break;case"SpotLight":e={position:new D,direction:new D,color:new zt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new D,color:new zt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new D,skyColor:new zt,groundColor:new zt};break;case"RectAreaLight":e={color:new zt,position:new D,halfWidth:new D,halfHeight:new D};break}return i[t.id]=e,e}}}function bv(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ft};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ft};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ft,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var Mv=0;function Sv(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function Tv(i){let t=new yv,e=bv(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new D);let s=new D,r=new ie,o=new ie;function a(l){let h=0,u=0,f=0;for(let S=0;S<9;S++)n.probe[S].set(0,0,0);let d=0,g=0,x=0,m=0,p=0,_=0,y=0,v=0,E=0,A=0,I=0;l.sort(Sv);for(let S=0,M=l.length;S<M;S++){let T=l[S],R=T.color,z=T.intensity,F=T.distance,G=T.shadow&&T.shadow.map?T.shadow.map.texture:null;if(T.isAmbientLight)h+=R.r*z,u+=R.g*z,f+=R.b*z;else if(T.isLightProbe){for(let W=0;W<9;W++)n.probe[W].addScaledVector(T.sh.coefficients[W],z);I++}else if(T.isDirectionalLight){let W=t.get(T);if(W.color.copy(T.color).multiplyScalar(T.intensity),T.castShadow){let q=T.shadow,X=e.get(T);X.shadowIntensity=q.intensity,X.shadowBias=q.bias,X.shadowNormalBias=q.normalBias,X.shadowRadius=q.radius,X.shadowMapSize=q.mapSize,n.directionalShadow[d]=X,n.directionalShadowMap[d]=G,n.directionalShadowMatrix[d]=T.shadow.matrix,_++}n.directional[d]=W,d++}else if(T.isSpotLight){let W=t.get(T);W.position.setFromMatrixPosition(T.matrixWorld),W.color.copy(R).multiplyScalar(z),W.distance=F,W.coneCos=Math.cos(T.angle),W.penumbraCos=Math.cos(T.angle*(1-T.penumbra)),W.decay=T.decay,n.spot[x]=W;let q=T.shadow;if(T.map&&(n.spotLightMap[E]=T.map,E++,q.updateMatrices(T),T.castShadow&&A++),n.spotLightMatrix[x]=q.matrix,T.castShadow){let X=e.get(T);X.shadowIntensity=q.intensity,X.shadowBias=q.bias,X.shadowNormalBias=q.normalBias,X.shadowRadius=q.radius,X.shadowMapSize=q.mapSize,n.spotShadow[x]=X,n.spotShadowMap[x]=G,v++}x++}else if(T.isRectAreaLight){let W=t.get(T);W.color.copy(R).multiplyScalar(z),W.halfWidth.set(T.width*.5,0,0),W.halfHeight.set(0,T.height*.5,0),n.rectArea[m]=W,m++}else if(T.isPointLight){let W=t.get(T);if(W.color.copy(T.color).multiplyScalar(T.intensity),W.distance=T.distance,W.decay=T.decay,T.castShadow){let q=T.shadow,X=e.get(T);X.shadowIntensity=q.intensity,X.shadowBias=q.bias,X.shadowNormalBias=q.normalBias,X.shadowRadius=q.radius,X.shadowMapSize=q.mapSize,X.shadowCameraNear=q.camera.near,X.shadowCameraFar=q.camera.far,n.pointShadow[g]=X,n.pointShadowMap[g]=G,n.pointShadowMatrix[g]=T.shadow.matrix,y++}n.point[g]=W,g++}else if(T.isHemisphereLight){let W=t.get(T);W.skyColor.copy(T.color).multiplyScalar(z),W.groundColor.copy(T.groundColor).multiplyScalar(z),n.hemi[p]=W,p++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=_t.LTC_FLOAT_1,n.rectAreaLTC2=_t.LTC_FLOAT_2):(n.rectAreaLTC1=_t.LTC_HALF_1,n.rectAreaLTC2=_t.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=f;let P=n.hash;(P.directionalLength!==d||P.pointLength!==g||P.spotLength!==x||P.rectAreaLength!==m||P.hemiLength!==p||P.numDirectionalShadows!==_||P.numPointShadows!==y||P.numSpotShadows!==v||P.numSpotMaps!==E||P.numLightProbes!==I)&&(n.directional.length=d,n.spot.length=x,n.rectArea.length=m,n.point.length=g,n.hemi.length=p,n.directionalShadow.length=_,n.directionalShadowMap.length=_,n.pointShadow.length=y,n.pointShadowMap.length=y,n.spotShadow.length=v,n.spotShadowMap.length=v,n.directionalShadowMatrix.length=_,n.pointShadowMatrix.length=y,n.spotLightMatrix.length=v+E-A,n.spotLightMap.length=E,n.numSpotLightShadowsWithMaps=A,n.numLightProbes=I,P.directionalLength=d,P.pointLength=g,P.spotLength=x,P.rectAreaLength=m,P.hemiLength=p,P.numDirectionalShadows=_,P.numPointShadows=y,P.numSpotShadows=v,P.numSpotMaps=E,P.numLightProbes=I,n.version=Mv++)}function c(l,h){let u=0,f=0,d=0,g=0,x=0,m=h.matrixWorldInverse;for(let p=0,_=l.length;p<_;p++){let y=l[p];if(y.isDirectionalLight){let v=n.directional[u];v.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(m),u++}else if(y.isSpotLight){let v=n.spot[d];v.position.setFromMatrixPosition(y.matrixWorld),v.position.applyMatrix4(m),v.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(m),d++}else if(y.isRectAreaLight){let v=n.rectArea[g];v.position.setFromMatrixPosition(y.matrixWorld),v.position.applyMatrix4(m),o.identity(),r.copy(y.matrixWorld),r.premultiply(m),o.extractRotation(r),v.halfWidth.set(y.width*.5,0,0),v.halfHeight.set(0,y.height*.5,0),v.halfWidth.applyMatrix4(o),v.halfHeight.applyMatrix4(o),g++}else if(y.isPointLight){let v=n.point[f];v.position.setFromMatrixPosition(y.matrixWorld),v.position.applyMatrix4(m),f++}else if(y.isHemisphereLight){let v=n.hemi[x];v.direction.setFromMatrixPosition(y.matrixWorld),v.direction.transformDirection(m),x++}}}return{setup:a,setupView:c,state:n}}function ed(i){let t=new Tv(i),e=[],n=[];function s(h){l.camera=h,e.length=0,n.length=0}function r(h){e.push(h)}function o(h){n.push(h)}function a(){t.setup(e)}function c(h){t.setupView(e,h)}let l={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:a,setupLightsView:c,pushLight:r,pushShadow:o}}function wv(i){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new ed(i),t.set(s,[a])):r>=o.length?(a=new ed(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}var Ev=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Av=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function Cv(i,t,e){let n=new Ys,s=new ft,r=new ft,o=new ne,a=new xa({depthPacking:mf}),c=new _a,l={},h=e.maxTextureSize,u={[ri]:ke,[ke]:ri,[Be]:Be},f=new be({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ft},radius:{value:4}},vertexShader:Ev,fragmentShader:Av}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let g=new ye;g.setAttribute("position",new ge(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new Zt(g,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Hl;let p=this.type;this.render=function(A,I,P){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||A.length===0)return;let S=i.getRenderTarget(),M=i.getActiveCubeFace(),T=i.getActiveMipmapLevel(),R=i.state;R.setBlending(ci),R.buffers.depth.getReversed()===!0?R.buffers.color.setClear(0,0,0,0):R.buffers.color.setClear(1,1,1,1),R.buffers.depth.setTest(!0),R.setScissorTest(!1);let z=p!==Xn&&this.type===Xn,F=p===Xn&&this.type!==Xn;for(let G=0,W=A.length;G<W;G++){let q=A[G],X=q.shadow;if(X===void 0){console.warn("THREE.WebGLShadowMap:",q,"has no shadow.");continue}if(X.autoUpdate===!1&&X.needsUpdate===!1)continue;s.copy(X.mapSize);let nt=X.getFrameExtents();if(s.multiply(nt),r.copy(X.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/nt.x),s.x=r.x*nt.x,X.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/nt.y),s.y=r.y*nt.y,X.mapSize.y=r.y)),X.map===null||z===!0||F===!0){let dt=this.type!==Xn?{minFilter:rn,magFilter:rn}:{};X.map!==null&&X.map.dispose(),X.map=new Mn(s.x,s.y,dt),X.map.texture.name=q.name+".shadowMap",X.camera.updateProjectionMatrix()}i.setRenderTarget(X.map),i.clear();let at=X.getViewportCount();for(let dt=0;dt<at;dt++){let At=X.getViewport(dt);o.set(r.x*At.x,r.y*At.y,r.x*At.z,r.y*At.w),R.viewport(o),X.updateMatrices(q,dt),n=X.getFrustum(),v(I,P,X.camera,q,this.type)}X.isPointLightShadow!==!0&&this.type===Xn&&_(X,P),X.needsUpdate=!1}p=this.type,m.needsUpdate=!1,i.setRenderTarget(S,M,T)};function _(A,I){let P=t.update(x);f.defines.VSM_SAMPLES!==A.blurSamples&&(f.defines.VSM_SAMPLES=A.blurSamples,d.defines.VSM_SAMPLES=A.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),A.mapPass===null&&(A.mapPass=new Mn(s.x,s.y)),f.uniforms.shadow_pass.value=A.map.texture,f.uniforms.resolution.value=A.mapSize,f.uniforms.radius.value=A.radius,i.setRenderTarget(A.mapPass),i.clear(),i.renderBufferDirect(I,null,P,f,x,null),d.uniforms.shadow_pass.value=A.mapPass.texture,d.uniforms.resolution.value=A.mapSize,d.uniforms.radius.value=A.radius,i.setRenderTarget(A.map),i.clear(),i.renderBufferDirect(I,null,P,d,x,null)}function y(A,I,P,S){let M=null,T=P.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(T!==void 0)M=T;else if(M=P.isPointLight===!0?c:a,i.localClippingEnabled&&I.clipShadows===!0&&Array.isArray(I.clippingPlanes)&&I.clippingPlanes.length!==0||I.displacementMap&&I.displacementScale!==0||I.alphaMap&&I.alphaTest>0||I.map&&I.alphaTest>0||I.alphaToCoverage===!0){let R=M.uuid,z=I.uuid,F=l[R];F===void 0&&(F={},l[R]=F);let G=F[z];G===void 0&&(G=M.clone(),F[z]=G,I.addEventListener("dispose",E)),M=G}if(M.visible=I.visible,M.wireframe=I.wireframe,S===Xn?M.side=I.shadowSide!==null?I.shadowSide:I.side:M.side=I.shadowSide!==null?I.shadowSide:u[I.side],M.alphaMap=I.alphaMap,M.alphaTest=I.alphaToCoverage===!0?.5:I.alphaTest,M.map=I.map,M.clipShadows=I.clipShadows,M.clippingPlanes=I.clippingPlanes,M.clipIntersection=I.clipIntersection,M.displacementMap=I.displacementMap,M.displacementScale=I.displacementScale,M.displacementBias=I.displacementBias,M.wireframeLinewidth=I.wireframeLinewidth,M.linewidth=I.linewidth,P.isPointLight===!0&&M.isMeshDistanceMaterial===!0){let R=i.properties.get(M);R.light=P}return M}function v(A,I,P,S,M){if(A.visible===!1)return;if(A.layers.test(I.layers)&&(A.isMesh||A.isLine||A.isPoints)&&(A.castShadow||A.receiveShadow&&M===Xn)&&(!A.frustumCulled||n.intersectsObject(A))){A.modelViewMatrix.multiplyMatrices(P.matrixWorldInverse,A.matrixWorld);let z=t.update(A),F=A.material;if(Array.isArray(F)){let G=z.groups;for(let W=0,q=G.length;W<q;W++){let X=G[W],nt=F[X.materialIndex];if(nt&&nt.visible){let at=y(A,nt,S,M);A.onBeforeShadow(i,A,I,P,z,at,X),i.renderBufferDirect(P,null,z,at,A,X),A.onAfterShadow(i,A,I,P,z,at,X)}}}else if(F.visible){let G=y(A,F,S,M);A.onBeforeShadow(i,A,I,P,z,G,null),i.renderBufferDirect(P,null,z,G,A,null),A.onAfterShadow(i,A,I,P,z,G,null)}}let R=A.children;for(let z=0,F=R.length;z<F;z++)v(R[z],I,P,S,M)}function E(A){A.target.removeEventListener("dispose",E);for(let P in l){let S=l[P],M=A.target.uuid;M in S&&(S[M].dispose(),delete S[M])}}}var Rv={[Ra]:Ia,[Pa]:Ua,[Da]:Fa,[Zi]:La,[Ia]:Ra,[Ua]:Pa,[Fa]:Da,[La]:Zi};function Iv(i,t){function e(){let O=!1,lt=new ne,gt=null,wt=new ne(0,0,0,0);return{setMask:function(ct){gt!==ct&&!O&&(i.colorMask(ct,ct,ct,ct),gt=ct)},setLocked:function(ct){O=ct},setClear:function(ct,tt,Ut,Ht,le){le===!0&&(ct*=Ht,tt*=Ht,Ut*=Ht),lt.set(ct,tt,Ut,Ht),wt.equals(lt)===!1&&(i.clearColor(ct,tt,Ut,Ht),wt.copy(lt))},reset:function(){O=!1,gt=null,wt.set(-1,0,0,0)}}}function n(){let O=!1,lt=!1,gt=null,wt=null,ct=null;return{setReversed:function(tt){if(lt!==tt){let Ut=t.get("EXT_clip_control");tt?Ut.clipControlEXT(Ut.LOWER_LEFT_EXT,Ut.ZERO_TO_ONE_EXT):Ut.clipControlEXT(Ut.LOWER_LEFT_EXT,Ut.NEGATIVE_ONE_TO_ONE_EXT),lt=tt;let Ht=ct;ct=null,this.setClear(Ht)}},getReversed:function(){return lt},setTest:function(tt){tt?it(i.DEPTH_TEST):vt(i.DEPTH_TEST)},setMask:function(tt){gt!==tt&&!O&&(i.depthMask(tt),gt=tt)},setFunc:function(tt){if(lt&&(tt=Rv[tt]),wt!==tt){switch(tt){case Ra:i.depthFunc(i.NEVER);break;case Ia:i.depthFunc(i.ALWAYS);break;case Pa:i.depthFunc(i.LESS);break;case Zi:i.depthFunc(i.LEQUAL);break;case Da:i.depthFunc(i.EQUAL);break;case La:i.depthFunc(i.GEQUAL);break;case Ua:i.depthFunc(i.GREATER);break;case Fa:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}wt=tt}},setLocked:function(tt){O=tt},setClear:function(tt){ct!==tt&&(lt&&(tt=1-tt),i.clearDepth(tt),ct=tt)},reset:function(){O=!1,gt=null,wt=null,ct=null,lt=!1}}}function s(){let O=!1,lt=null,gt=null,wt=null,ct=null,tt=null,Ut=null,Ht=null,le=null;return{setTest:function(te){O||(te?it(i.STENCIL_TEST):vt(i.STENCIL_TEST))},setMask:function(te){lt!==te&&!O&&(i.stencilMask(te),lt=te)},setFunc:function(te,hn,xn){(gt!==te||wt!==hn||ct!==xn)&&(i.stencilFunc(te,hn,xn),gt=te,wt=hn,ct=xn)},setOp:function(te,hn,xn){(tt!==te||Ut!==hn||Ht!==xn)&&(i.stencilOp(te,hn,xn),tt=te,Ut=hn,Ht=xn)},setLocked:function(te){O=te},setClear:function(te){le!==te&&(i.clearStencil(te),le=te)},reset:function(){O=!1,lt=null,gt=null,wt=null,ct=null,tt=null,Ut=null,Ht=null,le=null}}}let r=new e,o=new n,a=new s,c=new WeakMap,l=new WeakMap,h={},u={},f=new WeakMap,d=[],g=null,x=!1,m=null,p=null,_=null,y=null,v=null,E=null,A=null,I=new zt(0,0,0),P=0,S=!1,M=null,T=null,R=null,z=null,F=null,G=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),W=!1,q=0,X=i.getParameter(i.VERSION);X.indexOf("WebGL")!==-1?(q=parseFloat(/^WebGL (\d)/.exec(X)[1]),W=q>=1):X.indexOf("OpenGL ES")!==-1&&(q=parseFloat(/^OpenGL ES (\d)/.exec(X)[1]),W=q>=2);let nt=null,at={},dt=i.getParameter(i.SCISSOR_BOX),At=i.getParameter(i.VIEWPORT),Dt=new ne().fromArray(dt),qt=new ne().fromArray(At);function Gt(O,lt,gt,wt){let ct=new Uint8Array(4),tt=i.createTexture();i.bindTexture(O,tt),i.texParameteri(O,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(O,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Ut=0;Ut<gt;Ut++)O===i.TEXTURE_3D||O===i.TEXTURE_2D_ARRAY?i.texImage3D(lt,0,i.RGBA,1,1,wt,0,i.RGBA,i.UNSIGNED_BYTE,ct):i.texImage2D(lt+Ut,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,ct);return tt}let K={};K[i.TEXTURE_2D]=Gt(i.TEXTURE_2D,i.TEXTURE_2D,1),K[i.TEXTURE_CUBE_MAP]=Gt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),K[i.TEXTURE_2D_ARRAY]=Gt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),K[i.TEXTURE_3D]=Gt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),it(i.DEPTH_TEST),o.setFunc(Zi),L(!1),N(Vl),it(i.CULL_FACE),st(ci);function it(O){h[O]!==!0&&(i.enable(O),h[O]=!0)}function vt(O){h[O]!==!1&&(i.disable(O),h[O]=!1)}function Lt(O,lt){return u[O]!==lt?(i.bindFramebuffer(O,lt),u[O]=lt,O===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=lt),O===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=lt),!0):!1}function Et(O,lt){let gt=d,wt=!1;if(O){gt=f.get(lt),gt===void 0&&(gt=[],f.set(lt,gt));let ct=O.textures;if(gt.length!==ct.length||gt[0]!==i.COLOR_ATTACHMENT0){for(let tt=0,Ut=ct.length;tt<Ut;tt++)gt[tt]=i.COLOR_ATTACHMENT0+tt;gt.length=ct.length,wt=!0}}else gt[0]!==i.BACK&&(gt[0]=i.BACK,wt=!0);wt&&i.drawBuffers(gt)}function Jt(O){return g!==O?(i.useProgram(O),g=O,!0):!1}let re={[Ei]:i.FUNC_ADD,[Gu]:i.FUNC_SUBTRACT,[Vu]:i.FUNC_REVERSE_SUBTRACT};re[Hu]=i.MIN,re[Wu]=i.MAX;let U={[Xu]:i.ZERO,[qu]:i.ONE,[Yu]:i.SRC_COLOR,[Qo]:i.SRC_ALPHA,[Qu]:i.SRC_ALPHA_SATURATE,[Ku]:i.DST_COLOR,[Ju]:i.DST_ALPHA,[Zu]:i.ONE_MINUS_SRC_COLOR,[ta]:i.ONE_MINUS_SRC_ALPHA,[ju]:i.ONE_MINUS_DST_COLOR,[$u]:i.ONE_MINUS_DST_ALPHA,[tf]:i.CONSTANT_COLOR,[ef]:i.ONE_MINUS_CONSTANT_COLOR,[nf]:i.CONSTANT_ALPHA,[sf]:i.ONE_MINUS_CONSTANT_ALPHA};function st(O,lt,gt,wt,ct,tt,Ut,Ht,le,te){if(O===ci){x===!0&&(vt(i.BLEND),x=!1);return}if(x===!1&&(it(i.BLEND),x=!0),O!==ku){if(O!==m||te!==S){if((p!==Ei||v!==Ei)&&(i.blendEquation(i.FUNC_ADD),p=Ei,v=Ei),te)switch(O){case Yi:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Wl:i.blendFunc(i.ONE,i.ONE);break;case Xl:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case ql:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",O);break}else switch(O){case Yi:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Wl:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Xl:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case ql:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",O);break}_=null,y=null,E=null,A=null,I.set(0,0,0),P=0,m=O,S=te}return}ct=ct||lt,tt=tt||gt,Ut=Ut||wt,(lt!==p||ct!==v)&&(i.blendEquationSeparate(re[lt],re[ct]),p=lt,v=ct),(gt!==_||wt!==y||tt!==E||Ut!==A)&&(i.blendFuncSeparate(U[gt],U[wt],U[tt],U[Ut]),_=gt,y=wt,E=tt,A=Ut),(Ht.equals(I)===!1||le!==P)&&(i.blendColor(Ht.r,Ht.g,Ht.b,le),I.copy(Ht),P=le),m=O,S=!1}function B(O,lt){O.side===Be?vt(i.CULL_FACE):it(i.CULL_FACE);let gt=O.side===ke;lt&&(gt=!gt),L(gt),O.blending===Yi&&O.transparent===!1?st(ci):st(O.blending,O.blendEquation,O.blendSrc,O.blendDst,O.blendEquationAlpha,O.blendSrcAlpha,O.blendDstAlpha,O.blendColor,O.blendAlpha,O.premultipliedAlpha),o.setFunc(O.depthFunc),o.setTest(O.depthTest),o.setMask(O.depthWrite),r.setMask(O.colorWrite);let wt=O.stencilWrite;a.setTest(wt),wt&&(a.setMask(O.stencilWriteMask),a.setFunc(O.stencilFunc,O.stencilRef,O.stencilFuncMask),a.setOp(O.stencilFail,O.stencilZFail,O.stencilZPass)),j(O.polygonOffset,O.polygonOffsetFactor,O.polygonOffsetUnits),O.alphaToCoverage===!0?it(i.SAMPLE_ALPHA_TO_COVERAGE):vt(i.SAMPLE_ALPHA_TO_COVERAGE)}function L(O){M!==O&&(O?i.frontFace(i.CW):i.frontFace(i.CCW),M=O)}function N(O){O!==Bu?(it(i.CULL_FACE),O!==T&&(O===Vl?i.cullFace(i.BACK):O===Ou?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):vt(i.CULL_FACE),T=O}function Q(O){O!==R&&(W&&i.lineWidth(O),R=O)}function j(O,lt,gt){O?(it(i.POLYGON_OFFSET_FILL),(z!==lt||F!==gt)&&(i.polygonOffset(lt,gt),z=lt,F=gt)):vt(i.POLYGON_OFFSET_FILL)}function rt(O){O?it(i.SCISSOR_TEST):vt(i.SCISSOR_TEST)}function yt(O){O===void 0&&(O=i.TEXTURE0+G-1),nt!==O&&(i.activeTexture(O),nt=O)}function Rt(O,lt,gt){gt===void 0&&(nt===null?gt=i.TEXTURE0+G-1:gt=nt);let wt=at[gt];wt===void 0&&(wt={type:void 0,texture:void 0},at[gt]=wt),(wt.type!==O||wt.texture!==lt)&&(nt!==gt&&(i.activeTexture(gt),nt=gt),i.bindTexture(O,lt||K[O]),wt.type=O,wt.texture=lt)}function C(){let O=at[nt];O!==void 0&&O.type!==void 0&&(i.bindTexture(O.type,null),O.type=void 0,O.texture=void 0)}function b(){try{i.compressedTexImage2D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function k(){try{i.compressedTexImage3D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Y(){try{i.texSubImage2D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function et(){try{i.texSubImage3D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function $(){try{i.compressedTexSubImage2D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Pt(){try{i.compressedTexSubImage3D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function ut(){try{i.texStorage2D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Ct(){try{i.texStorage3D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function bt(){try{i.texImage2D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function ot(){try{i.texImage3D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function mt(O){Dt.equals(O)===!1&&(i.scissor(O.x,O.y,O.z,O.w),Dt.copy(O))}function Tt(O){qt.equals(O)===!1&&(i.viewport(O.x,O.y,O.z,O.w),qt.copy(O))}function St(O,lt){let gt=l.get(lt);gt===void 0&&(gt=new WeakMap,l.set(lt,gt));let wt=gt.get(O);wt===void 0&&(wt=i.getUniformBlockIndex(lt,O.name),gt.set(O,wt))}function pt(O,lt){let wt=l.get(lt).get(O);c.get(lt)!==wt&&(i.uniformBlockBinding(lt,wt,O.__bindingPointIndex),c.set(lt,wt))}function kt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},nt=null,at={},u={},f=new WeakMap,d=[],g=null,x=!1,m=null,p=null,_=null,y=null,v=null,E=null,A=null,I=new zt(0,0,0),P=0,S=!1,M=null,T=null,R=null,z=null,F=null,Dt.set(0,0,i.canvas.width,i.canvas.height),qt.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:it,disable:vt,bindFramebuffer:Lt,drawBuffers:Et,useProgram:Jt,setBlending:st,setMaterial:B,setFlipSided:L,setCullFace:N,setLineWidth:Q,setPolygonOffset:j,setScissorTest:rt,activeTexture:yt,bindTexture:Rt,unbindTexture:C,compressedTexImage2D:b,compressedTexImage3D:k,texImage2D:bt,texImage3D:ot,updateUBOMapping:St,uniformBlockBinding:pt,texStorage2D:ut,texStorage3D:Ct,texSubImage2D:Y,texSubImage3D:et,compressedTexSubImage2D:$,compressedTexSubImage3D:Pt,scissor:mt,viewport:Tt,reset:kt}}function Pv(i,t,e,n,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new ft,h=new WeakMap,u,f=new WeakMap,d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(C,b){return d?new OffscreenCanvas(C,b):Gs("canvas")}function x(C,b,k){let Y=1,et=Rt(C);if((et.width>k||et.height>k)&&(Y=k/Math.max(et.width,et.height)),Y<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){let $=Math.floor(Y*et.width),Pt=Math.floor(Y*et.height);u===void 0&&(u=g($,Pt));let ut=b?g($,Pt):u;return ut.width=$,ut.height=Pt,ut.getContext("2d").drawImage(C,0,0,$,Pt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+et.width+"x"+et.height+") to ("+$+"x"+Pt+")."),ut}else return"data"in C&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+et.width+"x"+et.height+")."),C;return C}function m(C){return C.generateMipmaps}function p(C){i.generateMipmap(C)}function _(C){return C.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?i.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function y(C,b,k,Y,et=!1){if(C!==null){if(i[C]!==void 0)return i[C];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let $=b;if(b===i.RED&&(k===i.FLOAT&&($=i.R32F),k===i.HALF_FLOAT&&($=i.R16F),k===i.UNSIGNED_BYTE&&($=i.R8)),b===i.RED_INTEGER&&(k===i.UNSIGNED_BYTE&&($=i.R8UI),k===i.UNSIGNED_SHORT&&($=i.R16UI),k===i.UNSIGNED_INT&&($=i.R32UI),k===i.BYTE&&($=i.R8I),k===i.SHORT&&($=i.R16I),k===i.INT&&($=i.R32I)),b===i.RG&&(k===i.FLOAT&&($=i.RG32F),k===i.HALF_FLOAT&&($=i.RG16F),k===i.UNSIGNED_BYTE&&($=i.RG8)),b===i.RG_INTEGER&&(k===i.UNSIGNED_BYTE&&($=i.RG8UI),k===i.UNSIGNED_SHORT&&($=i.RG16UI),k===i.UNSIGNED_INT&&($=i.RG32UI),k===i.BYTE&&($=i.RG8I),k===i.SHORT&&($=i.RG16I),k===i.INT&&($=i.RG32I)),b===i.RGB_INTEGER&&(k===i.UNSIGNED_BYTE&&($=i.RGB8UI),k===i.UNSIGNED_SHORT&&($=i.RGB16UI),k===i.UNSIGNED_INT&&($=i.RGB32UI),k===i.BYTE&&($=i.RGB8I),k===i.SHORT&&($=i.RGB16I),k===i.INT&&($=i.RGB32I)),b===i.RGBA_INTEGER&&(k===i.UNSIGNED_BYTE&&($=i.RGBA8UI),k===i.UNSIGNED_SHORT&&($=i.RGBA16UI),k===i.UNSIGNED_INT&&($=i.RGBA32UI),k===i.BYTE&&($=i.RGBA8I),k===i.SHORT&&($=i.RGBA16I),k===i.INT&&($=i.RGBA32I)),b===i.RGB&&(k===i.UNSIGNED_INT_5_9_9_9_REV&&($=i.RGB9_E5),k===i.UNSIGNED_INT_10F_11F_11F_REV&&($=i.R11F_G11F_B10F)),b===i.RGBA){let Pt=et?Rr:ee.getTransfer(Y);k===i.FLOAT&&($=i.RGBA32F),k===i.HALF_FLOAT&&($=i.RGBA16F),k===i.UNSIGNED_BYTE&&($=Pt===ae?i.SRGB8_ALPHA8:i.RGBA8),k===i.UNSIGNED_SHORT_4_4_4_4&&($=i.RGBA4),k===i.UNSIGNED_SHORT_5_5_5_1&&($=i.RGB5_A1)}return($===i.R16F||$===i.R32F||$===i.RG16F||$===i.RG32F||$===i.RGBA16F||$===i.RGBA32F)&&t.get("EXT_color_buffer_float"),$}function v(C,b){let k;return C?b===null||b===Yn||b===tr?k=i.DEPTH24_STENCIL8:b===Fn?k=i.DEPTH32F_STENCIL8:b===js&&(k=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):b===null||b===Yn||b===tr?k=i.DEPTH_COMPONENT24:b===Fn?k=i.DEPTH_COMPONENT32F:b===js&&(k=i.DEPTH_COMPONENT16),k}function E(C,b){return m(C)===!0||C.isFramebufferTexture&&C.minFilter!==rn&&C.minFilter!==We?Math.log2(Math.max(b.width,b.height))+1:C.mipmaps!==void 0&&C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?b.mipmaps.length:1}function A(C){let b=C.target;b.removeEventListener("dispose",A),P(b),b.isVideoTexture&&h.delete(b)}function I(C){let b=C.target;b.removeEventListener("dispose",I),M(b)}function P(C){let b=n.get(C);if(b.__webglInit===void 0)return;let k=C.source,Y=f.get(k);if(Y){let et=Y[b.__cacheKey];et.usedTimes--,et.usedTimes===0&&S(C),Object.keys(Y).length===0&&f.delete(k)}n.remove(C)}function S(C){let b=n.get(C);i.deleteTexture(b.__webglTexture);let k=C.source,Y=f.get(k);delete Y[b.__cacheKey],o.memory.textures--}function M(C){let b=n.get(C);if(C.depthTexture&&(C.depthTexture.dispose(),n.remove(C.depthTexture)),C.isWebGLCubeRenderTarget)for(let Y=0;Y<6;Y++){if(Array.isArray(b.__webglFramebuffer[Y]))for(let et=0;et<b.__webglFramebuffer[Y].length;et++)i.deleteFramebuffer(b.__webglFramebuffer[Y][et]);else i.deleteFramebuffer(b.__webglFramebuffer[Y]);b.__webglDepthbuffer&&i.deleteRenderbuffer(b.__webglDepthbuffer[Y])}else{if(Array.isArray(b.__webglFramebuffer))for(let Y=0;Y<b.__webglFramebuffer.length;Y++)i.deleteFramebuffer(b.__webglFramebuffer[Y]);else i.deleteFramebuffer(b.__webglFramebuffer);if(b.__webglDepthbuffer&&i.deleteRenderbuffer(b.__webglDepthbuffer),b.__webglMultisampledFramebuffer&&i.deleteFramebuffer(b.__webglMultisampledFramebuffer),b.__webglColorRenderbuffer)for(let Y=0;Y<b.__webglColorRenderbuffer.length;Y++)b.__webglColorRenderbuffer[Y]&&i.deleteRenderbuffer(b.__webglColorRenderbuffer[Y]);b.__webglDepthRenderbuffer&&i.deleteRenderbuffer(b.__webglDepthRenderbuffer)}let k=C.textures;for(let Y=0,et=k.length;Y<et;Y++){let $=n.get(k[Y]);$.__webglTexture&&(i.deleteTexture($.__webglTexture),o.memory.textures--),n.remove(k[Y])}n.remove(C)}let T=0;function R(){T=0}function z(){let C=T;return C>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+C+" texture units while this GPU supports only "+s.maxTextures),T+=1,C}function F(C){let b=[];return b.push(C.wrapS),b.push(C.wrapT),b.push(C.wrapR||0),b.push(C.magFilter),b.push(C.minFilter),b.push(C.anisotropy),b.push(C.internalFormat),b.push(C.format),b.push(C.type),b.push(C.generateMipmaps),b.push(C.premultiplyAlpha),b.push(C.flipY),b.push(C.unpackAlignment),b.push(C.colorSpace),b.join()}function G(C,b){let k=n.get(C);if(C.isVideoTexture&&rt(C),C.isRenderTargetTexture===!1&&C.isExternalTexture!==!0&&C.version>0&&k.__version!==C.version){let Y=C.image;if(Y===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(Y.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{K(k,C,b);return}}else C.isExternalTexture&&(k.__webglTexture=C.sourceTexture?C.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,k.__webglTexture,i.TEXTURE0+b)}function W(C,b){let k=n.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&k.__version!==C.version){K(k,C,b);return}e.bindTexture(i.TEXTURE_2D_ARRAY,k.__webglTexture,i.TEXTURE0+b)}function q(C,b){let k=n.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&k.__version!==C.version){K(k,C,b);return}e.bindTexture(i.TEXTURE_3D,k.__webglTexture,i.TEXTURE0+b)}function X(C,b){let k=n.get(C);if(C.version>0&&k.__version!==C.version){it(k,C,b);return}e.bindTexture(i.TEXTURE_CUBE_MAP,k.__webglTexture,i.TEXTURE0+b)}let nt={[Hn]:i.REPEAT,[wi]:i.CLAMP_TO_EDGE,[zs]:i.MIRRORED_REPEAT},at={[rn]:i.NEAREST,[df]:i.NEAREST_MIPMAP_NEAREST,[ro]:i.NEAREST_MIPMAP_LINEAR,[We]:i.LINEAR,[ka]:i.LINEAR_MIPMAP_NEAREST,[qn]:i.LINEAR_MIPMAP_LINEAR},dt={[xf]:i.NEVER,[Sf]:i.ALWAYS,[_f]:i.LESS,[ih]:i.LEQUAL,[vf]:i.EQUAL,[Mf]:i.GEQUAL,[yf]:i.GREATER,[bf]:i.NOTEQUAL};function At(C,b){if(b.type===Fn&&t.has("OES_texture_float_linear")===!1&&(b.magFilter===We||b.magFilter===ka||b.magFilter===ro||b.magFilter===qn||b.minFilter===We||b.minFilter===ka||b.minFilter===ro||b.minFilter===qn)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(C,i.TEXTURE_WRAP_S,nt[b.wrapS]),i.texParameteri(C,i.TEXTURE_WRAP_T,nt[b.wrapT]),(C===i.TEXTURE_3D||C===i.TEXTURE_2D_ARRAY)&&i.texParameteri(C,i.TEXTURE_WRAP_R,nt[b.wrapR]),i.texParameteri(C,i.TEXTURE_MAG_FILTER,at[b.magFilter]),i.texParameteri(C,i.TEXTURE_MIN_FILTER,at[b.minFilter]),b.compareFunction&&(i.texParameteri(C,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(C,i.TEXTURE_COMPARE_FUNC,dt[b.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===rn||b.minFilter!==ro&&b.minFilter!==qn||b.type===Fn&&t.has("OES_texture_float_linear")===!1)return;if(b.anisotropy>1||n.get(b).__currentAnisotropy){let k=t.get("EXT_texture_filter_anisotropic");i.texParameterf(C,k.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,s.getMaxAnisotropy())),n.get(b).__currentAnisotropy=b.anisotropy}}}function Dt(C,b){let k=!1;C.__webglInit===void 0&&(C.__webglInit=!0,b.addEventListener("dispose",A));let Y=b.source,et=f.get(Y);et===void 0&&(et={},f.set(Y,et));let $=F(b);if($!==C.__cacheKey){et[$]===void 0&&(et[$]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,k=!0),et[$].usedTimes++;let Pt=et[C.__cacheKey];Pt!==void 0&&(et[C.__cacheKey].usedTimes--,Pt.usedTimes===0&&S(b)),C.__cacheKey=$,C.__webglTexture=et[$].texture}return k}function qt(C,b,k){return Math.floor(Math.floor(C/k)/b)}function Gt(C,b,k,Y){let $=C.updateRanges;if($.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,b.width,b.height,k,Y,b.data);else{$.sort((ot,mt)=>ot.start-mt.start);let Pt=0;for(let ot=1;ot<$.length;ot++){let mt=$[Pt],Tt=$[ot],St=mt.start+mt.count,pt=qt(Tt.start,b.width,4),kt=qt(mt.start,b.width,4);Tt.start<=St+1&&pt===kt&&qt(Tt.start+Tt.count-1,b.width,4)===pt?mt.count=Math.max(mt.count,Tt.start+Tt.count-mt.start):(++Pt,$[Pt]=Tt)}$.length=Pt+1;let ut=i.getParameter(i.UNPACK_ROW_LENGTH),Ct=i.getParameter(i.UNPACK_SKIP_PIXELS),bt=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,b.width);for(let ot=0,mt=$.length;ot<mt;ot++){let Tt=$[ot],St=Math.floor(Tt.start/4),pt=Math.ceil(Tt.count/4),kt=St%b.width,O=Math.floor(St/b.width),lt=pt,gt=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,kt),i.pixelStorei(i.UNPACK_SKIP_ROWS,O),e.texSubImage2D(i.TEXTURE_2D,0,kt,O,lt,gt,k,Y,b.data)}C.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,ut),i.pixelStorei(i.UNPACK_SKIP_PIXELS,Ct),i.pixelStorei(i.UNPACK_SKIP_ROWS,bt)}}function K(C,b,k){let Y=i.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(Y=i.TEXTURE_2D_ARRAY),b.isData3DTexture&&(Y=i.TEXTURE_3D);let et=Dt(C,b),$=b.source;e.bindTexture(Y,C.__webglTexture,i.TEXTURE0+k);let Pt=n.get($);if($.version!==Pt.__version||et===!0){e.activeTexture(i.TEXTURE0+k);let ut=ee.getPrimaries(ee.workingColorSpace),Ct=b.colorSpace===hi?null:ee.getPrimaries(b.colorSpace),bt=b.colorSpace===hi||ut===Ct?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,b.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,b.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,bt);let ot=x(b.image,!1,s.maxTextureSize);ot=yt(b,ot);let mt=r.convert(b.format,b.colorSpace),Tt=r.convert(b.type),St=y(b.internalFormat,mt,Tt,b.colorSpace,b.isVideoTexture);At(Y,b);let pt,kt=b.mipmaps,O=b.isVideoTexture!==!0,lt=Pt.__version===void 0||et===!0,gt=$.dataReady,wt=E(b,ot);if(b.isDepthTexture)St=v(b.format===er,b.type),lt&&(O?e.texStorage2D(i.TEXTURE_2D,1,St,ot.width,ot.height):e.texImage2D(i.TEXTURE_2D,0,St,ot.width,ot.height,0,mt,Tt,null));else if(b.isDataTexture)if(kt.length>0){O&&lt&&e.texStorage2D(i.TEXTURE_2D,wt,St,kt[0].width,kt[0].height);for(let ct=0,tt=kt.length;ct<tt;ct++)pt=kt[ct],O?gt&&e.texSubImage2D(i.TEXTURE_2D,ct,0,0,pt.width,pt.height,mt,Tt,pt.data):e.texImage2D(i.TEXTURE_2D,ct,St,pt.width,pt.height,0,mt,Tt,pt.data);b.generateMipmaps=!1}else O?(lt&&e.texStorage2D(i.TEXTURE_2D,wt,St,ot.width,ot.height),gt&&Gt(b,ot,mt,Tt)):e.texImage2D(i.TEXTURE_2D,0,St,ot.width,ot.height,0,mt,Tt,ot.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){O&&lt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,wt,St,kt[0].width,kt[0].height,ot.depth);for(let ct=0,tt=kt.length;ct<tt;ct++)if(pt=kt[ct],b.format!==Tn)if(mt!==null)if(O){if(gt)if(b.layerUpdates.size>0){let Ut=uh(pt.width,pt.height,b.format,b.type);for(let Ht of b.layerUpdates){let le=pt.data.subarray(Ht*Ut/pt.data.BYTES_PER_ELEMENT,(Ht+1)*Ut/pt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ct,0,0,Ht,pt.width,pt.height,1,mt,le)}b.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ct,0,0,0,pt.width,pt.height,ot.depth,mt,pt.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ct,St,pt.width,pt.height,ot.depth,0,pt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else O?gt&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,ct,0,0,0,pt.width,pt.height,ot.depth,mt,Tt,pt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,ct,St,pt.width,pt.height,ot.depth,0,mt,Tt,pt.data)}else{O&&lt&&e.texStorage2D(i.TEXTURE_2D,wt,St,kt[0].width,kt[0].height);for(let ct=0,tt=kt.length;ct<tt;ct++)pt=kt[ct],b.format!==Tn?mt!==null?O?gt&&e.compressedTexSubImage2D(i.TEXTURE_2D,ct,0,0,pt.width,pt.height,mt,pt.data):e.compressedTexImage2D(i.TEXTURE_2D,ct,St,pt.width,pt.height,0,pt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):O?gt&&e.texSubImage2D(i.TEXTURE_2D,ct,0,0,pt.width,pt.height,mt,Tt,pt.data):e.texImage2D(i.TEXTURE_2D,ct,St,pt.width,pt.height,0,mt,Tt,pt.data)}else if(b.isDataArrayTexture)if(O){if(lt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,wt,St,ot.width,ot.height,ot.depth),gt)if(b.layerUpdates.size>0){let ct=uh(ot.width,ot.height,b.format,b.type);for(let tt of b.layerUpdates){let Ut=ot.data.subarray(tt*ct/ot.data.BYTES_PER_ELEMENT,(tt+1)*ct/ot.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,tt,ot.width,ot.height,1,mt,Tt,Ut)}b.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ot.width,ot.height,ot.depth,mt,Tt,ot.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,St,ot.width,ot.height,ot.depth,0,mt,Tt,ot.data);else if(b.isData3DTexture)O?(lt&&e.texStorage3D(i.TEXTURE_3D,wt,St,ot.width,ot.height,ot.depth),gt&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ot.width,ot.height,ot.depth,mt,Tt,ot.data)):e.texImage3D(i.TEXTURE_3D,0,St,ot.width,ot.height,ot.depth,0,mt,Tt,ot.data);else if(b.isFramebufferTexture){if(lt)if(O)e.texStorage2D(i.TEXTURE_2D,wt,St,ot.width,ot.height);else{let ct=ot.width,tt=ot.height;for(let Ut=0;Ut<wt;Ut++)e.texImage2D(i.TEXTURE_2D,Ut,St,ct,tt,0,mt,Tt,null),ct>>=1,tt>>=1}}else if(kt.length>0){if(O&&lt){let ct=Rt(kt[0]);e.texStorage2D(i.TEXTURE_2D,wt,St,ct.width,ct.height)}for(let ct=0,tt=kt.length;ct<tt;ct++)pt=kt[ct],O?gt&&e.texSubImage2D(i.TEXTURE_2D,ct,0,0,mt,Tt,pt):e.texImage2D(i.TEXTURE_2D,ct,St,mt,Tt,pt);b.generateMipmaps=!1}else if(O){if(lt){let ct=Rt(ot);e.texStorage2D(i.TEXTURE_2D,wt,St,ct.width,ct.height)}gt&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,mt,Tt,ot)}else e.texImage2D(i.TEXTURE_2D,0,St,mt,Tt,ot);m(b)&&p(Y),Pt.__version=$.version,b.onUpdate&&b.onUpdate(b)}C.__version=b.version}function it(C,b,k){if(b.image.length!==6)return;let Y=Dt(C,b),et=b.source;e.bindTexture(i.TEXTURE_CUBE_MAP,C.__webglTexture,i.TEXTURE0+k);let $=n.get(et);if(et.version!==$.__version||Y===!0){e.activeTexture(i.TEXTURE0+k);let Pt=ee.getPrimaries(ee.workingColorSpace),ut=b.colorSpace===hi?null:ee.getPrimaries(b.colorSpace),Ct=b.colorSpace===hi||Pt===ut?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,b.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,b.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ct);let bt=b.isCompressedTexture||b.image[0].isCompressedTexture,ot=b.image[0]&&b.image[0].isDataTexture,mt=[];for(let tt=0;tt<6;tt++)!bt&&!ot?mt[tt]=x(b.image[tt],!0,s.maxCubemapSize):mt[tt]=ot?b.image[tt].image:b.image[tt],mt[tt]=yt(b,mt[tt]);let Tt=mt[0],St=r.convert(b.format,b.colorSpace),pt=r.convert(b.type),kt=y(b.internalFormat,St,pt,b.colorSpace),O=b.isVideoTexture!==!0,lt=$.__version===void 0||Y===!0,gt=et.dataReady,wt=E(b,Tt);At(i.TEXTURE_CUBE_MAP,b);let ct;if(bt){O&&lt&&e.texStorage2D(i.TEXTURE_CUBE_MAP,wt,kt,Tt.width,Tt.height);for(let tt=0;tt<6;tt++){ct=mt[tt].mipmaps;for(let Ut=0;Ut<ct.length;Ut++){let Ht=ct[Ut];b.format!==Tn?St!==null?O?gt&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+tt,Ut,0,0,Ht.width,Ht.height,St,Ht.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+tt,Ut,kt,Ht.width,Ht.height,0,Ht.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):O?gt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+tt,Ut,0,0,Ht.width,Ht.height,St,pt,Ht.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+tt,Ut,kt,Ht.width,Ht.height,0,St,pt,Ht.data)}}}else{if(ct=b.mipmaps,O&&lt){ct.length>0&&wt++;let tt=Rt(mt[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,wt,kt,tt.width,tt.height)}for(let tt=0;tt<6;tt++)if(ot){O?gt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+tt,0,0,0,mt[tt].width,mt[tt].height,St,pt,mt[tt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+tt,0,kt,mt[tt].width,mt[tt].height,0,St,pt,mt[tt].data);for(let Ut=0;Ut<ct.length;Ut++){let le=ct[Ut].image[tt].image;O?gt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+tt,Ut+1,0,0,le.width,le.height,St,pt,le.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+tt,Ut+1,kt,le.width,le.height,0,St,pt,le.data)}}else{O?gt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+tt,0,0,0,St,pt,mt[tt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+tt,0,kt,St,pt,mt[tt]);for(let Ut=0;Ut<ct.length;Ut++){let Ht=ct[Ut];O?gt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+tt,Ut+1,0,0,St,pt,Ht.image[tt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+tt,Ut+1,kt,St,pt,Ht.image[tt])}}}m(b)&&p(i.TEXTURE_CUBE_MAP),$.__version=et.version,b.onUpdate&&b.onUpdate(b)}C.__version=b.version}function vt(C,b,k,Y,et,$){let Pt=r.convert(k.format,k.colorSpace),ut=r.convert(k.type),Ct=y(k.internalFormat,Pt,ut,k.colorSpace),bt=n.get(b),ot=n.get(k);if(ot.__renderTarget=b,!bt.__hasExternalTextures){let mt=Math.max(1,b.width>>$),Tt=Math.max(1,b.height>>$);et===i.TEXTURE_3D||et===i.TEXTURE_2D_ARRAY?e.texImage3D(et,$,Ct,mt,Tt,b.depth,0,Pt,ut,null):e.texImage2D(et,$,Ct,mt,Tt,0,Pt,ut,null)}e.bindFramebuffer(i.FRAMEBUFFER,C),j(b)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Y,et,ot.__webglTexture,0,Q(b)):(et===i.TEXTURE_2D||et>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&et<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,Y,et,ot.__webglTexture,$),e.bindFramebuffer(i.FRAMEBUFFER,null)}function Lt(C,b,k){if(i.bindRenderbuffer(i.RENDERBUFFER,C),b.depthBuffer){let Y=b.depthTexture,et=Y&&Y.isDepthTexture?Y.type:null,$=v(b.stencilBuffer,et),Pt=b.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ut=Q(b);j(b)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ut,$,b.width,b.height):k?i.renderbufferStorageMultisample(i.RENDERBUFFER,ut,$,b.width,b.height):i.renderbufferStorage(i.RENDERBUFFER,$,b.width,b.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Pt,i.RENDERBUFFER,C)}else{let Y=b.textures;for(let et=0;et<Y.length;et++){let $=Y[et],Pt=r.convert($.format,$.colorSpace),ut=r.convert($.type),Ct=y($.internalFormat,Pt,ut,$.colorSpace),bt=Q(b);k&&j(b)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,bt,Ct,b.width,b.height):j(b)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,bt,Ct,b.width,b.height):i.renderbufferStorage(i.RENDERBUFFER,Ct,b.width,b.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Et(C,b){if(b&&b.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,C),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let Y=n.get(b.depthTexture);Y.__renderTarget=b,(!Y.__webglTexture||b.depthTexture.image.width!==b.width||b.depthTexture.image.height!==b.height)&&(b.depthTexture.image.width=b.width,b.depthTexture.image.height=b.height,b.depthTexture.needsUpdate=!0),G(b.depthTexture,0);let et=Y.__webglTexture,$=Q(b);if(b.depthTexture.format===ks)j(b)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,et,0,$):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,et,0);else if(b.depthTexture.format===er)j(b)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,et,0,$):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,et,0);else throw new Error("Unknown depthTexture format")}function Jt(C){let b=n.get(C),k=C.isWebGLCubeRenderTarget===!0;if(b.__boundDepthTexture!==C.depthTexture){let Y=C.depthTexture;if(b.__depthDisposeCallback&&b.__depthDisposeCallback(),Y){let et=()=>{delete b.__boundDepthTexture,delete b.__depthDisposeCallback,Y.removeEventListener("dispose",et)};Y.addEventListener("dispose",et),b.__depthDisposeCallback=et}b.__boundDepthTexture=Y}if(C.depthTexture&&!b.__autoAllocateDepthBuffer){if(k)throw new Error("target.depthTexture not supported in Cube render targets");let Y=C.texture.mipmaps;Y&&Y.length>0?Et(b.__webglFramebuffer[0],C):Et(b.__webglFramebuffer,C)}else if(k){b.__webglDepthbuffer=[];for(let Y=0;Y<6;Y++)if(e.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer[Y]),b.__webglDepthbuffer[Y]===void 0)b.__webglDepthbuffer[Y]=i.createRenderbuffer(),Lt(b.__webglDepthbuffer[Y],C,!1);else{let et=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,$=b.__webglDepthbuffer[Y];i.bindRenderbuffer(i.RENDERBUFFER,$),i.framebufferRenderbuffer(i.FRAMEBUFFER,et,i.RENDERBUFFER,$)}}else{let Y=C.texture.mipmaps;if(Y&&Y.length>0?e.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer===void 0)b.__webglDepthbuffer=i.createRenderbuffer(),Lt(b.__webglDepthbuffer,C,!1);else{let et=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,$=b.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,$),i.framebufferRenderbuffer(i.FRAMEBUFFER,et,i.RENDERBUFFER,$)}}e.bindFramebuffer(i.FRAMEBUFFER,null)}function re(C,b,k){let Y=n.get(C);b!==void 0&&vt(Y.__webglFramebuffer,C,C.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),k!==void 0&&Jt(C)}function U(C){let b=C.texture,k=n.get(C),Y=n.get(b);C.addEventListener("dispose",I);let et=C.textures,$=C.isWebGLCubeRenderTarget===!0,Pt=et.length>1;if(Pt||(Y.__webglTexture===void 0&&(Y.__webglTexture=i.createTexture()),Y.__version=b.version,o.memory.textures++),$){k.__webglFramebuffer=[];for(let ut=0;ut<6;ut++)if(b.mipmaps&&b.mipmaps.length>0){k.__webglFramebuffer[ut]=[];for(let Ct=0;Ct<b.mipmaps.length;Ct++)k.__webglFramebuffer[ut][Ct]=i.createFramebuffer()}else k.__webglFramebuffer[ut]=i.createFramebuffer()}else{if(b.mipmaps&&b.mipmaps.length>0){k.__webglFramebuffer=[];for(let ut=0;ut<b.mipmaps.length;ut++)k.__webglFramebuffer[ut]=i.createFramebuffer()}else k.__webglFramebuffer=i.createFramebuffer();if(Pt)for(let ut=0,Ct=et.length;ut<Ct;ut++){let bt=n.get(et[ut]);bt.__webglTexture===void 0&&(bt.__webglTexture=i.createTexture(),o.memory.textures++)}if(C.samples>0&&j(C)===!1){k.__webglMultisampledFramebuffer=i.createFramebuffer(),k.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,k.__webglMultisampledFramebuffer);for(let ut=0;ut<et.length;ut++){let Ct=et[ut];k.__webglColorRenderbuffer[ut]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,k.__webglColorRenderbuffer[ut]);let bt=r.convert(Ct.format,Ct.colorSpace),ot=r.convert(Ct.type),mt=y(Ct.internalFormat,bt,ot,Ct.colorSpace,C.isXRRenderTarget===!0),Tt=Q(C);i.renderbufferStorageMultisample(i.RENDERBUFFER,Tt,mt,C.width,C.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ut,i.RENDERBUFFER,k.__webglColorRenderbuffer[ut])}i.bindRenderbuffer(i.RENDERBUFFER,null),C.depthBuffer&&(k.__webglDepthRenderbuffer=i.createRenderbuffer(),Lt(k.__webglDepthRenderbuffer,C,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if($){e.bindTexture(i.TEXTURE_CUBE_MAP,Y.__webglTexture),At(i.TEXTURE_CUBE_MAP,b);for(let ut=0;ut<6;ut++)if(b.mipmaps&&b.mipmaps.length>0)for(let Ct=0;Ct<b.mipmaps.length;Ct++)vt(k.__webglFramebuffer[ut][Ct],C,b,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ut,Ct);else vt(k.__webglFramebuffer[ut],C,b,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ut,0);m(b)&&p(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Pt){for(let ut=0,Ct=et.length;ut<Ct;ut++){let bt=et[ut],ot=n.get(bt),mt=i.TEXTURE_2D;(C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(mt=C.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(mt,ot.__webglTexture),At(mt,bt),vt(k.__webglFramebuffer,C,bt,i.COLOR_ATTACHMENT0+ut,mt,0),m(bt)&&p(mt)}e.unbindTexture()}else{let ut=i.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(ut=C.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(ut,Y.__webglTexture),At(ut,b),b.mipmaps&&b.mipmaps.length>0)for(let Ct=0;Ct<b.mipmaps.length;Ct++)vt(k.__webglFramebuffer[Ct],C,b,i.COLOR_ATTACHMENT0,ut,Ct);else vt(k.__webglFramebuffer,C,b,i.COLOR_ATTACHMENT0,ut,0);m(b)&&p(ut),e.unbindTexture()}C.depthBuffer&&Jt(C)}function st(C){let b=C.textures;for(let k=0,Y=b.length;k<Y;k++){let et=b[k];if(m(et)){let $=_(C),Pt=n.get(et).__webglTexture;e.bindTexture($,Pt),p($),e.unbindTexture()}}}let B=[],L=[];function N(C){if(C.samples>0){if(j(C)===!1){let b=C.textures,k=C.width,Y=C.height,et=i.COLOR_BUFFER_BIT,$=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Pt=n.get(C),ut=b.length>1;if(ut)for(let bt=0;bt<b.length;bt++)e.bindFramebuffer(i.FRAMEBUFFER,Pt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+bt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,Pt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+bt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,Pt.__webglMultisampledFramebuffer);let Ct=C.texture.mipmaps;Ct&&Ct.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Pt.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Pt.__webglFramebuffer);for(let bt=0;bt<b.length;bt++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(et|=i.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(et|=i.STENCIL_BUFFER_BIT)),ut){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Pt.__webglColorRenderbuffer[bt]);let ot=n.get(b[bt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,ot,0)}i.blitFramebuffer(0,0,k,Y,0,0,k,Y,et,i.NEAREST),c===!0&&(B.length=0,L.length=0,B.push(i.COLOR_ATTACHMENT0+bt),C.depthBuffer&&C.resolveDepthBuffer===!1&&(B.push($),L.push($),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,L)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,B))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),ut)for(let bt=0;bt<b.length;bt++){e.bindFramebuffer(i.FRAMEBUFFER,Pt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+bt,i.RENDERBUFFER,Pt.__webglColorRenderbuffer[bt]);let ot=n.get(b[bt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,Pt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+bt,i.TEXTURE_2D,ot,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Pt.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.resolveDepthBuffer===!1&&c){let b=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[b])}}}function Q(C){return Math.min(s.maxSamples,C.samples)}function j(C){let b=n.get(C);return C.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function rt(C){let b=o.render.frame;h.get(C)!==b&&(h.set(C,b),C.update())}function yt(C,b){let k=C.colorSpace,Y=C.format,et=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||k!==Ji&&k!==hi&&(ee.getTransfer(k)===ae?(Y!==Tn||et!==Un)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",k)),b}function Rt(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(l.width=C.naturalWidth||C.width,l.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(l.width=C.displayWidth,l.height=C.displayHeight):(l.width=C.width,l.height=C.height),l}this.allocateTextureUnit=z,this.resetTextureUnits=R,this.setTexture2D=G,this.setTexture2DArray=W,this.setTexture3D=q,this.setTextureCube=X,this.rebindTextures=re,this.setupRenderTarget=U,this.updateRenderTargetMipmap=st,this.updateMultisampleRenderTarget=N,this.setupDepthRenderbuffer=Jt,this.setupFrameBufferTexture=vt,this.useMultisampledRTT=j}function Dv(i,t){function e(n,s=hi){let r,o=ee.getTransfer(s);if(n===Un)return i.UNSIGNED_BYTE;if(n===Va)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Ha)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Kl)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===jl)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Jl)return i.BYTE;if(n===$l)return i.SHORT;if(n===js)return i.UNSIGNED_SHORT;if(n===Ga)return i.INT;if(n===Yn)return i.UNSIGNED_INT;if(n===Fn)return i.FLOAT;if(n===Qs)return i.HALF_FLOAT;if(n===Ql)return i.ALPHA;if(n===th)return i.RGB;if(n===Tn)return i.RGBA;if(n===ks)return i.DEPTH_COMPONENT;if(n===er)return i.DEPTH_STENCIL;if(n===Di)return i.RED;if(n===Wa)return i.RED_INTEGER;if(n===eh)return i.RG;if(n===Xa)return i.RG_INTEGER;if(n===qa)return i.RGBA_INTEGER;if(n===oo||n===ao||n===co||n===lo)if(o===ae)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===oo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===ao)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===co)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===lo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===oo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===ao)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===co)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===lo)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Ya||n===Za||n===Ja||n===$a)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Ya)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Za)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Ja)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===$a)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Ka||n===ja||n===Qa)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Ka||n===ja)return o===ae?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Qa)return o===ae?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===tc||n===ec||n===nc||n===ic||n===sc||n===rc||n===oc||n===ac||n===cc||n===lc||n===hc||n===uc||n===fc||n===dc)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===tc)return o===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===ec)return o===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===nc)return o===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===ic)return o===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===sc)return o===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===rc)return o===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===oc)return o===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===ac)return o===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===cc)return o===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===lc)return o===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===hc)return o===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===uc)return o===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===fc)return o===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===dc)return o===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===pc||n===mc||n===gc)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===pc)return o===ae?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===mc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===gc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===xc||n===_c||n===vc||n===yc)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===xc)return r.COMPRESSED_RED_RGTC1_EXT;if(n===_c)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===vc)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===yc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===tr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var Lv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Uv=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,Th=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new Or(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new be({vertexShader:Lv,fragmentShader:Uv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Zt(new Ie(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},wh=class extends oi{constructor(t,e){super();let n=this,s=null,r=1,o=null,a="local-floor",c=1,l=null,h=null,u=null,f=null,d=null,g=null,x=typeof XRWebGLBinding<"u",m=new Th,p={},_=e.getContextAttributes(),y=null,v=null,E=[],A=[],I=new ft,P=null,S=new Ee;S.viewport=new ne;let M=new Ee;M.viewport=new ne;let T=[S,M],R=new Ca,z=null,F=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(K){let it=E[K];return it===void 0&&(it=new qs,E[K]=it),it.getTargetRaySpace()},this.getControllerGrip=function(K){let it=E[K];return it===void 0&&(it=new qs,E[K]=it),it.getGripSpace()},this.getHand=function(K){let it=E[K];return it===void 0&&(it=new qs,E[K]=it),it.getHandSpace()};function G(K){let it=A.indexOf(K.inputSource);if(it===-1)return;let vt=E[it];vt!==void 0&&(vt.update(K.inputSource,K.frame,l||o),vt.dispatchEvent({type:K.type,data:K.inputSource}))}function W(){s.removeEventListener("select",G),s.removeEventListener("selectstart",G),s.removeEventListener("selectend",G),s.removeEventListener("squeeze",G),s.removeEventListener("squeezestart",G),s.removeEventListener("squeezeend",G),s.removeEventListener("end",W),s.removeEventListener("inputsourceschange",q);for(let K=0;K<E.length;K++){let it=A[K];it!==null&&(A[K]=null,E[K].disconnect(it))}z=null,F=null,m.reset();for(let K in p)delete p[K];t.setRenderTarget(y),d=null,f=null,u=null,s=null,v=null,Gt.stop(),n.isPresenting=!1,t.setPixelRatio(P),t.setSize(I.width,I.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(K){r=K,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(K){a=K,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(K){l=K},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return u===null&&x&&(u=new XRWebGLBinding(s,e)),u},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(K){if(s=K,s!==null){if(y=t.getRenderTarget(),s.addEventListener("select",G),s.addEventListener("selectstart",G),s.addEventListener("selectend",G),s.addEventListener("squeeze",G),s.addEventListener("squeezestart",G),s.addEventListener("squeezeend",G),s.addEventListener("end",W),s.addEventListener("inputsourceschange",q),_.xrCompatible!==!0&&await e.makeXRCompatible(),P=t.getPixelRatio(),t.getSize(I),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let vt=null,Lt=null,Et=null;_.depth&&(Et=_.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,vt=_.stencil?er:ks,Lt=_.stencil?tr:Yn);let Jt={colorFormat:e.RGBA8,depthFormat:Et,scaleFactor:r};u=this.getBinding(),f=u.createProjectionLayer(Jt),s.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),v=new Mn(f.textureWidth,f.textureHeight,{format:Tn,type:Un,depthTexture:new ts(f.textureWidth,f.textureHeight,Lt,void 0,void 0,void 0,void 0,void 0,void 0,vt),stencilBuffer:_.stencil,colorSpace:t.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}else{let vt={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,e,vt),s.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),v=new Mn(d.framebufferWidth,d.framebufferHeight,{format:Tn,type:Un,colorSpace:t.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await s.requestReferenceSpace(a),Gt.setContext(s),Gt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function q(K){for(let it=0;it<K.removed.length;it++){let vt=K.removed[it],Lt=A.indexOf(vt);Lt>=0&&(A[Lt]=null,E[Lt].disconnect(vt))}for(let it=0;it<K.added.length;it++){let vt=K.added[it],Lt=A.indexOf(vt);if(Lt===-1){for(let Jt=0;Jt<E.length;Jt++)if(Jt>=A.length){A.push(vt),Lt=Jt;break}else if(A[Jt]===null){A[Jt]=vt,Lt=Jt;break}if(Lt===-1)break}let Et=E[Lt];Et&&Et.connect(vt)}}let X=new D,nt=new D;function at(K,it,vt){X.setFromMatrixPosition(it.matrixWorld),nt.setFromMatrixPosition(vt.matrixWorld);let Lt=X.distanceTo(nt),Et=it.projectionMatrix.elements,Jt=vt.projectionMatrix.elements,re=Et[14]/(Et[10]-1),U=Et[14]/(Et[10]+1),st=(Et[9]+1)/Et[5],B=(Et[9]-1)/Et[5],L=(Et[8]-1)/Et[0],N=(Jt[8]+1)/Jt[0],Q=re*L,j=re*N,rt=Lt/(-L+N),yt=rt*-L;if(it.matrixWorld.decompose(K.position,K.quaternion,K.scale),K.translateX(yt),K.translateZ(rt),K.matrixWorld.compose(K.position,K.quaternion,K.scale),K.matrixWorldInverse.copy(K.matrixWorld).invert(),Et[10]===-1)K.projectionMatrix.copy(it.projectionMatrix),K.projectionMatrixInverse.copy(it.projectionMatrixInverse);else{let Rt=re+rt,C=U+rt,b=Q-yt,k=j+(Lt-yt),Y=st*U/C*Rt,et=B*U/C*Rt;K.projectionMatrix.makePerspective(b,k,Y,et,Rt,C),K.projectionMatrixInverse.copy(K.projectionMatrix).invert()}}function dt(K,it){it===null?K.matrixWorld.copy(K.matrix):K.matrixWorld.multiplyMatrices(it.matrixWorld,K.matrix),K.matrixWorldInverse.copy(K.matrixWorld).invert()}this.updateCamera=function(K){if(s===null)return;let it=K.near,vt=K.far;m.texture!==null&&(m.depthNear>0&&(it=m.depthNear),m.depthFar>0&&(vt=m.depthFar)),R.near=M.near=S.near=it,R.far=M.far=S.far=vt,(z!==R.near||F!==R.far)&&(s.updateRenderState({depthNear:R.near,depthFar:R.far}),z=R.near,F=R.far),R.layers.mask=K.layers.mask|6,S.layers.mask=R.layers.mask&3,M.layers.mask=R.layers.mask&5;let Lt=K.parent,Et=R.cameras;dt(R,Lt);for(let Jt=0;Jt<Et.length;Jt++)dt(Et[Jt],Lt);Et.length===2?at(R,S,M):R.projectionMatrix.copy(S.projectionMatrix),At(K,R,Lt)};function At(K,it,vt){vt===null?K.matrix.copy(it.matrixWorld):(K.matrix.copy(vt.matrixWorld),K.matrix.invert(),K.matrix.multiply(it.matrixWorld)),K.matrix.decompose(K.position,K.quaternion,K.scale),K.updateMatrixWorld(!0),K.projectionMatrix.copy(it.projectionMatrix),K.projectionMatrixInverse.copy(it.projectionMatrixInverse),K.isPerspectiveCamera&&(K.fov=$i*2*Math.atan(1/K.projectionMatrix.elements[5]),K.zoom=1)}this.getCamera=function(){return R},this.getFoveation=function(){if(!(f===null&&d===null))return c},this.setFoveation=function(K){c=K,f!==null&&(f.fixedFoveation=K),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=K)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(R)},this.getCameraTexture=function(K){return p[K]};let Dt=null;function qt(K,it){if(h=it.getViewerPose(l||o),g=it,h!==null){let vt=h.views;d!==null&&(t.setRenderTargetFramebuffer(v,d.framebuffer),t.setRenderTarget(v));let Lt=!1;vt.length!==R.cameras.length&&(R.cameras.length=0,Lt=!0);for(let U=0;U<vt.length;U++){let st=vt[U],B=null;if(d!==null)B=d.getViewport(st);else{let N=u.getViewSubImage(f,st);B=N.viewport,U===0&&(t.setRenderTargetTextures(v,N.colorTexture,N.depthStencilTexture),t.setRenderTarget(v))}let L=T[U];L===void 0&&(L=new Ee,L.layers.enable(U),L.viewport=new ne,T[U]=L),L.matrix.fromArray(st.transform.matrix),L.matrix.decompose(L.position,L.quaternion,L.scale),L.projectionMatrix.fromArray(st.projectionMatrix),L.projectionMatrixInverse.copy(L.projectionMatrix).invert(),L.viewport.set(B.x,B.y,B.width,B.height),U===0&&(R.matrix.copy(L.matrix),R.matrix.decompose(R.position,R.quaternion,R.scale)),Lt===!0&&R.cameras.push(L)}let Et=s.enabledFeatures;if(Et&&Et.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){u=n.getBinding();let U=u.getDepthInformation(vt[0]);U&&U.isValid&&U.texture&&m.init(U,s.renderState)}if(Et&&Et.includes("camera-access")&&x){t.state.unbindTexture(),u=n.getBinding();for(let U=0;U<vt.length;U++){let st=vt[U].camera;if(st){let B=p[st];B||(B=new Or,p[st]=B);let L=u.getCameraImage(st);B.sourceTexture=L}}}}for(let vt=0;vt<E.length;vt++){let Lt=A[vt],Et=E[vt];Lt!==null&&Et!==void 0&&Et.update(Lt,it,l||o)}Dt&&Dt(K,it),it.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:it}),g=null}let Gt=new nd;Gt.setAnimationLoop(qt),this.setAnimationLoop=function(K){Dt=K},this.dispose=function(){}}},ps=new Qe,Fv=new ie;function Nv(i,t){function e(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,ah(i)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,_,y,v){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(m,p):p.isMeshToonMaterial?(r(m,p),u(m,p)):p.isMeshPhongMaterial?(r(m,p),h(m,p)):p.isMeshStandardMaterial?(r(m,p),f(m,p),p.isMeshPhysicalMaterial&&d(m,p,v)):p.isMeshMatcapMaterial?(r(m,p),g(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),x(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(o(m,p),p.isLineDashedMaterial&&a(m,p)):p.isPointsMaterial?c(m,p,_,y):p.isSpriteMaterial?l(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,e(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===ke&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,e(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===ke&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,e(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,e(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let _=t.get(p),y=_.envMap,v=_.envMapRotation;y&&(m.envMap.value=y,ps.copy(v),ps.x*=-1,ps.y*=-1,ps.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(ps.y*=-1,ps.z*=-1),m.envMapRotation.value.setFromMatrix4(Fv.makeRotationFromEuler(ps)),m.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,m.aoMapTransform))}function o(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform))}function a(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function c(m,p,_,y){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*_,m.scale.value=y*.5,p.map&&(m.map.value=p.map,e(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function l(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function u(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function f(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function d(m,p,_){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===ke&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=_.texture,m.transmissionSamplerSize.value.set(_.width,_.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function x(m,p){let _=t.get(p).light;m.referencePosition.value.setFromMatrixPosition(_.matrixWorld),m.nearDistance.value=_.shadow.camera.near,m.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Bv(i,t,e,n){let s={},r={},o=[],a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(_,y){let v=y.program;n.uniformBlockBinding(_,v)}function l(_,y){let v=s[_.id];v===void 0&&(g(_),v=h(_),s[_.id]=v,_.addEventListener("dispose",m));let E=y.program;n.updateUBOMapping(_,E);let A=t.render.frame;r[_.id]!==A&&(f(_),r[_.id]=A)}function h(_){let y=u();_.__bindingPointIndex=y;let v=i.createBuffer(),E=_.__size,A=_.usage;return i.bindBuffer(i.UNIFORM_BUFFER,v),i.bufferData(i.UNIFORM_BUFFER,E,A),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,y,v),v}function u(){for(let _=0;_<a;_++)if(o.indexOf(_)===-1)return o.push(_),_;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(_){let y=s[_.id],v=_.uniforms,E=_.__cache;i.bindBuffer(i.UNIFORM_BUFFER,y);for(let A=0,I=v.length;A<I;A++){let P=Array.isArray(v[A])?v[A]:[v[A]];for(let S=0,M=P.length;S<M;S++){let T=P[S];if(d(T,A,S,E)===!0){let R=T.__offset,z=Array.isArray(T.value)?T.value:[T.value],F=0;for(let G=0;G<z.length;G++){let W=z[G],q=x(W);typeof W=="number"||typeof W=="boolean"?(T.__data[0]=W,i.bufferSubData(i.UNIFORM_BUFFER,R+F,T.__data)):W.isMatrix3?(T.__data[0]=W.elements[0],T.__data[1]=W.elements[1],T.__data[2]=W.elements[2],T.__data[3]=0,T.__data[4]=W.elements[3],T.__data[5]=W.elements[4],T.__data[6]=W.elements[5],T.__data[7]=0,T.__data[8]=W.elements[6],T.__data[9]=W.elements[7],T.__data[10]=W.elements[8],T.__data[11]=0):(W.toArray(T.__data,F),F+=q.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,R,T.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function d(_,y,v,E){let A=_.value,I=y+"_"+v;if(E[I]===void 0)return typeof A=="number"||typeof A=="boolean"?E[I]=A:E[I]=A.clone(),!0;{let P=E[I];if(typeof A=="number"||typeof A=="boolean"){if(P!==A)return E[I]=A,!0}else if(P.equals(A)===!1)return P.copy(A),!0}return!1}function g(_){let y=_.uniforms,v=0,E=16;for(let I=0,P=y.length;I<P;I++){let S=Array.isArray(y[I])?y[I]:[y[I]];for(let M=0,T=S.length;M<T;M++){let R=S[M],z=Array.isArray(R.value)?R.value:[R.value];for(let F=0,G=z.length;F<G;F++){let W=z[F],q=x(W),X=v%E,nt=X%q.boundary,at=X+nt;v+=nt,at!==0&&E-at<q.storage&&(v+=E-at),R.__data=new Float32Array(q.storage/Float32Array.BYTES_PER_ELEMENT),R.__offset=v,v+=q.storage}}}let A=v%E;return A>0&&(v+=E-A),_.__size=v,_.__cache={},this}function x(_){let y={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(y.boundary=4,y.storage=4):_.isVector2?(y.boundary=8,y.storage=8):_.isVector3||_.isColor?(y.boundary=16,y.storage=12):_.isVector4?(y.boundary=16,y.storage=16):_.isMatrix3?(y.boundary=48,y.storage=48):_.isMatrix4?(y.boundary=64,y.storage=64):_.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",_),y}function m(_){let y=_.target;y.removeEventListener("dispose",m);let v=o.indexOf(y.__bindingPointIndex);o.splice(v,1),i.deleteBuffer(s[y.id]),delete s[y.id],delete r[y.id]}function p(){for(let _ in s)i.deleteBuffer(s[_]);o=[],s={},r={}}return{bind:c,update:l,dispose:p}}var wc=class{constructor(t={}){let{canvas:e=Tf(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:f=!1}=t;this.isWebGLRenderer=!0;let d;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=o;let g=new Uint32Array(4),x=new Int32Array(4),m=null,p=null,_=[],y=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=li,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let v=this,E=!1;this._outputColorSpace=we;let A=0,I=0,P=null,S=-1,M=null,T=new ne,R=new ne,z=null,F=new zt(0),G=0,W=e.width,q=e.height,X=1,nt=null,at=null,dt=new ne(0,0,W,q),At=new ne(0,0,W,q),Dt=!1,qt=new Ys,Gt=!1,K=!1,it=new ie,vt=new D,Lt=new ne,Et={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Jt=!1;function re(){return P===null?X:1}let U=n;function st(w,V){return e.getContext(w,V)}try{let w={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"180"}`),e.addEventListener("webglcontextlost",gt,!1),e.addEventListener("webglcontextrestored",wt,!1),e.addEventListener("webglcontextcreationerror",ct,!1),U===null){let V="webgl2";if(U=st(V,w),U===null)throw st(V)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(w){throw console.error("THREE.WebGLRenderer: "+w.message),w}let B,L,N,Q,j,rt,yt,Rt,C,b,k,Y,et,$,Pt,ut,Ct,bt,ot,mt,Tt,St,pt,kt;function O(){B=new e_(U),B.init(),St=new Dv(U,B),L=new Zx(U,B,t,St),N=new Iv(U,B),L.reversedDepthBuffer&&f&&N.buffers.depth.setReversed(!0),Q=new s_(U),j=new xv,rt=new Pv(U,B,N,j,L,St,Q),yt=new $x(v),Rt=new t_(v),C=new h0(U),pt=new qx(U,C),b=new n_(U,C,Q,pt),k=new o_(U,b,C,Q),ot=new r_(U,L,rt),ut=new Jx(j),Y=new gv(v,yt,Rt,B,L,pt,ut),et=new Nv(v,j),$=new vv,Pt=new wv(B),bt=new Xx(v,yt,Rt,N,k,d,c),Ct=new Cv(v,k,L),kt=new Bv(U,Q,L,N),mt=new Yx(U,B,Q),Tt=new i_(U,B,Q),Q.programs=Y.programs,v.capabilities=L,v.extensions=B,v.properties=j,v.renderLists=$,v.shadowMap=Ct,v.state=N,v.info=Q}O();let lt=new wh(v,U);this.xr=lt,this.getContext=function(){return U},this.getContextAttributes=function(){return U.getContextAttributes()},this.forceContextLoss=function(){let w=B.get("WEBGL_lose_context");w&&w.loseContext()},this.forceContextRestore=function(){let w=B.get("WEBGL_lose_context");w&&w.restoreContext()},this.getPixelRatio=function(){return X},this.setPixelRatio=function(w){w!==void 0&&(X=w,this.setSize(W,q,!1))},this.getSize=function(w){return w.set(W,q)},this.setSize=function(w,V,Z=!0){if(lt.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}W=w,q=V,e.width=Math.floor(w*X),e.height=Math.floor(V*X),Z===!0&&(e.style.width=w+"px",e.style.height=V+"px"),this.setViewport(0,0,w,V)},this.getDrawingBufferSize=function(w){return w.set(W*X,q*X).floor()},this.setDrawingBufferSize=function(w,V,Z){W=w,q=V,X=Z,e.width=Math.floor(w*Z),e.height=Math.floor(V*Z),this.setViewport(0,0,w,V)},this.getCurrentViewport=function(w){return w.copy(T)},this.getViewport=function(w){return w.copy(dt)},this.setViewport=function(w,V,Z,J){w.isVector4?dt.set(w.x,w.y,w.z,w.w):dt.set(w,V,Z,J),N.viewport(T.copy(dt).multiplyScalar(X).round())},this.getScissor=function(w){return w.copy(At)},this.setScissor=function(w,V,Z,J){w.isVector4?At.set(w.x,w.y,w.z,w.w):At.set(w,V,Z,J),N.scissor(R.copy(At).multiplyScalar(X).round())},this.getScissorTest=function(){return Dt},this.setScissorTest=function(w){N.setScissorTest(Dt=w)},this.setOpaqueSort=function(w){nt=w},this.setTransparentSort=function(w){at=w},this.getClearColor=function(w){return w.copy(bt.getClearColor())},this.setClearColor=function(){bt.setClearColor(...arguments)},this.getClearAlpha=function(){return bt.getClearAlpha()},this.setClearAlpha=function(){bt.setClearAlpha(...arguments)},this.clear=function(w=!0,V=!0,Z=!0){let J=0;if(w){let H=!1;if(P!==null){let ht=P.texture.format;H=ht===qa||ht===Xa||ht===Wa}if(H){let ht=P.texture.type,Mt=ht===Un||ht===Yn||ht===js||ht===tr||ht===Va||ht===Ha,Ft=bt.getClearColor(),It=bt.getClearAlpha(),Vt=Ft.r,Wt=Ft.g,Bt=Ft.b;Mt?(g[0]=Vt,g[1]=Wt,g[2]=Bt,g[3]=It,U.clearBufferuiv(U.COLOR,0,g)):(x[0]=Vt,x[1]=Wt,x[2]=Bt,x[3]=It,U.clearBufferiv(U.COLOR,0,x))}else J|=U.COLOR_BUFFER_BIT}V&&(J|=U.DEPTH_BUFFER_BIT),Z&&(J|=U.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),U.clear(J)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",gt,!1),e.removeEventListener("webglcontextrestored",wt,!1),e.removeEventListener("webglcontextcreationerror",ct,!1),bt.dispose(),$.dispose(),Pt.dispose(),j.dispose(),yt.dispose(),Rt.dispose(),k.dispose(),pt.dispose(),kt.dispose(),Y.dispose(),lt.dispose(),lt.removeEventListener("sessionstart",xn),lt.removeEventListener("sessionend",yo),_n.stop()};function gt(w){w.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),E=!0}function wt(){console.log("THREE.WebGLRenderer: Context Restored."),E=!1;let w=Q.autoReset,V=Ct.enabled,Z=Ct.autoUpdate,J=Ct.needsUpdate,H=Ct.type;O(),Q.autoReset=w,Ct.enabled=V,Ct.autoUpdate=Z,Ct.needsUpdate=J,Ct.type=H}function ct(w){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",w.statusMessage)}function tt(w){let V=w.target;V.removeEventListener("dispose",tt),Ut(V)}function Ut(w){Ht(w),j.remove(w)}function Ht(w){let V=j.get(w).programs;V!==void 0&&(V.forEach(function(Z){Y.releaseProgram(Z)}),w.isShaderMaterial&&Y.releaseShaderCache(w))}this.renderBufferDirect=function(w,V,Z,J,H,ht){V===null&&(V=Et);let Mt=H.isMesh&&H.matrixWorld.determinant()<0,Ft=Cp(w,V,Z,J,H);N.setMaterial(J,Mt);let It=Z.index,Vt=1;if(J.wireframe===!0){if(It=b.getWireframeAttribute(Z),It===void 0)return;Vt=2}let Wt=Z.drawRange,Bt=Z.attributes.position,jt=Wt.start*Vt,he=(Wt.start+Wt.count)*Vt;ht!==null&&(jt=Math.max(jt,ht.start*Vt),he=Math.min(he,(ht.start+ht.count)*Vt)),It!==null?(jt=Math.max(jt,0),he=Math.min(he,It.count)):Bt!=null&&(jt=Math.max(jt,0),he=Math.min(he,Bt.count));let Se=he-jt;if(Se<0||Se===1/0)return;pt.setup(H,J,Ft,Z,It);let pe,ue=mt;if(It!==null&&(pe=C.get(It),ue=Tt,ue.setIndex(pe)),H.isMesh)J.wireframe===!0?(N.setLineWidth(J.wireframeLinewidth*re()),ue.setMode(U.LINES)):ue.setMode(U.TRIANGLES);else if(H.isLine){let Ot=J.linewidth;Ot===void 0&&(Ot=1),N.setLineWidth(Ot*re()),H.isLineSegments?ue.setMode(U.LINES):H.isLineLoop?ue.setMode(U.LINE_LOOP):ue.setMode(U.LINE_STRIP)}else H.isPoints?ue.setMode(U.POINTS):H.isSprite&&ue.setMode(U.TRIANGLES);if(H.isBatchedMesh)if(H._multiDrawInstances!==null)Vs("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),ue.renderMultiDrawInstances(H._multiDrawStarts,H._multiDrawCounts,H._multiDrawCount,H._multiDrawInstances);else if(B.get("WEBGL_multi_draw"))ue.renderMultiDraw(H._multiDrawStarts,H._multiDrawCounts,H._multiDrawCount);else{let Ot=H._multiDrawStarts,xe=H._multiDrawCounts,se=H._multiDrawCount,un=It?C.get(It).bytesPerElement:1,bs=j.get(J).currentProgram.getUniforms();for(let fn=0;fn<se;fn++)bs.setValue(U,"_gl_DrawID",fn),ue.render(Ot[fn]/un,xe[fn])}else if(H.isInstancedMesh)ue.renderInstances(jt,Se,H.count);else if(Z.isInstancedBufferGeometry){let Ot=Z._maxInstanceCount!==void 0?Z._maxInstanceCount:1/0,xe=Math.min(Z.instanceCount,Ot);ue.renderInstances(jt,Se,xe)}else ue.render(jt,Se)};function le(w,V,Z){w.transparent===!0&&w.side===Be&&w.forceSinglePass===!1?(w.side=ke,w.needsUpdate=!0,To(w,V,Z),w.side=ri,w.needsUpdate=!0,To(w,V,Z),w.side=Be):To(w,V,Z)}this.compile=function(w,V,Z=null){Z===null&&(Z=w),p=Pt.get(Z),p.init(V),y.push(p),Z.traverseVisible(function(H){H.isLight&&H.layers.test(V.layers)&&(p.pushLight(H),H.castShadow&&p.pushShadow(H))}),w!==Z&&w.traverseVisible(function(H){H.isLight&&H.layers.test(V.layers)&&(p.pushLight(H),H.castShadow&&p.pushShadow(H))}),p.setupLights();let J=new Set;return w.traverse(function(H){if(!(H.isMesh||H.isPoints||H.isLine||H.isSprite))return;let ht=H.material;if(ht)if(Array.isArray(ht))for(let Mt=0;Mt<ht.length;Mt++){let Ft=ht[Mt];le(Ft,Z,H),J.add(Ft)}else le(ht,Z,H),J.add(ht)}),p=y.pop(),J},this.compileAsync=function(w,V,Z=null){let J=this.compile(w,V,Z);return new Promise(H=>{function ht(){if(J.forEach(function(Mt){j.get(Mt).currentProgram.isReady()&&J.delete(Mt)}),J.size===0){H(w);return}setTimeout(ht,10)}B.get("KHR_parallel_shader_compile")!==null?ht():setTimeout(ht,10)})};let te=null;function hn(w){te&&te(w)}function xn(){_n.stop()}function yo(){_n.start()}let _n=new nd;_n.setAnimationLoop(hn),typeof self<"u"&&_n.setContext(self),this.setAnimationLoop=function(w){te=w,lt.setAnimationLoop(w),w===null?_n.stop():_n.start()},lt.addEventListener("sessionstart",xn),lt.addEventListener("sessionend",yo),this.render=function(w,V){if(V!==void 0&&V.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(E===!0)return;if(w.matrixWorldAutoUpdate===!0&&w.updateMatrixWorld(),V.parent===null&&V.matrixWorldAutoUpdate===!0&&V.updateMatrixWorld(),lt.enabled===!0&&lt.isPresenting===!0&&(lt.cameraAutoUpdate===!0&&lt.updateCamera(V),V=lt.getCamera()),w.isScene===!0&&w.onBeforeRender(v,w,V,P),p=Pt.get(w,y.length),p.init(V),y.push(p),it.multiplyMatrices(V.projectionMatrix,V.matrixWorldInverse),qt.setFromProjectionMatrix(it,Pn,V.reversedDepth),K=this.localClippingEnabled,Gt=ut.init(this.clippingPlanes,K),m=$.get(w,_.length),m.init(),_.push(m),lt.enabled===!0&&lt.isPresenting===!0){let ht=v.xr.getDepthSensingMesh();ht!==null&&ki(ht,V,-1/0,v.sortObjects)}ki(w,V,0,v.sortObjects),m.finish(),v.sortObjects===!0&&m.sort(nt,at),Jt=lt.enabled===!1||lt.isPresenting===!1||lt.hasDepthSensing()===!1,Jt&&bt.addToRenderList(m,w),this.info.render.frame++,Gt===!0&&ut.beginShadows();let Z=p.state.shadowsArray;Ct.render(Z,w,V),Gt===!0&&ut.endShadows(),this.info.autoReset===!0&&this.info.reset();let J=m.opaque,H=m.transmissive;if(p.setupLights(),V.isArrayCamera){let ht=V.cameras;if(H.length>0)for(let Mt=0,Ft=ht.length;Mt<Ft;Mt++){let It=ht[Mt];Mo(J,H,w,It)}Jt&&bt.render(w);for(let Mt=0,Ft=ht.length;Mt<Ft;Mt++){let It=ht[Mt];bo(m,w,It,It.viewport)}}else H.length>0&&Mo(J,H,w,V),Jt&&bt.render(w),bo(m,w,V);P!==null&&I===0&&(rt.updateMultisampleRenderTarget(P),rt.updateRenderTargetMipmap(P)),w.isScene===!0&&w.onAfterRender(v,w,V),pt.resetDefaultState(),S=-1,M=null,y.pop(),y.length>0?(p=y[y.length-1],Gt===!0&&ut.setGlobalState(v.clippingPlanes,p.state.camera)):p=null,_.pop(),_.length>0?m=_[_.length-1]:m=null};function ki(w,V,Z,J){if(w.visible===!1)return;if(w.layers.test(V.layers)){if(w.isGroup)Z=w.renderOrder;else if(w.isLOD)w.autoUpdate===!0&&w.update(V);else if(w.isLight)p.pushLight(w),w.castShadow&&p.pushShadow(w);else if(w.isSprite){if(!w.frustumCulled||qt.intersectsSprite(w)){J&&Lt.setFromMatrixPosition(w.matrixWorld).applyMatrix4(it);let Mt=k.update(w),Ft=w.material;Ft.visible&&m.push(w,Mt,Ft,Z,Lt.z,null)}}else if((w.isMesh||w.isLine||w.isPoints)&&(!w.frustumCulled||qt.intersectsObject(w))){let Mt=k.update(w),Ft=w.material;if(J&&(w.boundingSphere!==void 0?(w.boundingSphere===null&&w.computeBoundingSphere(),Lt.copy(w.boundingSphere.center)):(Mt.boundingSphere===null&&Mt.computeBoundingSphere(),Lt.copy(Mt.boundingSphere.center)),Lt.applyMatrix4(w.matrixWorld).applyMatrix4(it)),Array.isArray(Ft)){let It=Mt.groups;for(let Vt=0,Wt=It.length;Vt<Wt;Vt++){let Bt=It[Vt],jt=Ft[Bt.materialIndex];jt&&jt.visible&&m.push(w,Mt,jt,Z,Lt.z,Bt)}}else Ft.visible&&m.push(w,Mt,Ft,Z,Lt.z,null)}}let ht=w.children;for(let Mt=0,Ft=ht.length;Mt<Ft;Mt++)ki(ht[Mt],V,Z,J)}function bo(w,V,Z,J){let H=w.opaque,ht=w.transmissive,Mt=w.transparent;p.setupLightsView(Z),Gt===!0&&ut.setGlobalState(v.clippingPlanes,Z),J&&N.viewport(T.copy(J)),H.length>0&&ys(H,V,Z),ht.length>0&&ys(ht,V,Z),Mt.length>0&&ys(Mt,V,Z),N.buffers.depth.setTest(!0),N.buffers.depth.setMask(!0),N.buffers.color.setMask(!0),N.setPolygonOffset(!1)}function Mo(w,V,Z,J){if((Z.isScene===!0?Z.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[J.id]===void 0&&(p.state.transmissionRenderTarget[J.id]=new Mn(1,1,{generateMipmaps:!0,type:B.has("EXT_color_buffer_half_float")||B.has("EXT_color_buffer_float")?Qs:Un,minFilter:qn,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ee.workingColorSpace}));let ht=p.state.transmissionRenderTarget[J.id],Mt=J.viewport||T;ht.setSize(Mt.z*v.transmissionResolutionScale,Mt.w*v.transmissionResolutionScale);let Ft=v.getRenderTarget(),It=v.getActiveCubeFace(),Vt=v.getActiveMipmapLevel();v.setRenderTarget(ht),v.getClearColor(F),G=v.getClearAlpha(),G<1&&v.setClearColor(16777215,.5),v.clear(),Jt&&bt.render(Z);let Wt=v.toneMapping;v.toneMapping=li;let Bt=J.viewport;if(J.viewport!==void 0&&(J.viewport=void 0),p.setupLightsView(J),Gt===!0&&ut.setGlobalState(v.clippingPlanes,J),ys(w,Z,J),rt.updateMultisampleRenderTarget(ht),rt.updateRenderTargetMipmap(ht),B.has("WEBGL_multisampled_render_to_texture")===!1){let jt=!1;for(let he=0,Se=V.length;he<Se;he++){let pe=V[he],ue=pe.object,Ot=pe.geometry,xe=pe.material,se=pe.group;if(xe.side===Be&&ue.layers.test(J.layers)){let un=xe.side;xe.side=ke,xe.needsUpdate=!0,So(ue,Z,J,Ot,xe,se),xe.side=un,xe.needsUpdate=!0,jt=!0}}jt===!0&&(rt.updateMultisampleRenderTarget(ht),rt.updateRenderTargetMipmap(ht))}v.setRenderTarget(Ft,It,Vt),v.setClearColor(F,G),Bt!==void 0&&(J.viewport=Bt),v.toneMapping=Wt}function ys(w,V,Z){let J=V.isScene===!0?V.overrideMaterial:null;for(let H=0,ht=w.length;H<ht;H++){let Mt=w[H],Ft=Mt.object,It=Mt.geometry,Vt=Mt.group,Wt=Mt.material;Wt.allowOverride===!0&&J!==null&&(Wt=J),Ft.layers.test(Z.layers)&&So(Ft,V,Z,It,Wt,Vt)}}function So(w,V,Z,J,H,ht){w.onBeforeRender(v,V,Z,J,H,ht),w.modelViewMatrix.multiplyMatrices(Z.matrixWorldInverse,w.matrixWorld),w.normalMatrix.getNormalMatrix(w.modelViewMatrix),H.onBeforeRender(v,V,Z,J,w,ht),H.transparent===!0&&H.side===Be&&H.forceSinglePass===!1?(H.side=ke,H.needsUpdate=!0,v.renderBufferDirect(Z,V,J,H,w,ht),H.side=ri,H.needsUpdate=!0,v.renderBufferDirect(Z,V,J,H,w,ht),H.side=Be):v.renderBufferDirect(Z,V,J,H,w,ht),w.onAfterRender(v,V,Z,J,H,ht)}function To(w,V,Z){V.isScene!==!0&&(V=Et);let J=j.get(w),H=p.state.lights,ht=p.state.shadowsArray,Mt=H.state.version,Ft=Y.getParameters(w,H.state,ht,V,Z),It=Y.getProgramCacheKey(Ft),Vt=J.programs;J.environment=w.isMeshStandardMaterial?V.environment:null,J.fog=V.fog,J.envMap=(w.isMeshStandardMaterial?Rt:yt).get(w.envMap||J.environment),J.envMapRotation=J.environment!==null&&w.envMap===null?V.environmentRotation:w.envMapRotation,Vt===void 0&&(w.addEventListener("dispose",tt),Vt=new Map,J.programs=Vt);let Wt=Vt.get(It);if(Wt!==void 0){if(J.currentProgram===Wt&&J.lightsStateVersion===Mt)return iu(w,Ft),Wt}else Ft.uniforms=Y.getUniforms(w),w.onBeforeCompile(Ft,v),Wt=Y.acquireProgram(Ft,It),Vt.set(It,Wt),J.uniforms=Ft.uniforms;let Bt=J.uniforms;return(!w.isShaderMaterial&&!w.isRawShaderMaterial||w.clipping===!0)&&(Bt.clippingPlanes=ut.uniform),iu(w,Ft),J.needsLights=Ip(w),J.lightsStateVersion=Mt,J.needsLights&&(Bt.ambientLightColor.value=H.state.ambient,Bt.lightProbe.value=H.state.probe,Bt.directionalLights.value=H.state.directional,Bt.directionalLightShadows.value=H.state.directionalShadow,Bt.spotLights.value=H.state.spot,Bt.spotLightShadows.value=H.state.spotShadow,Bt.rectAreaLights.value=H.state.rectArea,Bt.ltc_1.value=H.state.rectAreaLTC1,Bt.ltc_2.value=H.state.rectAreaLTC2,Bt.pointLights.value=H.state.point,Bt.pointLightShadows.value=H.state.pointShadow,Bt.hemisphereLights.value=H.state.hemi,Bt.directionalShadowMap.value=H.state.directionalShadowMap,Bt.directionalShadowMatrix.value=H.state.directionalShadowMatrix,Bt.spotShadowMap.value=H.state.spotShadowMap,Bt.spotLightMatrix.value=H.state.spotLightMatrix,Bt.spotLightMap.value=H.state.spotLightMap,Bt.pointShadowMap.value=H.state.pointShadowMap,Bt.pointShadowMatrix.value=H.state.pointShadowMatrix),J.currentProgram=Wt,J.uniformsList=null,Wt}function nu(w){if(w.uniformsList===null){let V=w.currentProgram.getUniforms();w.uniformsList=sr.seqWithValue(V.seq,w.uniforms)}return w.uniformsList}function iu(w,V){let Z=j.get(w);Z.outputColorSpace=V.outputColorSpace,Z.batching=V.batching,Z.batchingColor=V.batchingColor,Z.instancing=V.instancing,Z.instancingColor=V.instancingColor,Z.instancingMorph=V.instancingMorph,Z.skinning=V.skinning,Z.morphTargets=V.morphTargets,Z.morphNormals=V.morphNormals,Z.morphColors=V.morphColors,Z.morphTargetsCount=V.morphTargetsCount,Z.numClippingPlanes=V.numClippingPlanes,Z.numIntersection=V.numClipIntersection,Z.vertexAlphas=V.vertexAlphas,Z.vertexTangents=V.vertexTangents,Z.toneMapping=V.toneMapping}function Cp(w,V,Z,J,H){V.isScene!==!0&&(V=Et),rt.resetTextureUnits();let ht=V.fog,Mt=J.isMeshStandardMaterial?V.environment:null,Ft=P===null?v.outputColorSpace:P.isXRRenderTarget===!0?P.texture.colorSpace:Ji,It=(J.isMeshStandardMaterial?Rt:yt).get(J.envMap||Mt),Vt=J.vertexColors===!0&&!!Z.attributes.color&&Z.attributes.color.itemSize===4,Wt=!!Z.attributes.tangent&&(!!J.normalMap||J.anisotropy>0),Bt=!!Z.morphAttributes.position,jt=!!Z.morphAttributes.normal,he=!!Z.morphAttributes.color,Se=li;J.toneMapped&&(P===null||P.isXRRenderTarget===!0)&&(Se=v.toneMapping);let pe=Z.morphAttributes.position||Z.morphAttributes.normal||Z.morphAttributes.color,ue=pe!==void 0?pe.length:0,Ot=j.get(J),xe=p.state.lights;if(Gt===!0&&(K===!0||w!==M)){let $e=w===M&&J.id===S;ut.setState(J,w,$e)}let se=!1;J.version===Ot.__version?(Ot.needsLights&&Ot.lightsStateVersion!==xe.state.version||Ot.outputColorSpace!==Ft||H.isBatchedMesh&&Ot.batching===!1||!H.isBatchedMesh&&Ot.batching===!0||H.isBatchedMesh&&Ot.batchingColor===!0&&H.colorTexture===null||H.isBatchedMesh&&Ot.batchingColor===!1&&H.colorTexture!==null||H.isInstancedMesh&&Ot.instancing===!1||!H.isInstancedMesh&&Ot.instancing===!0||H.isSkinnedMesh&&Ot.skinning===!1||!H.isSkinnedMesh&&Ot.skinning===!0||H.isInstancedMesh&&Ot.instancingColor===!0&&H.instanceColor===null||H.isInstancedMesh&&Ot.instancingColor===!1&&H.instanceColor!==null||H.isInstancedMesh&&Ot.instancingMorph===!0&&H.morphTexture===null||H.isInstancedMesh&&Ot.instancingMorph===!1&&H.morphTexture!==null||Ot.envMap!==It||J.fog===!0&&Ot.fog!==ht||Ot.numClippingPlanes!==void 0&&(Ot.numClippingPlanes!==ut.numPlanes||Ot.numIntersection!==ut.numIntersection)||Ot.vertexAlphas!==Vt||Ot.vertexTangents!==Wt||Ot.morphTargets!==Bt||Ot.morphNormals!==jt||Ot.morphColors!==he||Ot.toneMapping!==Se||Ot.morphTargetsCount!==ue)&&(se=!0):(se=!0,Ot.__version=J.version);let un=Ot.currentProgram;se===!0&&(un=To(J,V,H));let bs=!1,fn=!1,pr=!1,_e=un.getUniforms(),vn=Ot.uniforms;if(N.useProgram(un.program)&&(bs=!0,fn=!0,pr=!0),J.id!==S&&(S=J.id,fn=!0),bs||M!==w){N.buffers.depth.getReversed()&&w.reversedDepth!==!0&&(w._reversedDepth=!0,w.updateProjectionMatrix()),_e.setValue(U,"projectionMatrix",w.projectionMatrix),_e.setValue(U,"viewMatrix",w.matrixWorldInverse);let sn=_e.map.cameraPosition;sn!==void 0&&sn.setValue(U,vt.setFromMatrixPosition(w.matrixWorld)),L.logarithmicDepthBuffer&&_e.setValue(U,"logDepthBufFC",2/(Math.log(w.far+1)/Math.LN2)),(J.isMeshPhongMaterial||J.isMeshToonMaterial||J.isMeshLambertMaterial||J.isMeshBasicMaterial||J.isMeshStandardMaterial||J.isShaderMaterial)&&_e.setValue(U,"isOrthographic",w.isOrthographicCamera===!0),M!==w&&(M=w,fn=!0,pr=!0)}if(H.isSkinnedMesh){_e.setOptional(U,H,"bindMatrix"),_e.setOptional(U,H,"bindMatrixInverse");let $e=H.skeleton;$e&&($e.boneTexture===null&&$e.computeBoneTexture(),_e.setValue(U,"boneTexture",$e.boneTexture,rt))}H.isBatchedMesh&&(_e.setOptional(U,H,"batchingTexture"),_e.setValue(U,"batchingTexture",H._matricesTexture,rt),_e.setOptional(U,H,"batchingIdTexture"),_e.setValue(U,"batchingIdTexture",H._indirectTexture,rt),_e.setOptional(U,H,"batchingColorTexture"),H._colorsTexture!==null&&_e.setValue(U,"batchingColorTexture",H._colorsTexture,rt));let yn=Z.morphAttributes;if((yn.position!==void 0||yn.normal!==void 0||yn.color!==void 0)&&ot.update(H,Z,un),(fn||Ot.receiveShadow!==H.receiveShadow)&&(Ot.receiveShadow=H.receiveShadow,_e.setValue(U,"receiveShadow",H.receiveShadow)),J.isMeshGouraudMaterial&&J.envMap!==null&&(vn.envMap.value=It,vn.flipEnvMap.value=It.isCubeTexture&&It.isRenderTargetTexture===!1?-1:1),J.isMeshStandardMaterial&&J.envMap===null&&V.environment!==null&&(vn.envMapIntensity.value=V.environmentIntensity),fn&&(_e.setValue(U,"toneMappingExposure",v.toneMappingExposure),Ot.needsLights&&Rp(vn,pr),ht&&J.fog===!0&&et.refreshFogUniforms(vn,ht),et.refreshMaterialUniforms(vn,J,X,q,p.state.transmissionRenderTarget[w.id]),sr.upload(U,nu(Ot),vn,rt)),J.isShaderMaterial&&J.uniformsNeedUpdate===!0&&(sr.upload(U,nu(Ot),vn,rt),J.uniformsNeedUpdate=!1),J.isSpriteMaterial&&_e.setValue(U,"center",H.center),_e.setValue(U,"modelViewMatrix",H.modelViewMatrix),_e.setValue(U,"normalMatrix",H.normalMatrix),_e.setValue(U,"modelMatrix",H.matrixWorld),J.isShaderMaterial||J.isRawShaderMaterial){let $e=J.uniformsGroups;for(let sn=0,tl=$e.length;sn<tl;sn++){let Gi=$e[sn];kt.update(Gi,un),kt.bind(Gi,un)}}return un}function Rp(w,V){w.ambientLightColor.needsUpdate=V,w.lightProbe.needsUpdate=V,w.directionalLights.needsUpdate=V,w.directionalLightShadows.needsUpdate=V,w.pointLights.needsUpdate=V,w.pointLightShadows.needsUpdate=V,w.spotLights.needsUpdate=V,w.spotLightShadows.needsUpdate=V,w.rectAreaLights.needsUpdate=V,w.hemisphereLights.needsUpdate=V}function Ip(w){return w.isMeshLambertMaterial||w.isMeshToonMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isShadowMaterial||w.isShaderMaterial&&w.lights===!0}this.getActiveCubeFace=function(){return A},this.getActiveMipmapLevel=function(){return I},this.getRenderTarget=function(){return P},this.setRenderTargetTextures=function(w,V,Z){let J=j.get(w);J.__autoAllocateDepthBuffer=w.resolveDepthBuffer===!1,J.__autoAllocateDepthBuffer===!1&&(J.__useRenderToTexture=!1),j.get(w.texture).__webglTexture=V,j.get(w.depthTexture).__webglTexture=J.__autoAllocateDepthBuffer?void 0:Z,J.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(w,V){let Z=j.get(w);Z.__webglFramebuffer=V,Z.__useDefaultFramebuffer=V===void 0};let Pp=U.createFramebuffer();this.setRenderTarget=function(w,V=0,Z=0){P=w,A=V,I=Z;let J=!0,H=null,ht=!1,Mt=!1;if(w){let It=j.get(w);if(It.__useDefaultFramebuffer!==void 0)N.bindFramebuffer(U.FRAMEBUFFER,null),J=!1;else if(It.__webglFramebuffer===void 0)rt.setupRenderTarget(w);else if(It.__hasExternalTextures)rt.rebindTextures(w,j.get(w.texture).__webglTexture,j.get(w.depthTexture).__webglTexture);else if(w.depthBuffer){let Bt=w.depthTexture;if(It.__boundDepthTexture!==Bt){if(Bt!==null&&j.has(Bt)&&(w.width!==Bt.image.width||w.height!==Bt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");rt.setupDepthRenderbuffer(w)}}let Vt=w.texture;(Vt.isData3DTexture||Vt.isDataArrayTexture||Vt.isCompressedArrayTexture)&&(Mt=!0);let Wt=j.get(w).__webglFramebuffer;w.isWebGLCubeRenderTarget?(Array.isArray(Wt[V])?H=Wt[V][Z]:H=Wt[V],ht=!0):w.samples>0&&rt.useMultisampledRTT(w)===!1?H=j.get(w).__webglMultisampledFramebuffer:Array.isArray(Wt)?H=Wt[Z]:H=Wt,T.copy(w.viewport),R.copy(w.scissor),z=w.scissorTest}else T.copy(dt).multiplyScalar(X).floor(),R.copy(At).multiplyScalar(X).floor(),z=Dt;if(Z!==0&&(H=Pp),N.bindFramebuffer(U.FRAMEBUFFER,H)&&J&&N.drawBuffers(w,H),N.viewport(T),N.scissor(R),N.setScissorTest(z),ht){let It=j.get(w.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_CUBE_MAP_POSITIVE_X+V,It.__webglTexture,Z)}else if(Mt){let It=V;for(let Vt=0;Vt<w.textures.length;Vt++){let Wt=j.get(w.textures[Vt]);U.framebufferTextureLayer(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0+Vt,Wt.__webglTexture,Z,It)}}else if(w!==null&&Z!==0){let It=j.get(w.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,It.__webglTexture,Z)}S=-1},this.readRenderTargetPixels=function(w,V,Z,J,H,ht,Mt,Ft=0){if(!(w&&w.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let It=j.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&Mt!==void 0&&(It=It[Mt]),It){N.bindFramebuffer(U.FRAMEBUFFER,It);try{let Vt=w.textures[Ft],Wt=Vt.format,Bt=Vt.type;if(!L.textureFormatReadable(Wt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!L.textureTypeReadable(Bt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}V>=0&&V<=w.width-J&&Z>=0&&Z<=w.height-H&&(w.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+Ft),U.readPixels(V,Z,J,H,St.convert(Wt),St.convert(Bt),ht))}finally{let Vt=P!==null?j.get(P).__webglFramebuffer:null;N.bindFramebuffer(U.FRAMEBUFFER,Vt)}}},this.readRenderTargetPixelsAsync=async function(w,V,Z,J,H,ht,Mt,Ft=0){if(!(w&&w.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let It=j.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&Mt!==void 0&&(It=It[Mt]),It)if(V>=0&&V<=w.width-J&&Z>=0&&Z<=w.height-H){N.bindFramebuffer(U.FRAMEBUFFER,It);let Vt=w.textures[Ft],Wt=Vt.format,Bt=Vt.type;if(!L.textureFormatReadable(Wt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!L.textureTypeReadable(Bt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let jt=U.createBuffer();U.bindBuffer(U.PIXEL_PACK_BUFFER,jt),U.bufferData(U.PIXEL_PACK_BUFFER,ht.byteLength,U.STREAM_READ),w.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+Ft),U.readPixels(V,Z,J,H,St.convert(Wt),St.convert(Bt),0);let he=P!==null?j.get(P).__webglFramebuffer:null;N.bindFramebuffer(U.FRAMEBUFFER,he);let Se=U.fenceSync(U.SYNC_GPU_COMMANDS_COMPLETE,0);return U.flush(),await wf(U,Se,4),U.bindBuffer(U.PIXEL_PACK_BUFFER,jt),U.getBufferSubData(U.PIXEL_PACK_BUFFER,0,ht),U.deleteBuffer(jt),U.deleteSync(Se),ht}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(w,V=null,Z=0){let J=Math.pow(2,-Z),H=Math.floor(w.image.width*J),ht=Math.floor(w.image.height*J),Mt=V!==null?V.x:0,Ft=V!==null?V.y:0;rt.setTexture2D(w,0),U.copyTexSubImage2D(U.TEXTURE_2D,Z,0,0,Mt,Ft,H,ht),N.unbindTexture()};let Dp=U.createFramebuffer(),Lp=U.createFramebuffer();this.copyTextureToTexture=function(w,V,Z=null,J=null,H=0,ht=null){ht===null&&(H!==0?(Vs("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),ht=H,H=0):ht=0);let Mt,Ft,It,Vt,Wt,Bt,jt,he,Se,pe=w.isCompressedTexture?w.mipmaps[ht]:w.image;if(Z!==null)Mt=Z.max.x-Z.min.x,Ft=Z.max.y-Z.min.y,It=Z.isBox3?Z.max.z-Z.min.z:1,Vt=Z.min.x,Wt=Z.min.y,Bt=Z.isBox3?Z.min.z:0;else{let yn=Math.pow(2,-H);Mt=Math.floor(pe.width*yn),Ft=Math.floor(pe.height*yn),w.isDataArrayTexture?It=pe.depth:w.isData3DTexture?It=Math.floor(pe.depth*yn):It=1,Vt=0,Wt=0,Bt=0}J!==null?(jt=J.x,he=J.y,Se=J.z):(jt=0,he=0,Se=0);let ue=St.convert(V.format),Ot=St.convert(V.type),xe;V.isData3DTexture?(rt.setTexture3D(V,0),xe=U.TEXTURE_3D):V.isDataArrayTexture||V.isCompressedArrayTexture?(rt.setTexture2DArray(V,0),xe=U.TEXTURE_2D_ARRAY):(rt.setTexture2D(V,0),xe=U.TEXTURE_2D),U.pixelStorei(U.UNPACK_FLIP_Y_WEBGL,V.flipY),U.pixelStorei(U.UNPACK_PREMULTIPLY_ALPHA_WEBGL,V.premultiplyAlpha),U.pixelStorei(U.UNPACK_ALIGNMENT,V.unpackAlignment);let se=U.getParameter(U.UNPACK_ROW_LENGTH),un=U.getParameter(U.UNPACK_IMAGE_HEIGHT),bs=U.getParameter(U.UNPACK_SKIP_PIXELS),fn=U.getParameter(U.UNPACK_SKIP_ROWS),pr=U.getParameter(U.UNPACK_SKIP_IMAGES);U.pixelStorei(U.UNPACK_ROW_LENGTH,pe.width),U.pixelStorei(U.UNPACK_IMAGE_HEIGHT,pe.height),U.pixelStorei(U.UNPACK_SKIP_PIXELS,Vt),U.pixelStorei(U.UNPACK_SKIP_ROWS,Wt),U.pixelStorei(U.UNPACK_SKIP_IMAGES,Bt);let _e=w.isDataArrayTexture||w.isData3DTexture,vn=V.isDataArrayTexture||V.isData3DTexture;if(w.isDepthTexture){let yn=j.get(w),$e=j.get(V),sn=j.get(yn.__renderTarget),tl=j.get($e.__renderTarget);N.bindFramebuffer(U.READ_FRAMEBUFFER,sn.__webglFramebuffer),N.bindFramebuffer(U.DRAW_FRAMEBUFFER,tl.__webglFramebuffer);for(let Gi=0;Gi<It;Gi++)_e&&(U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,j.get(w).__webglTexture,H,Bt+Gi),U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,j.get(V).__webglTexture,ht,Se+Gi)),U.blitFramebuffer(Vt,Wt,Mt,Ft,jt,he,Mt,Ft,U.DEPTH_BUFFER_BIT,U.NEAREST);N.bindFramebuffer(U.READ_FRAMEBUFFER,null),N.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else if(H!==0||w.isRenderTargetTexture||j.has(w)){let yn=j.get(w),$e=j.get(V);N.bindFramebuffer(U.READ_FRAMEBUFFER,Dp),N.bindFramebuffer(U.DRAW_FRAMEBUFFER,Lp);for(let sn=0;sn<It;sn++)_e?U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,yn.__webglTexture,H,Bt+sn):U.framebufferTexture2D(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,yn.__webglTexture,H),vn?U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,$e.__webglTexture,ht,Se+sn):U.framebufferTexture2D(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,$e.__webglTexture,ht),H!==0?U.blitFramebuffer(Vt,Wt,Mt,Ft,jt,he,Mt,Ft,U.COLOR_BUFFER_BIT,U.NEAREST):vn?U.copyTexSubImage3D(xe,ht,jt,he,Se+sn,Vt,Wt,Mt,Ft):U.copyTexSubImage2D(xe,ht,jt,he,Vt,Wt,Mt,Ft);N.bindFramebuffer(U.READ_FRAMEBUFFER,null),N.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else vn?w.isDataTexture||w.isData3DTexture?U.texSubImage3D(xe,ht,jt,he,Se,Mt,Ft,It,ue,Ot,pe.data):V.isCompressedArrayTexture?U.compressedTexSubImage3D(xe,ht,jt,he,Se,Mt,Ft,It,ue,pe.data):U.texSubImage3D(xe,ht,jt,he,Se,Mt,Ft,It,ue,Ot,pe):w.isDataTexture?U.texSubImage2D(U.TEXTURE_2D,ht,jt,he,Mt,Ft,ue,Ot,pe.data):w.isCompressedTexture?U.compressedTexSubImage2D(U.TEXTURE_2D,ht,jt,he,pe.width,pe.height,ue,pe.data):U.texSubImage2D(U.TEXTURE_2D,ht,jt,he,Mt,Ft,ue,Ot,pe);U.pixelStorei(U.UNPACK_ROW_LENGTH,se),U.pixelStorei(U.UNPACK_IMAGE_HEIGHT,un),U.pixelStorei(U.UNPACK_SKIP_PIXELS,bs),U.pixelStorei(U.UNPACK_SKIP_ROWS,fn),U.pixelStorei(U.UNPACK_SKIP_IMAGES,pr),ht===0&&V.generateMipmaps&&U.generateMipmap(xe),N.unbindTexture()},this.initRenderTarget=function(w){j.get(w).__webglFramebuffer===void 0&&rt.setupRenderTarget(w)},this.initTexture=function(w){w.isCubeTexture?rt.setTextureCube(w,0):w.isData3DTexture?rt.setTexture3D(w,0):w.isDataArrayTexture||w.isCompressedArrayTexture?rt.setTexture2DArray(w,0):rt.setTexture2D(w,0),N.unbindTexture()},this.resetState=function(){A=0,I=0,P=null,N.reset(),pt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Pn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=ee._getDrawingBufferColorSpace(t),e.unpackColorSpace=ee._getUnpackColorSpace()}};var Jn=[["\u4E91\u6D77\u6674\u5CB8","AZURE COAST"],["\u9EC4\u94DC\u5C71\u8C37","BRASS VALLEY"],["\u98CE\u94C3\u539F\u91CE","WINDSONG FIELDS"],["\u955C\u6E56\u957F\u6865","MIRROR LAKE"]],oe=32,an=26*oe,Le=Jn.length*an,$n=92,Ah=an,cn=2*an,Ac=3*an,Cc=cn-64,or=cn+384,tn=[{name:"\u6674\u6C50\u7AD9",offset:7*oe,charm:"lighthouse",souvenir:"\u73D0\u7405\u706F\u5854"},{name:"\u98CE\u7A57\u7AD9",offset:cn+10*oe,charm:"mill",souvenir:"\u9EA6\u8272\u98CE\u8F66"}];function ui(i){let t=Math.floor(i/Le)*Le,e=tn.findIndex(c=>c.offset>i-t),n=tn[(e<=0?tn.length:e)-1],s=tn[e<0?0:e],r={name:n.name,metres:t+n.offset-(e===0?Le:0)},o={name:s.name,metres:t+s.offset+(e<0?Le:0)},a=i-r.metres<=o.metres-i?r:o;return{previous:r,next:o,nearest:a}}function Ch(i){return Xt.euclideanModulo(Math.floor((i+$n)/an),Jn.length)}function xs(i){let t=Xt.euclideanModulo(i,Le),e=t<Ah?t-320:t-cn-416;return Xt.smoothstep(e,0,72)*(1-Xt.smoothstep(e,168,260))}function uo(i){let t=Ch(i),e=Xt.euclideanModulo(i+$n,an)/an;return{region:t,progress:e,terrain:xs(i)>.5?"\u6797\u4E18":["\u6D77\u5D16","\u7802\u5CA9\u5CE1\u8C37","\u9EA6\u7530","\u6E56\u9762"][t]}}var fo=new D;function wn(i,t,e,n,s,r){let o=2*Math.PI*s/4,a=Math.max(r-2*s,0),c=Math.PI/4;fo.copy(t),fo[n]=0,fo.normalize();let l=.5*o/(o+a),h=1-fo.angleTo(i)/c;return Math.sign(fo[e])===1?h*l:a/(o+a)+l+l*(1-h)}var Rc=class i extends qe{constructor(t=1,e=1,n=1,s=2,r=.1){let o=s*2+1;if(r=Math.min(t/2,e/2,n/2,r),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:t,height:e,depth:n,segments:s,radius:r},o===1)return;let a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;let c=new D,l=new D,h=new D(t,e,n).divideScalar(2).subScalar(r),u=this.attributes.position.array,f=this.attributes.normal.array,d=this.attributes.uv.array,g=u.length/6,x=new D,m=.5/o;for(let p=0,_=0;p<u.length;p+=3,_+=2)switch(c.fromArray(u,p),l.copy(c),l.x-=Math.sign(l.x)*m,l.y-=Math.sign(l.y)*m,l.z-=Math.sign(l.z)*m,l.normalize(),u[p+0]=h.x*Math.sign(c.x)+l.x*r,u[p+1]=h.y*Math.sign(c.y)+l.y*r,u[p+2]=h.z*Math.sign(c.z)+l.z*r,f[p+0]=l.x,f[p+1]=l.y,f[p+2]=l.z,Math.floor(p/g)){case 0:x.set(1,0,0),d[_+0]=wn(x,l,"z","y",r,n),d[_+1]=1-wn(x,l,"y","z",r,e);break;case 1:x.set(-1,0,0),d[_+0]=1-wn(x,l,"z","y",r,n),d[_+1]=1-wn(x,l,"y","z",r,e);break;case 2:x.set(0,1,0),d[_+0]=1-wn(x,l,"x","z",r,t),d[_+1]=wn(x,l,"z","x",r,n);break;case 3:x.set(0,-1,0),d[_+0]=1-wn(x,l,"x","z",r,t),d[_+1]=1-wn(x,l,"z","x",r,n);break;case 4:x.set(0,0,1),d[_+0]=1-wn(x,l,"x","y",r,t),d[_+1]=1-wn(x,l,"y","x",r,e);break;case 5:x.set(0,0,-1),d[_+0]=wn(x,l,"x","y",r,t),d[_+1]=1-wn(x,l,"y","x",r,e);break}}static fromJSON(t){return new i(t.width,t.height,t.depth,t.segments,t.radius)}};function cd(i,t=!1){let e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},o={},a=i[0].morphTargetsRelative,c=new ye,l=0;for(let h=0;h<i.length;++h){let u=i[h],f=0;if(e!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let d in u.attributes){if(!n.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+d+'" attribute exists among all geometries, or in none of them.'),null;r[d]===void 0&&(r[d]=[]),r[d].push(u.attributes[d]),f++}if(f!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let d in u.morphAttributes){if(!s.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;o[d]===void 0&&(o[d]=[]),o[d].push(u.morphAttributes[d])}if(t){let d;if(e)d=u.index.count;else if(u.attributes.position!==void 0)d=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,d,h),l+=d}}if(e){let h=0,u=[];for(let f=0;f<i.length;++f){let d=i[f].index;for(let g=0;g<d.count;++g)u.push(d.getX(g)+h);h+=i[f].attributes.position.count}c.setIndex(u)}for(let h in r){let u=ad(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;c.setAttribute(h,u)}for(let h in o){let u=o[h][0].length;if(u===0)break;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[h]=[];for(let f=0;f<u;++f){let d=[];for(let x=0;x<o[h].length;++x)d.push(o[h][x][f]);let g=ad(d);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;c.morphAttributes[h].push(g)}}return c}function ad(i){let t,e,n,s=-1,r=0;for(let l=0;l<i.length;++l){let h=i[l];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}let o=new t(r),a=new ge(o,e,n),c=0;for(let l=0;l<i.length;++l){let h=i[l];if(h.isInterleavedBufferAttribute){let u=c/e;for(let f=0,d=h.count;f<d;f++)for(let g=0;g<e;g++){let x=h.getComponent(f,g);a.setComponent(f+u,g,x)}}else o.set(h.array,c);c+=h.count*e}return s!==void 0&&(a.gpuType=s),a}var xt=Math.PI,Ov=new qe,zv=new on(1,1,1,12),kv=new Jr(1,0),Gv=new Ln(1,12,8),Rh=new Map,En=new zt,ld=new D,Li=new D,Ic=new D(-.65,.82,.35).normalize(),Vv=new ze({vertexColors:!0,side:Be}),ce=class{constructor(t){this.finish=t}finishes=[];positions=[];colours=[];flexible=[];ground=[];groundLast(t,e){let n=this.positions.length/3;for(let s=n-t;s<n;s++)this.ground[s]=e}exteriorRock(t){let e=this.positions.length/3;t();for(let n=e;n<this.positions.length/3;n++)this.ground[n]=3}lamps=[];illuminate(t){let e=this.positions.length/3;t();for(let n=e;n<this.positions.length/3;n++)this.lamps.push(n)}bendLast(t){let e=this.positions.length/3;for(let n=e-t;n<e;n++)this.flexible.push(n)}indices=[];add(t,e,n,s,r,o,a,c,l=0,h=0,u=0){let{position:f,normal:d}=t.attributes,g=new je().setFromEuler(new Qe(l,h,u)),x=this.positions.length/3;En.set(e),this.finish&&(this.finishes.length=x+f.count,this.finishes.fill(this.finish(e),x));for(let m=0;m<f.count;m++){Li.fromBufferAttribute(f,m),Li.set(Li.x*o,Li.y*a,Li.z*c).applyQuaternion(g),this.positions.push(Li.x+n,Li.y+s,Li.z+r),ld.fromBufferAttribute(d,m).applyQuaternion(g);let p=ld.dot(Ic),_=p<-.12?.49:p<.28?.69:p<.7?.92:1.16;this.colours.push(En.r*_,En.g*(.12+.88*_),En.b*(.4+.6*_))}if(t.index)for(let m=0;m<t.index.count;m++)this.indices.push(x+t.index.getX(m));else for(let m=0;m<f.count;m++)this.indices.push(x+m)}box(t,e,n,s,r,o,a,c=0,l=0,h=0){this.add(Ov,t,e,n,s,r,o,a,c,l,h)}ball(t,e,n,s,r,o=r,a=r,c=!1){this.add(c?kv:Gv,t,e,n,s,r,o,a)}tube(t,e,n,s,r,o,a="y",c=1,l=16){let h=c+":"+l;Rh.has(h)||Rh.set(h,new on(c,1,1,l)),this.add(Rh.get(h),t,e,n,s,r,o,r,a==="z"?xt/2:0,0,a==="x"?xt/2:0)}pipe(t,e,n,s){let r=new D(...n).sub(new D(...e)),o=r.length(),a=new je().setFromUnitVectors(new D(0,1,0),r.normalize()),c=new Qe().setFromQuaternion(a);this.add(zv,t,(e[0]+n[0])/2,(e[1]+n[1])/2,(e[2]+n[2])/2,s,o+.03,s,c.x,c.y,c.z)}beam(t,e,n,s,r=s){let o=new D(...n).sub(new D(...e)),a=o.length();if(o.y===0){this.box(t,(e[0]+n[0])/2,e[1],(e[2]+n[2])/2,s,r,a,0,Math.atan2(o.x,o.z));return}let c=new je().setFromUnitVectors(new D(0,1,0),o.normalize()),l=new Qe().setFromQuaternion(c);this.box(t,(e[0]+n[0])/2,(e[1]+n[1])/2,(e[2]+n[2])/2,s,a,r,l.x,l.y,l.z)}tri(t,e,n,s){let r=this.positions.length/3;if(this.positions.push(...e,...n,...s),this.finish){let o=this.finish(t);this.finishes.push(o,o,o)}En.set(t);for(let o=0;o<3;o++)this.colours.push(En.r,En.g,En.b);this.indices.push(r,r+1,r+2)}quad(t,e,n,s,r){this.tri(t,e,n,s),this.tri(t,s,r,e)}patch(t,e,n,s,r){let o=this.positions.length/3;this.positions.push(...t,...e,...n,...s),this.indices.push(o,o+1,o+2,o+2,o+3,o);for(let a of r)this.finish&&this.finishes.push(this.finish(a)),En.set(a),this.colours.push(En.r,En.g,En.b)}mesh(){let t=new ye;if(t.setAttribute("position",new Qt(this.positions,3)),t.setAttribute("color",new Qt(this.colours,3)),this.finish&&t.setAttribute("finish",new Dr(this.finishes,1)),this.flexible.length){let e=new Uint8Array(this.positions.length/3);for(let n of this.flexible)e[n]=1;t.setAttribute("bend",new ge(e,1))}if(this.ground.length){let e=new Uint8Array(this.positions.length/3);e.set(this.ground),t.setAttribute("ground",new ge(e,1))}if(this.lamps.length){let e=new Uint8Array(this.positions.length/3);for(let n of this.lamps)e[n]=1;t.setAttribute("lamp",new ge(e,1))}return t.setIndex(this.indices),new Zt(t,Vv)}};function Me(i){let t=i|0;return()=>(t=Math.imul(t,1664525)+1013904223>>>0,t/4294967296)}function Je(i){let t=new Map;function e(a,c,l,[h,u,f]){let d=l.index?l.toNonIndexed():l;if(a instanceof Ye&&a.map){let{position:m,normal:p,uv:_}=d.attributes;for(let y=0;y<m.count;y++){let v=Math.abs(p.getX(y))>.65?m.getZ(y):m.getX(y),E=Math.abs(p.getY(y))>.65?m.getZ(y):m.getY(y);_.setXY(y,v*.69+h,E*1.51+u)}}d.translate(h,u,f);let g=new zt(c),x=new Float32Array(d.attributes.position.count*3);for(let m=0;m<x.length;m+=3)g.toArray(x,m);d.setAttribute("color",new ge(x,3)),t.has(a)||t.set(a,[]),t.get(a).push(d)}function n(a,c,l,h,u=0,f=0){let d=u?new Rc(...h,1,u):new qe(...h);e(a,c,d.rotateY(f),l)}function s(a,c,l,h,u,f="y",d=h){let g=new on(d,h,u,h>.04?40:16);f==="z"&&g.rotateX(xt/2),f==="x"&&g.rotateZ(xt/2),e(a,c,g,l)}function r(a,c,l,h,u){let f=new D(...h).sub(new D(...l)),d=new on(u,u,f.length(),10);d.applyQuaternion(new je().setFromUnitVectors(new D(0,1,0),f.normalize())),e(a,c,d,[(l[0]+h[0])/2,(l[1]+h[1])/2,(l[2]+h[2])/2])}function o(){for(let[a,c]of t)i.add(new Zt(cd(c),a));t.clear()}return{add:e,box:n,cylinder:s,rod:r,finish:o}}var Dc={lamp:"green",trim:"lacquer",clock:"round"},ar="#ffcf77",Pc="#ce853e",Ih="#60351f";function hd(i,{metal:t,enamel:e,luminous:n}){let s=new fe,r=new fe;i.add(s,r);let o=-.177;for(let a of[s,r]){a.position.set(o,.254,0);let c=Je(a);if(a===s)c.add(e,"#185b42",new Ln(.107,48,18,0,2*xt,0,xt/2).scale(1,.83,1),[0,0,0]),c.cylinder(t,ar,[0,0,0],.11,.007),c.cylinder(t,Pc,[0,.014,0],.1065,.003),c.cylinder(t,ar,[0,.079,0],.055,.007,"y",.043);else{let l=[[.122,0],[.119,.014],[.111,.024],[.057,.074],[.037,.086]];for(let h=0;h<12;h++){let u=h*xt/6;for(let f=1;f<l.length;f++){let[d,g]=l[f-1],[x,m]=l[f],p=new on(x,d,m-g,1,1,!0,u,xt/6),_=f===1?"#be5622":f===2?"#ffae42":f===3?h%2?"#ffe497":"#ffcf71":"#df8025";c.add(n,_,p,[0,(g+m)/2,0]),c.rod(t,Ih,[d*Math.sin(u),g,d*Math.cos(u)],[x*Math.sin(u),m,x*Math.cos(u)],.0024)}c.add(e,"#086164",new ss(.011).scale(1,1.3,.6).rotateY(u),[.116*Math.sin(u),.021,.116*Math.cos(u)])}for(let[h,u]of l)c.add(t,u===0?ar:Ih,new Sn(h,u===0?.004:.0016,6,12).rotateX(xt/2),[0,u,0]);c.cylinder(t,Pc,[0,.085,0],.041,.012,"y",.031)}c.finish()}return{green:s,amber:r}}function ud(i,{metal:t,wood:e,enamel:n}){let s=new fe,r=new fe;i.add(s,r);for(let o of[s,r]){o.position.y=.397;let a=Je(o);if(o===s){a.cylinder(e,"#913f20",[0,0,.043],.162,.045,"z"),a.cylinder(t,Pc,[0,0,.066],.153,.024,"z"),a.add(t,ar,new Sn(.143,.007,10,64),[0,0,.078]);for(let c=0;c<12;c++){let l=c*xt/6;a.cylinder(t,Ih,[.155*Math.sin(l),.155*Math.cos(l),.068],.003,.006,"z")}}else{a.box(e,"#763921",[0,0,.046],[.35,.315,.044],.015),a.box(t,Pc,[0,0,.067],[.335,.303,.016],.009),a.box(n,"#163848",[0,0,.077],[.32,.289,.009],.006);for(let c of[-1,1]){a.box(t,ar,[0,.15*c,.08],[.361,.009,.016],.003);for(let l of[-1,1]){let h=.132*l,u=.116*c;a.add(t,ar,new qe(.021,.021,.005).rotateZ(xt/4),[h,u,.084]),a.cylinder(n,"#89412c",[h,u,.089],.006,.006,"z")}}}a.finish()}return{round:s,square:r}}var cr="#d48c35",_s="#ffdc83",Ph="#117371",Lc="#bb3827",Dh="#fff4d4";function Lh({metal:i,enamel:t,matte:e},n,s){let r=new fe,{add:o,rod:a,cylinder:c,finish:l}=Je(r),h=-n,u=(g,x)=>o(i,_s,new Sn(x,.0028,6,20),[0,g,0]);u(0,.014);let f=s==="compass"?.069:.058,d=n-f;c(e,"#683324",[0,-d/2,0],.003,d);for(let g of[-.024,h+f+.012])c(i,_s,[0,g,0],.0052,.012);if(u(h+f,.009),s==="compass"){c(i,cr,[0,h,0],.058,.015,"z"),c(t,"#10444b",[0,h,.009],.051,.005,"z"),o(i,_s,new Sn(.053,.004,8,40),[0,h,.012]);for(let g=0;g<16;g++){let x=g*xt/8;if(g%2)c(i,_s,[.043*Math.sin(x),h+.043*Math.cos(x),.013],.0024,.003,"z");else{let m=g%4?.029:.047,p=new es(.01,m,4).translate(0,m/2,0).rotateZ(x);o(g===0?t:i,g===0?Lc:g%4?cr:Dh,p,[0,h,.015])}}c(i,cr,[0,h,.025],.008,.007,"z"),u(h-.064,.007),o(t,Ph,new ss(.012).scale(1,1.6,1),[0,h-.086,0]),c(i,_s,[0,h-.105,0],.004,.008)}else if(s==="lighthouse"){c(t,Ph,[0,h-.039,0],.036,.013,"y",.031),c(i,_s,[0,h-.046,0],.036,.004);for(let g=0;g<3;g++){let x=.024-g*.003;c(e,g===1?Lc:Dh,[0,h-.024+g*.018,0],x,.018,"y",x-.003)}c(i,cr,[0,h+.022,0],.026,.005),c(t,_s,[0,h+.033,0],.014,.017),c(t,Lc,[0,h+.048,0],.024,.015,"y",.004),c(e,"#31292d",[0,h+.012,.016],.005,.004,"z")}else{c(t,"#edc681",[0,h-.014,0],.027,.065,"y",.017),c(i,cr,[0,h-.047,0],.03,.006),c(t,Ph,[0,h+.034,0],.029,.034,"y",.003);for(let g=0;g<4;g++){let x=.55+g*xt/2;a(i,cr,[0,h+.01,.03],[-.053*Math.sin(x),h+.01+.053*Math.cos(x),.03],.003);let m=new qe(.013,.036,.004).translate(.007,.034,0).rotateZ(x);o(e,Dh,m,[0,h+.01,.032])}c(t,Lc,[0,h+.01,.037],.009,.008,"z")}return l(),{model:r,id:s,drop:n}}function Hv(i){let t=new Ie(.18,.945,56,32),e=t.attributes.position,n=e.clone(),s=e.clone();for(let o=0;o<e.count;o++){let a=e.getX(o)/.18,c=e.getY(o),l=Math.exp(-Math.pow((c+.166)*5.2,2)),h=Math.cos(28*a);e.setXYZ(o,a*.18*(1-.58*l)+.034*l,c+.006*h,.015*h*(1-.5*l));let u=Math.sin(xt*Xt.clamp((c+.166)/.6385,0,1))**2,f=Math.max(0,(-c-.166)/.3065)**2;n.setXYZ(o,.009*u,0,u*(.012+.005*h)),s.setXYZ(o,.024*f,a*.008*f,f*(.012-.005*h))}t.computeVertexNormals(),t.morphTargetsRelative=!0,t.morphAttributes.position=[n,s];let r=new Zt(t,i);return r.position.set(.736,.153,.09),r}function Wv(){let i={value:0},t=new Zt(new Ie(.149,.203),new be({uniforms:{clock:i},transparent:!0,depthWrite:!1,vertexShader:`varying vec2 p;
    void main(){p=uv; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,fragmentShader:`varying vec2 p; uniform float clock;
    void main(){
      float h=p.y, t=clock-1.52*h;
      float drift=.135*h*sin(1.7*t)+.055*sin(3.8*t+3.*h);
      float x=p.x-.5-drift;
      float w=.039+.086*h;
      float a=(x+.094-.052*sin(3.1*t))/w;
      float b=(x-.094-.057*cos(3.7*t))/(.82*w);
      float wisps=exp(-a*a)*(.69+.31*sin(3.4*t))+.8*exp(-b*b)*(.71+.29*cos(2.8*t));
      float opacity=.68*wisps*smoothstep(.0,.085,h)*(1.-smoothstep(.18,1.,h));
      gl_FragColor=vec4(1.,.95,.85,opacity);
    }`}));return t.position.y=.227,t.renderOrder=14,{mist:t,clock:i}}function fd(i,t,e,n){let s=Hv(new Ye({color:"#d99235",specular:1380371}));t.add(s);let{mist:r,clock:o}=Wv();e.add(r);let a=[Lh(n,.254,"compass"),Lh(n,.223,"lighthouse"),Lh(n,.255,"mill")],c=matchMedia("(prefers-reduced-motion: reduce)");for(let{model:f}of a)i.add(f);function l(f,d,g,x,m){let p=!c.matches,_=Xt.lerp(.8,1,Xt.smoothstep(f,.5,1.55)),y=-Math.min(1.09,f*.558-.038*(1-Xt.smoothstep(f,.5,1.1))),v=p?.62*Math.sin(d*.34)+.38*Math.sin(g*2.6):0,E=s.morphTargetInfluences;E[0]=v,E[1]=p?.6*Math.sin(d*.34-.9)+.4*Math.sin(g*3.6):0,o.value=p?g:0,r.rotation.z=-.1*v;for(let[A,{model:I,id:P,drop:S}]of a.entries()){if(I.visible=P==="compass"||!!m?.has(P),!I.visible)continue;I.position.set(y+A*.145*_,.562,.249),I.scale.setScalar(_);let M=Math.sin(g*Math.sqrt(9.81/S)+A*1.37),T=p?.043*v+.026*M:0;I.rotation.set(p?x*.13+.018*M:0,1.7*T,T)}}let h=new Dn;function u(f){for(let{model:d,drop:g}of a)if(d.visible&&(h.center.set(0,-g,0).applyMatrix4(d.matrixWorld),h.radius=.072*d.scale.x,f.ray.intersectsSphere(h)||f.intersectObject(d,!0).length))return!0;return!1}return{update:l,hit:u}}function Uc(i,t){let e=document.createElement("canvas");e.width=i,e.height=t;let n=e.getContext("2d"),s=new Qi(e);return s.colorSpace=we,s.anisotropy=4,{ctx:n,texture:s}}function dd(){let{ctx:i,texture:t}=Uc(1024,512),e=Me(832);i.fillStyle="#ecd0b5",i.fillRect(0,0,1024,512);let n=new Path2D;for(let s=0;s<1650;s++){let r=e()*512,o=r*Math.PI/256,a=new Path2D;for(let c=0;c<=1024;c+=8){let l=c*Math.PI/512,h=14*Math.sin(2*l+o)+8*Math.cos(l-2*o)+3*Math.sin(4*l+5*o)+1.1*Math.cos(7*l-9*o),u=12*Math.sin(3*o)/(1.4+Math.cos(l+o)+.2*Math.sin(2*l));a.lineTo(c,r+h+u+e()*1.1)}i.strokeStyle=s%4?"#45180616":"#fff7d92b",i.lineWidth=s%13?.55+e():5,i.stroke(a),s%11===0&&n.addPath(a)}return i.strokeStyle="#70371634",i.setLineDash([7,5,4,39,20,57]),i.lineWidth=.85,i.stroke(n),t.wrapS=Hn,t.wrapT=zs,t}function pd(){let i=Array.from({length:6},(e,n)=>{let s=document.createElement("canvas");s.width=s.height=128;let r=s.getContext("2d"),o=r.createLinearGradient(0,0,0,128);if(o.addColorStop(0,"#422512"),o.addColorStop(.37,"#b67131"),o.addColorStop(.46,"#ffdd99"),o.addColorStop(.49,"#622d12"),o.addColorStop(.67,"#200f09"),o.addColorStop(1,"#603a23"),r.fillStyle=n===2?"#e3ad60":n===3?"#422512":o,r.fillRect(0,0,128,128),n!==2&&n!==3){r.fillStyle="#fff4c7";for(let a of[15,48,81])r.fillRect(a,21,29,40);r.fillStyle="#fffef0",r.fillRect(111,18,4,71),r.fillStyle="#f5a54d",r.fillRect(0,83,128,3)}return s}),t=new Ki(i);return t.colorSpace=we,t.needsUpdate=!0,t}function Uh(i){let{ctx:t,texture:e}=Uc(384,384),n=t.createRadialGradient(180,205,80,192,192,195);n.addColorStop(0,"#fff3ce"),n.addColorStop(.9,"#ead1a5"),n.addColorStop(1,"#966636"),t.fillStyle=n,t.fillRect(0,0,384,384),t.translate(192,192),t.fillStyle="#34231c",t.strokeStyle="#986d3c",t.lineWidth=2,t.beginPath(),t.arc(0,0,168,0,Math.PI*2),t.stroke(),t.textAlign="center",t.textBaseline="middle",t.font="bold 36px Georgia,serif";for(let s=0;s<60;s++){if(!i&&s>21&&s<39)continue;let r=s*Math.PI/30;t.save(),t.rotate(r),!i&&s>13&&s<22&&(t.fillStyle="#b83521"),s%5===0?t.fillRect(-3,-165,6,20):t.fillRect(-1.5,-165,3,9),t.restore(),i&&s%5===0&&t.fillText(String(s/5||12),120*Math.sin(r),-120*Math.cos(r))}return t.font="bold 19px Georgia,serif",t.fillText(i?"QRC":"PRESS",0,i?61:85),e}function md(i){let{ctx:t,texture:e}=Uc(1024,620);t.fillStyle="#f4d697",t.fillRect(0,0,1024,620),t.scale(1024/720,620/436);let n=[...document.querySelectorAll("#rail-line path")].map(o=>new Path2D(o.getAttribute("d")));function s(){t.strokeStyle="#b33821",t.lineWidth=5;for(let o of n)t.stroke(o);t.strokeStyle="#815734",t.lineWidth=2,t.strokeRect(8,8,704,420),e.needsUpdate=!0}s();let r=new Image;return r.onload=()=>{t.globalAlpha=.85,t.drawImage(r,0,0,720,436),t.globalAlpha=1,s(),i()},r.src="./assets/railway/survey.svg",e}function gd(){let{ctx:i,texture:t}=Uc(128,128),e=i.createRadialGradient(64,64,10,64,64,64);return e.addColorStop(0,"#210e04ce"),e.addColorStop(.55,"#210e0475"),e.addColorStop(1,"#210e0400"),i.fillStyle=e,i.fillRect(0,0,128,128),new ze({map:t,transparent:!0,depthWrite:!1})}function xd(){let t={vertexColors:!0,envMap:pd(),combine:Ba},e=new Ye({vertexColors:!0,map:dd(),specular:7816236,shininess:57}),n=new Ye({...t,specular:16767633,shininess:68,reflectivity:.47}),s=new Ye({...t,specular:11392438,shininess:124,reflectivity:.15}),r=new Ye({vertexColors:!0,specular:1380371}),o=new Ye({vertexColors:!0,specular:5323042,shininess:36}),a=new ze({vertexColors:!0});return{wood:e,metal:n,enamel:s,matte:r,livery:o,luminous:a}}function _d(i,t,e){let{metal:n,enamel:s,luminous:r}=e,o=new Qr(16774633,12949640),a=new Ks;a.position.set(-2,2,3);let c=new Ks(16769971);c.position.set(-2.8,3.4,-3.3),c.shadow.mapSize.set(1024,1024),Object.assign(c.shadow.camera,{left:-1.85,right:1.85,bottom:-1.25,top:1.25,near:.1,far:10}),c.shadow.camera.updateProjectionMatrix(),c.shadow.normalBias=.0032,c.shadow.bias=-53e-5,c.shadow.radius=1.15,c.shadow.autoUpdate=!1,i.add(o,a,c),i.traverse(p=>{!(p instanceof Zt)||!p.material.isMeshPhongMaterial||(p.castShadow=p.receiveShadow=!0,p.material.shadowSide=Be)});let l=new no(16758877,.1,1.38,1.24);l.position.set(-.177,.21,.025);let h=new eo(16764800,.3,1.5,1.01,.87,1);h.position.set(-.177,.285,0),h.target.position.set(-.59,0,.19),t.add(l,h,h.target);let u=new zt(16775146),f=new zt(9550079),d=new zt(16754535),g=new zt(16772306),x=0;function m(p,_,y,v,E){let A=Math.max(_.y,y),I=(1-A)*(1-.97*_.z),P=v?.26+.74*A+.34*_.x+.19*_.z:0;o.color.copy(u).lerp(f,A),o.intensity=1.35-.59*A-.13*_.z,a.color.copy(g).lerp(d,_.x),a.intensity=(1-A)*(1.45-.64*_.z)+.11,c.color.copy(g).lerp(d,_.x),c.intensity=(E?1.32:2.82)*I,c.castShadow=!E,!E&&x!==p&&(c.shadow.needsUpdate=!0,x=p),l.intensity=.24*P,h.intensity=(.61+1.25*A)*P,r.color.set(v?"#ffffff":"#6e583d");let S=.95-.81*A-.32*_.z*(1-A)+.17*P;return n.reflectivity=.32*S,s.reflectivity=.115*S,P}return{update:m,invalidate(){x=0}}}function vd(i,t,e,n,s){let r=t%360,o=Xt.smoothstep,a=o(r,90,135)-o(r,286,336),c=o(r,150,196)-o(r,244,286),l=Math.floor(t/267),h=Me(e^Math.imul(l+1,2654435761));h();let u=t%267-(78+107*h()),f=o(u,0,14)-o(u,32+h()*18,65);return i.set(n==="auto"?a-c:+(n==="dusk"),n==="auto"?c:+(n==="night"),s==="auto"?f:+(s==="rain"))}function yd(i,t){let e=Me(7729),n=new Float32Array(6500*6);for(let h=0;h<n.length;h+=6)for(let u=0;u<3;u++)n[h+u]=n[h+u+3]=e();let s=new ye;s.setAttribute("position",new ge(n,3));let r=new D,o=new D,a=new be({uniforms:{offset:{value:r},velocity:{value:o},atmosphere:{value:i},portal:{value:t}},transparent:!0,depthWrite:!1,vertexShader:`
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
      }`,fragmentShader:`
      uniform vec3 atmosphere;
      varying float opacity;
      void main(){
        gl_FragColor=vec4(mix(vec3(.77,.9,1.),vec3(.33,.58,.92),atmosphere.y),opacity);
        #include <colorspace_fragment>
      }`}),c=new Br(s,a);c.frustumCulled=!1,c.renderOrder=12;function l(h,u,f){c.visible=i.z>.001,r.set(u*1.5%40,-u*14%26,h%40),o.set(1.5,-14,f)}return{mesh:c,update:l}}function bd(i){let e=Me(931),n=Float32Array.from({length:740},e),s=new io,r=new Ie(2,2);s.setAttribute("position",r.attributes.position),s.setIndex(r.index),s.setAttribute("seed",new Ci(n,4)),s.instanceCount=185;let o={seconds:i,aspect:{value:1},strength:{value:0},side:{value:1}},a=new be({transparent:!0,depthTest:!0,depthWrite:!1,uniforms:o,vertexShader:`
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
      }`,fragmentShader:`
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
      }`}),c=new Zt(s,a);c.frustumCulled=!1,c.renderOrder=13;function l(h,u,f){c.visible=h>.001,o.aspect.value=u,o.strength.value=h,o.side.value=f?-1:1}return{mesh:c,update:l}}function Md(i,t){let e=new D,n={reflected:{value:e},amber:{value:!1},glow:{value:0},size:{value:1},dusk:{value:0},wet:{value:0}},s=new Zt(new Ie(2,.82),new be({uniforms:n,depthWrite:!1,transparent:!0,vertexShader:`
      varying vec2 paneUV;
      varying vec3 world;
      void main(){
        paneUV=uv;
        world=(modelMatrix*vec4(position,1.)).xyz;
        gl_Position=projectionMatrix*viewMatrix*vec4(world,1.);
      }`,fragmentShader:`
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
      }`}));s.position.set(-.2875,.1465,-.005),s.renderOrder=1;let r=bd(t);r.mesh.position.copy(s.position),r.mesh.position.z=-.002,i.add(s,r.mesh);function o(a,c,l,h,u,f){n.amber.value=f,e.set(-.177,.253,0),a.localToWorld(e),n.size.value=a.scale.x,n.glow.value=c*(.29+.71*l),n.dusk.value=l,n.wet.value=h,r.update(h,i.scale.x,u)}return{update:o}}var hr="#102f35",de="#f3bb58",Ce="#b27634",en="#29313b",Td="#ffe6a4",lr="#191f2a",wd="#9d3831",Fc=i=>i===de||i===Ce||i==="#ecce96"?2:1,Xv=new Set(["#64777a","#516368","#374851","#293941"]),qv=i=>Xv.has(i)?3:Fc(i)===2?5:4;function Ed(i,t){i.box(lr,0,.85,0,2.48,.43,t),i.box(en,0,1.06,0,2.84,.15,t+.08),i.box(Ce,0,1.16,0,2.82,.05,t);for(let e of[-1,1]){i.box(wd,0,.89,e*t/2,2.8,.29,.15);for(let n of[-1,1])i.tube(lr,n*.91,.85,e*(t/2+.18),.105,.38,"z"),i.tube(en,n*.91,.85,e*(t/2+.36),.19,.1,"z");i.box(lr,0,.62,e*(t/2+.21),.3,.16,.56)}}function Sd(i){let t=new ce(Fc);for(let e of[-1,1]){t.tube(lr,e*.91,0,0,i,.27,"x",1,24),t.tube("#94908a",e*1.055,0,0,i*.93,.03,"x",1,24),t.tube(en,e*1.08,0,0,i*.82,.04,"x",1,24);for(let n=0;n<6;n++)t.box(wd,e*1.12,0,0,.07,i*1.65,.067,n*xt/6);t.tube(de,e*1.17,0,0,.14,.1,"x")}return t.mesh()}function Yv(i){let t=s=>4.015-.164*s*s,e=s=>s<-.7?"#64777a":s<.34?"#516368":s<1.08?"#374851":"#293941";for(let s=0;s<28;s++){let r=-1.52+3.04*s/28,o=-1.52+3.04*(s+1)/28,a=t(r),c=t(o);i.patch([r,a,-4.14],[r,a,4.14],[o,c,4.14],[o,c,-4.14],[e(r),e(r),e(o),e(o)]);for(let l of[-1,1]){let h=4.14*l;i.quad(hr,[r,a,h],[o,c,h],[o,3.575,h],[r,3.575,h]),i.quad(de,[r,a+.02,h+l*.016],[o,c+.02,h+l*.016],[o,c-.049,h+l*.016],[r,a-.049,h+l*.016])}for(let l of[-4.12,-2.1,0,2.1,4.12])i.beam(Math.abs(l)>4?Ce:"#24363c",[r,a+.006,l],[o,c+.006,l],.044,.062)}for(let s of[-1,1])i.box(hr,s*1.495,3.6,0,.073,.09,8.28),i.tube(de,s*1.52,3.575,0,.023,8.29,"z",1,10);for(let s of[-3,-1,1,3])i.tube(en,0,4.044,s,.238,.087,"y",.78),i.tube("#243239",0,4.134,s,.148,.134),i.tube(Ce,0,4.236,s,.24,.09,"y",.45),i.tube(de,0,4.201,s,.247,.022)}function Zv(i,t,e){let n=(s,r,o,a)=>{let c=t*r,l=2.997;i.quad(s,[c,a,e-o],[c,l,e-o],[c,l,e+o],[c,a,e+o]);for(let h=0;h<12;h++){let u=h*xt/12,f=(h+1)*xt/12;i.tri(s,[c,l,e],[c,l+o*Math.sin(u),e+o*Math.cos(u)],[c,l+o*Math.sin(f),e+o*Math.cos(f)])}};i.box(hr,t*1.34,2.77,e,.068,1.34,.975),n(de,1.382,.45,2.14),n("#784131",1.396,.404,2.185),i.illuminate(()=>n("#739ca6",1.408,.358,2.23)),i.illuminate(()=>i.patch([t*1.42,2.23,e-.355],[t*1.42,2.23,e+.355],[t*1.42,2.96,e+.355],[t*1.42,2.96,e-.355],["#d18844","#d18844","#ffe5a1","#ffe5a1"])),i.box(Ce,t*1.435,2.978,e,.042,.048,.746),i.box("#895128",t*1.44,2.14,e,.135,.065,.956),i.box(de,t*1.45,2.19,e,.127,.033,.903);for(let s of[-1,1]){let r=t*1.439;i.beam(de,[r,2.995,e],[r,3.25,e+s*.25],.024),i.tri(Td,[r,2.955,e+s*.35],[r,2.955,e+s*.172],[r,2.45,e+s*.35]),i.box(Ce,t*1.346,1.72,e+s*.475,.029,.54,.025)}i.box(de,t*1.37,1.72,e,.03,.11,.11,xt/4)}function Ad(i){let t=new ce(qv);Ed(t,8),t.box(i,0,2.38,0,2.67,2.45,7.91);for(let e of[1.29,1.38,2.05,3.49,3.58])t.box(de,0,e,0,2.72,.037,7.99);for(let e of[-1,1]){for(let n=-3;n<=3;n++)Zv(t,e,n*1.08);for(let n of[-1.29,-.55,.55,1.29])t.box(Ce,n,2.37,e*3.97,.048,2.35,.055);t.box(hr,0,2.32,e*3.99,1,2.3,.065),t.box(Ce,0,2.77,e*4.04,.83,1.23,.06),t.illuminate(()=>t.box(Td,0,2.77,e*4.08,.72,1.12,.03)),t.illuminate(()=>t.box("#e69d54",0,2.56,e*4.1,.7,.65,.02)),t.box(Ce,0,2.78,e*4.12,.045,1.13,.035),t.box(Ce,0,2.92,e*4.12,.75,.04,.035);for(let n of[-1,1]){t.box(hr,n*.94,2.668,e*3.966,.586,1.388,.042);for(let s of[2.14,3.21])t.tube(Ce,n*.76,s,e*4.058,.057,.184,"z",1,10),t.tube(de,n*.76,s,e*4.155,.048,.042,"z",1,10);t.tube(de,n*.76,2.675,e*4.139,.031,1.07,"y",1,10),t.box(en,n*.94,1.453,e*4.07,.46,.082,.31);for(let s=0;s<6;s++)t.tube(de,n*1.286,1.46+s*.38,e*4.008,.034,.044,"z",1,8);t.tube(en,n*.94,1.64,e*4.04,.206,.22,"z"),t.tube(de,n*.94,1.64,e*4.16,.173,.05,"z"),t.ball("#ff3821",n*.94,1.64,e*4.2,.15,.15,.09),t.illuminate(()=>t.ball("#fff6b2",n*.94,1.675,e*4.28,.064,.064,.02)),t.beam(de,[n*.63,3.31,e*4.02],[n*1.22,2.78,e*4.02],.036);for(let s=0;s<3;s++)t.box(de,n*(.29-s*.038),1.79-.086*s,e*4.07,.35-.075*s,.045,.05,0,0,n*.22);for(let s=0;s<3;s++)t.box(en,n*1.32,.46+.23*s,e*3.52,.37,.08,.72)}t.box(Ce,.392,2.052,e*4.073,.068,.206,.085),t.tube(de,.318,2.067,e*4.13,.031,.204,"x"),t.box(Ce,0,1.218,e*4.097,1.035,.064,.28),t.box(de,0,1.72,e*4.09,.235,.235,.065,0,0,xt/4),t.box(i,0,1.72,e*4.13,.145,.145,.035,0,0,xt/4)}return Yv(t),t.mesh()}function Cd(i){let t=new ce(Fc);Ed(t,8),t.tube(hr,0,2.12,-.95,1.03,5.56,"z",1,32);for(let e=-3;e<=1;e++)t.tube(de,0,2.12,e,1.065,.083,"z",1,32);t.tube(en,0,2.12,-3.71,1.055,.36,"z"),t.tube(Ce,0,2.12,-3.92,.87,.09,"z"),t.tube(lr,0,2.12,-4,.79,.12,"z"),t.tube(de,0,2.12,-4.09,.28,.09,"z");for(let e=0;e<16;e++){let n=2*xt*e/16;t.tube(Ce,Math.cos(n)*.703,2.12+.703*Math.sin(n),-4.076,.042,.066,"z",1,8)}t.tube(en,0,3.207,-3.854,.248,.416,"z",1,24),t.tube(de,0,3.207,-4.08,.218,.072,"z",1,24),t.illuminate(()=>t.ball("#fff7ce",0,3.207,-4.12,.179,.179,.058)),t.tube(en,0,3.58,-2.83,.31,1.55,"y",1.38);for(let e of[3.27,4.06,4.29])t.tube(Ce,0,e,-2.83,.49,.13);t.tube(lr,0,4.42,-2.83,.53,.15),t.box(i,0,2.35,2.73,2.68,2.49,2.49),t.box(en,0,3.73,2.73,3,.26,2.95),t.box(de,0,3.59,2.73,2.92,.055,2.94);for(let e of[-1,1]){t.box(Ce,e*1.35,2.82,2.75,.06,1.25,1.83),t.box("#487380",e*1.39,2.82,2.75,.045,1.09,1.68),t.box(de,e*1.43,2.82,2.75,.035,1.09,.065);for(let n of[1.83,2.62])t.tube(Ce,e*1.03,n,-1,.065,5.28,"z");t.box(en,e*1.377,1.296,-1.2,.294,.132,5.17);for(let n of[-3,-2,-1,0,1])t.tube(de,e*1.03,2.62,n,.096,.091,"z"),t.tube(Ce,e*1.03,1.83,n,.102,.11,"z");t.tube(de,e*1.354,1.978,1.659,.037,1.562);for(let n of[.502,.774,1.046])t.box(en,e*1.334,n,3.52,.372,.073,.8);t.tube(de,0,3.16,e*.86,.37,.59),t.ball(Ce,0,3.45,e*.86,.37,.27,.37),t.tube(en,e*1.12,.87,-3.18,.29,1.3,"z")}return t.mesh()}var Nc={jade:"#11524b",wine:"#8b3044",blue:"#214a80"};function Fh(i=Nc.jade){let t=Ad(i),e=Sd(.47),n=Sd(.79);return[t,t.clone(),Cd(i)].map((s,r)=>{let o=new fe;o.add(s);let a=(r===2?[-2.95,-1.43,.28,2.02]:[-3.08,-1.99,1.99,3.08]).map(h=>{let u=r===2&&h>-2,f=(u?n:e).clone();return f.position.set(0,u?.82:.5,h),o.add(f),f}),c=new ce(Fc);if(r===2)for(let h of[-1,1])c.box("#ecce96",h*1.25,.82,.3,.09,.13,3.76);if(r===2)for(let h of[-1,1])for(let u of[-1.43,.28,2.02])c.tube(en,h*1.282,.82,u,.134,.136,"x"),c.tube(de,h*1.356,.82,u,.079,.061,"x",1,8);let l=c.mesh();return r===2&&o.add(l),{group:o,body:s,roll(h){for(let u of a)u.rotation.x=-h/(u.position.y-.03);l.position.set(0,.41*Math.cos(-h/.79),.41*Math.sin(-h/.79))}}})}function Rd(i,t){let e=Nc[t],n=Ad(e).geometry,s=Cd(e).geometry;i[0].body.geometry.dispose(),i[2].body.geometry.dispose(),i[0].body.geometry=i[1].body.geometry=n,i[2].body.geometry=s}var Ue="#cf8034",Fe="#ffcb70",Nn="#844421",Ui="#301b17",Bc=-.355;function Nh(i){let t=new ns,e=-1.285-i,n=.71+i,s=-.26-i,r=.553+i,o=.079+i;return t.moveTo(e+o,s),t.lineTo(n-o,s),t.quadraticCurveTo(n,s,n,s+o),t.lineTo(n,r-o),t.quadraticCurveTo(n,r,n-o,r),t.lineTo(e+o,r),t.quadraticCurveTo(e,r,e,r-o),t.lineTo(e,s+o),t.quadraticCurveTo(e,s,e+o,s),t}function Id(i){let t=new ji,e=new Ee(55,1,.025,12),n=(L=t)=>{let N=new fe;return L.add(N),N},s=xd(),{wood:r,metal:o,enamel:a,matte:c,livery:l,luminous:h}=s,u=n(),f=n(),d=n(),g=n(d),x=n(d),m=n(d),p=n(d);d.position.y=Bc;let _=n(),y=Je(_);y.box(r,"#7e4129",[0,-.22,.034],[.76,.92,.064],.028),y.box(c,"#6e1922",[0,-.21,.103],[.715,.84,.11],.047);for(let L=0;L<5;L++){let N=(L-2)*.136;y.box(c,"#9d3831",[N,-.12,.148],[.134,.59,.071],.034);for(let Q of[0,-.19])y.cylinder(o,Nn,[N,Q,.184],.011,.007,"z")}y.box(c,"#94352e",[0,-.52,.369],[.74,.155,.693],.062),y.cylinder(o,Ue,[0,.19,.122],.008,.677,"x"),y.finish();let v=Je(u),E=new Ri;E.moveTo(-6,-4),E.lineTo(6,-4),E.lineTo(6,4),E.lineTo(-6,4),E.closePath(),E.holes.push(Nh(0)),v.add(r,"#994d30",new $r(E),[0,0,0]);let A=n(u),I=n(u),P={lacquer:Je(A),walnut:Je(I)};function S(L,N,Q,j,rt,yt=v){let Rt=new Ri(Nh(L+N).getPoints());Rt.holes.push(Nh(L)),yt.add(j,rt,new Zr(Rt,{depth:Q,bevelSize:.002,bevelThickness:.002,bevelSegments:1}),[0,0,0])}S(0,.012,.022,o,Ui),S(.012,.01,.026,o,Fe),S(.022,.038,.031,l,"#ffffff",P.lacquer),S(.06,.008,.034,o,Ue,P.lacquer),S(.022,.047,.035,r,"#b96637",P.walnut),S(.034,.004,.038,o,Fe,P.walnut),S(.054,.006,.038,r,"#54241c",P.walnut),S(.069,.008,.024,r,"#60311f");for(let L of Object.values(P))L.finish();for(let L of[-.31,.603]){for(let N=0;N<14;N++)v.cylinder(o,Fe,[-1.23+N*.145,L,.039],.005,.007,"z");for(let N of[-.91,.386])v.box(o,Ue,[N,L,.047],[.05,.069,.021],.005),v.cylinder(o,Fe,[N,L,.066],.014,.062,"x"),v.cylinder(o,Ui,[N,L+.022,.06],.004,.004,"z")}for(let L of[-1.772,1.77]){v.box(r,"#70361e",[L,.12,.01],[.69,1.04,.02],.008);for(let N of[-1,1])v.box(o,Nn,[L+N*.31,.12,.023],[.007,.907,.008]),v.box(o,Nn,[L,.12+N*.45,.023],[.62,.006,.008])}v.box(r,"#98442a",[0,.656,.105],[8,.05,.25],.009);for(let L of[.645,.687,.796])v.cylinder(o,Ue,[0,L,.23],.011,8,"x");for(let L=-24;L<=24;L++){for(let N of[-1,1])v.rod(c,"#dda356",[L*.09,.686,.227],[L*.09+N*.09,.796,.227],.0023);L%5===0&&v.cylinder(o,Fe,[L*.09,.738,.233],.009,.127)}for(let L of[-1.25,.57,1.18]){v.box(c,"#64302a",[L,.811,.115],[.52,.25,.19],.025);for(let N of[-1,1])v.box(c,"#331a17",[L+N*.16,.808,.215],[.032,.238,.011],.004),v.box(o,Ue,[L+N*.16,.77,.226],[.037,.037,.009],.003)}v.box(o,Ue,[.77,-.013,.093],[.1,.041,.054],.01),v.cylinder(o,Fe,[.77,-.012,.126],.011,.01,"z"),v.finish(),u.scale.y=.91,u.position.y=-.025;let M=Je(f);M.box(r,"#80432d",[0,.13,.014],[.52,1.02,.023],.01);for(let L of[-.248,.248]){M.cylinder(o,Nn,[L,.14,.05],.013,1.02);for(let N of[-.26,.06,.56])M.cylinder(o,Fe,[L,N,.05],.018,.02)}for(let L of[.052,-.128,.558])M.box(o,Nn,[0,L,.038],[.465,.009,.018]);let T=ud(f,s),R=[],z=[Uh(!0),Uh(!1)];function F(L,N,Q,j=!1){for(let[yt,Rt,C]of[[1,.055,Nn],[.948,.069,Fe],[.878,.08,Ui]])(!j||yt<.9)&&M.cylinder(o,C,[L,N,Rt],yt*Q,.024,"z");M.add(o,Fe,new Sn(Q*.847,.003,8,48),[L,N,.094]);let rt=new Zt(new zr(.84*Q,48),new Ye({map:z[j?0:1]}));rt.position.set(L,N,.093),f.add(rt);for(let yt of j?[.42,.65]:[.67]){let Rt=yt*Q,C=new Zt(new on(.001,j?.006:.004,Rt+.014,8).translate(0,Rt/2-.007,0),new ze({color:j?"#182f37":"#aa3824"}));C.position.set(L,N,.098+R.length*.001),f.add(C),R.push(C)}M.cylinder(o,Ue,[L,N,.11],.009,.014,"z")}F(0,.397,.151,!0),F(-.109,.147,.082),F(.109,.147,.082),M.box(r,"#5f2d1c",[0,-.229,.048],[.44,.19,.064]);for(let L=0;L<3;L++){let N=(L-1)*.145;M.box(c,["#ffda89","#ffedce","#e99067"][L],[N,-.041,.06],[.098,.139,.007]),M.box(o,Ue,[N,.031,.072],[.057,.023,.018],.004);for(let Q=0;Q<4;Q++)M.box(c,"#ab6e48",[N,-.016-Q*.012,.065],[Q===0?.046:.07,.003,.002]);M.cylinder(c,"#a54530",[N+.014,-.081,.066],.012,.002,"z");for(let Q=0;Q<2;Q++){M.box(r,"#bc6838",[N,-.312+Q*.09,.095],[.145,.015,.065]);for(let j=0;j<4+L;j++)M.box(c,j%2?"#e5b785":"#fff1ba",[N+Math.sin(j)*.008,-.3+Q*.09+j*.008,.097],[.111,.007,.046])}}for(let L of[-.218,-.072,.072,.218])M.box(r,"#9e5431",[L,-.229,.092],[.013,.191,.066]);M.finish();let G=Je(t);G.box(r,"#bc7445",[0,Bc-.033,.336],[8,.066,.672],.012),G.box(r,"#894126",[0,Bc-.083,.636],[8,.047,.048],.006),G.box(o,Ue,[0,Bc-.04,.673],[8,.005,.003]);for(let L of[-1.2,-.62,0,.62,1.2])G.rod(o,Nn,[L,-.88,.04],[L,-.458,.627],.026),G.box(r,"#7e3f23",[L,-.92,.041],[.044,.9,.08]);G.finish();let W=gd();function q(L,N,Q,j,rt,yt=.001){let Rt=new Zt(new Ie(j,rt),W);Rt.position.set(N,yt,Q),Rt.rotation.x=-xt/2,L.add(Rt)}let X=Je(m);q(m,0,0,1.13,.7),q(m,-.396,0,.17,.67,.005);let nt=new Zt(new Ie(.82,.496),new Ye({map:md(i)}));nt.rotation.x=-xt/2,nt.position.y=.004,m.add(nt);for(let[L,N]of[[.039,"#c38947"],[.033,"#ffe3a7"],[.026,"#905726"],[.022,"#ffdd92"],[.016,"#784524"]])X.cylinder(c,N,[-.403,.039,0],L,.51-L*.14,"z");for(let L of[-1,1])X.rod(o,Ue,[.18,.016,-.055],[.18+L*.075,.016,.114],.008),X.rod(o,Ui,[.18+L*.075,.016,.114],[.18+L*.088,.01,.146],.0035);X.cylinder(o,Ue,[.18,.019,-.055],.026,.017),X.cylinder(o,Ui,[.18,.03,-.055],.012,.007),X.finish();let at=Je(x);q(x,.026,.012,.44,.54),q(x,-.168,0,.074,.265),at.box(c,"#ffdda2",[0,.029,0],[.207,.039,.28],.005);for(let L of[.009,.055])at.box(c,"#682923",[0,L,0],[.225,.014,.297],.006);at.box(l,"#ffffff",[-.102,.032,0],[.037,.062,.299],.009);for(let L of[-.135,.135])at.box(o,Ue,[.007,.063,L],[.18,.002,.004]),at.box(o,Fe,[.097,.064,L],[.022,.003,.023]);for(let L of[-.081,.096])at.box(o,Ue,[L,.063,0],[.003,.002,.27]);at.box(o,Fe,[0,.064,0],[.052,.003,.052],0,xt/4),at.box(c,Ui,[0,.066,0],[.039,.003,.039],0,xt/4),at.box(o,Fe,[0,.068,0],[.015,.002,.015],0,xt/4),at.box(c,"#4b1d16",[.101,.067,0],[.069,.01,.041],.004),at.box(o,Ue,[.075,.075,0],[.028,.009,.034],.003),at.rod(c,Ui,[-.205,.012,-.107],[-.15,.012,.064],.01),at.rod(o,Fe,[-.15,.012,.066],[-.14,.012,.091],.006),at.finish();let dt=Je(g);q(g,.033,.027,.346,.279),dt.cylinder(c,"#fff3d8",[0,.014,0],.091,.018,"y",.099),dt.cylinder(o,Ue,[0,.024,0],.098,.003),dt.cylinder(c,"#fffceb",[0,.073,0],.037,.099,"y",.065),dt.add(c,"#fff3df",new Sn(.03,.007,8,24),[.063,.082,0]),dt.cylinder(o,Fe,[0,.123,0],.065,.004),dt.cylinder(c,"#662508",[0,.1255,0],.056,.002);for(let L of[.046,.101,.109]){let N=.0375+(L-.024)*.283;dt.cylinder(a,"#174a58",[0,L,0],N,.004,"y",N+.0012)}for(let L=0;L<8;L++){let N=L*xt/4;dt.add(o,Fe,new es(.004,L%2?.009:.015,4).translate(0,.006,0).rotateZ(N).rotateX(-.27),[0,.076,.053])}dt.finish();let At={value:0},Dt=Je(p);q(p,.043,.024,.405,.31),Dt.cylinder(o,Nn,[0,.016,0],.102,.031),Dt.cylinder(o,Fe,[0,.036,0],.102,.014,"y",.088),Dt.cylinder(o,Ue,[0,.063,0],.079,.043,"y",.035);let qt=[[0,.08,0],[.048,.286,0],[-.177,.38,0]];for(let[L,N]of qt.entries())L&&Dt.rod(o,Ue,qt[L-1],N,.011),Dt.cylinder(o,Ue,N,.029,.054,"z"),Dt.cylinder(o,Fe,[N[0],N[1],.03],.014,.009,"z");Dt.cylinder(o,Nn,[-.177,.353,0],.032,.055);let Gt=hd(p,s);Dt.cylinder(a,"#11473d",[0,.028,0],.103,.009),Dt.cylinder(o,Fe,[0,.084,0],.039,.007);for(let[L,N]of qt)Dt.cylinder(o,Nn,[L,N,.038],.008,.006,"z"),Dt.box(o,Ui,[L,N,.042],[.012,.002,.002]);Dt.cylinder(o,Nn,[-.106,.202,.032],.0015,.103);for(let L=0;L<12;L++)Dt.cylinder(o,Fe,[-.106,.246-.008*L,.032],.003,.004);Dt.cylinder(o,Ue,[-.106,.146,.032],.009,.018,"y",.004),Dt.add(h,"#ffedac",new Ln(.053,24,12).scale(1,.58,1),[-.177,.253,0]),Dt.finish();let K=!0,it=_d(t,p,s),vt=Md(u,At),Lt=fd(t,u,g,s),Et;function Jt(L){Et?.lamp===L.lamp&&Et.trim===L.trim&&Et.clock===L.clock||(Et=L,Gt.green.visible=L.lamp==="green",Gt.amber.visible=!Gt.green.visible,T.round.visible=L.clock==="round",T.square.visible=!T.round.visible,A.visible=L.trim==="lacquer",I.visible=!A.visible,it.invalidate())}function re(L,N,Q,j,rt,yt,Rt,C,b,k=!1,Y=!1,et=yt*10,$=0,Pt,ut=Dc){Jt(ut);let Ct=Xt.clamp(N/1.78,.48,1.28),bt=Xt.smoothstep(N,.5,1.55);u.scale.x=Ct,f.position.x=.824*Ct+.271,f.scale.y=.94,_.position.x=f.position.x+.686;let ot=.55+.45*bt;x.scale.setScalar(ot),m.scale.setScalar(ot),p.scale.setScalar(.69+.31*bt),g.scale.setScalar(.72+.28*bt),x.position.set(.368*ot-.05*(1-bt),0,.425),m.position.set(-.308*ot-.024*(1-bt),0,.344),p.position.set(.245+.715*bt,0,.17+.057*bt),g.position.set(.071+.64*bt,0,.114+.1*bt),At.value=yt,Lt.update(N,et,yt,$,Pt),l.color.set(Nc[b]);let mt=it.update(N,Rt,C,K,Y);vt.update(p,mt,Math.max(Rt.y,C),Rt.z*(1-.92*C),k,Gt.amber.visible);let Tt=10.15+yt/30;R[0].rotation.z=-Tt*xt/6,R[1].rotation.z=-Tt*2*xt,R[2].rotation.z=.93+.19*Math.sin(yt*.48),R[3].rotation.z=-.78+.13*Math.sin(yt*.63),e.fov=54*rt,e.aspect=N,e.position.set(0,0,1.57),e.rotation.set(-j,Q,0,"YXZ"),e.updateProjectionMatrix();let St=L.autoClear,pt=L.shadowMap,kt=pt.enabled;try{L.autoClear=!1,pt.enabled=!Y,L.clearDepth(),L.render(t,e)}finally{pt.enabled=kt,L.autoClear=St}}let U=new cs;function st(L){if(U.setFromCamera(L,e),Lt.hit(U))return"journal";let N=U.intersectObjects([x,m,p,g],!0).find(({object:Q})=>Q.parent?.visible&&Q.material!==W);if(N?.object.parent===x)return"journal";if(N?.object.parent===m)return"atlas";if(N?.object.parent===p||N?.object.parent?.parent===p)return"lamp"}function B(){K=!K,i()}return{draw:re,pick:st,toggleLamp:B}}function Oc(i,[t,e,n],s,r,o,a){let l=a()*xt,h=a()*.13-.065,u=Array.from({length:8},(x,m)=>{let p=l+m*2*xt/8,_=s*(.84+a()*.29);return{dx:_*Math.sin(p),dz:_*Math.cos(p),crack:(a()-.5)*1.6}}),f=.53+a()*.23,d=[[0,1.04,o],[f,.76,o],[f+.02,.8,"#844034"],[f+.07,.81,"#d98957"],[.91,.68,o],[.935,.72,"#8e4733"],[.98,.74,"#d98a56"],[1,.63,"#f4ae6a"]],g=[];for(let[x,m,p]of d){let _=u.map(({dx:y,dz:v,crack:E})=>[t+y*m+h*r*x,e+r*x+E+y*h,n+v*m]);for(let y=0;y<8;y++){let v=(y+1)%8;if(g.length){let E=(u[v].dz-u[y].dz+.55*(u[v].dx-u[y].dx))/s,A=E<-.45?"#713c3a":E<0?"#9c533f":p;i.quad(A,g[y],g[v],_[v],_[y])}x===1&&i.tri("#e69b5f",_[y],_[v],[t+h*r,e+r,n])}g=_}}function Pd(i,t,e,n,s,r,o){let a=[t,e+s,n];i.tri("#61832f",[t-.029,e-.04,n-.019],[t+.029,e-.04,n+.019],a),i.bendLast(1);let c=.094+.045*Math.sin(o)**2;for(let l=0;l<5;l++){let h=o+l*2*xt/5,u=f=>[t+c*Math.cos(f),e+s+c*(.35-.77*Math.sin(f)+.25*Math.cos(o+f)),n+c*.73*Math.sin(f)];i.tri(r,a,u(h-.47),u(h+.47)),i.bendLast(3)}}function Bh(i,[t,e,n]){i.tube("#d59535",t,e+.66,n,.97,1.7,"z",1,12);for(let s of[-.54,.54])i.tube("#906035",t,e+.66,n,.99,.078,"z",1,12);for(let s of[-1,1])for(let[r,o]of[[.83,"#f4c45e"],[.59,"#dda342"],[.47,"#f6cb69"],[.18,"#ae6c31"]])i.tube(o,t,e+.66,n+s*(.89-.04*r),r,.014,"z",1,12)}function Dd(i,[t,,e],n,s){let r=t+n*.08;if(i.box("#244453",r,.18,e,.32,1.84,.35),i.box("#cc8a47",r,.92,e,.38,.105,.41),i.box("#f6cf82",r,.64,e,.33,.06,.36),!!s){i.tube("#233d46",r,1.16,e,.1,.53),i.tube("#b46c36",r,1.42,e,.215,.12,"y",.88,8),i.illuminate(()=>i.tube("#ffe7a4",r,1.71,e,.145,.49,"y",1.23,6)),i.tube("#285562",r,2.05,e,.265,.21,"y",.14,6),i.ball("#f7bd57",r,2.19,e,.075,.106,.075,!0);for(let o of[-1,1])i.box("#514036",r,1.72,e+o*.145,.035,.56,.038)}}var po="#ffcc68",di="#d67638",mo="#fff2ca",Ge="#663b32",fi="#254559";function Oh(i){let t=new ce,e=i?23:10,n=i?3.9:3;t.box(mo,0,e/2-3,0,2*n,e+6,2*n);for(let s of[-1,1]){for(let r of[-1,1])t.box(Ge,n*r,e/2,s*n,.39,e,.39);for(let r=2;r<e-3;r+=4){s===1&&t.box(di,0,r-1.7,0,n*2.16,.3,n*2.16);for(let o of[-1,0,1]){t.illuminate(()=>t.box(fi,o*n*.61,r,s*n,1.04,2.38,.28));let a=o*n*.61,c=s*(n+.18);t.illuminate(()=>t.box(fi,n*s,r,a,.28,2.38,1.04));for(let[l,h,u]of[[-1.19,1.38,Ge],[.48,1.11,di],[1.19,1.36,Ge]])t.box(u,a,r+l,c,h,.12,.18),t.box(u,c,r+l,a,.18,.12,h)}}if(i){for(let[r,o,a]of[[Ge,3,.1],[po,2.77,.27],[mo,2.49,.4]])t.tube(r,0,e-4,s*(n+a),o,.2,"z",1,32),t.tube(r,s*(n+a),e-4,0,o,.2,"x",1,32);for(let r=0;r<12;r++){let o=r*xt/6,a=2.15*Math.sin(o),c=e-4+2.15*Math.cos(o);t.box(Ge,a,c,s*(n+.56),.16,.42,.1,0,0,-o),t.box(Ge,s*(n+.56),c,a,.1,.42,.16,o)}for(let r of[-.8,1.16])t.box(Ge,Math.sin(r)*.87,e-4+Math.cos(r)*.87,s*(n+.62),.14,1.94,.1,0,0,-r),t.box(Ge,s*(n+.62),e-4+Math.cos(r)*.87,Math.sin(r)*.87,.1,1.94,.14,r)}}t.box(Ge,0,e,0,2*n+.8,.7,2*n+.8),t.box(po,0,e+.45,0,2*n+.6,.25,2*n+.6),t.ball(di,0,e+.42,0,n*1.03,n*1.41,n*1.03);for(let s=0;s<12;s++){let r=s*xt/6;for(let o=0;o<5;o++){let a=o*xt/10,c=a+xt/10;t.beam(po,[n*1.04*Math.cos(a)*Math.cos(r),e+.42+n*1.42*Math.sin(a),n*1.04*Math.cos(a)*Math.sin(r)],[n*1.04*Math.cos(c)*Math.cos(r),e+.42+n*1.42*Math.sin(c),n*1.04*Math.cos(c)*Math.sin(r)],.1)}}return t.tube(Ge,0,e+n*1.7,0,n*.21,n),t.tube("#307377",0,e+n*2.6,0,n*.38,n*1.2,"y",0),t.ball(po,0,e+n*3.2,0,.36),t.mesh()}function zc(i){let t=new ce,e=Me(844*i+382);if(t.tube("#614531",0,2.1,0,.38,5.8,"y",.51,7),i===0){let n=["#205d51","#2e7550","#40894d","#6ba448","#92ba45"];for(let s=0;s<n.length;s++){let r=2.14-s*.34,o=1.68+s*1.22;t.tube(n[s],0,o+1.16,0,r*.89,2.68,"y",.02,10);for(let a=0;a<9;a++){let c=a*2*xt/9+s*1.65,l=r*(.89+e()*.25),h=o-e()*.43,u=l*Math.sin(c),f=l*Math.cos(c),d=n[Math.min(4,s+(a%4===1?1:0))],g=.32*f,x=-.32*u;t.tri(d,[0,o+2.1,0],[u*.66+g,o+.24,f*.66+x],[u,h,f]),t.tri(n[s],[0,o+2.1,0],[u,h,f],[u*.66-g,o+.24,f*.66-x])}}}else{let n=i===1,s=n?["#215748","#398054","#70a844","#bdd951"]:["#446b45","#699742","#a7c740","#e1dc62"];for(let r=0;r<15;r++){let o=r*2.4,a=(n?2.6:2.14)*Math.sqrt(r/15),c=a*Math.sin(o),l=a*Math.cos(o),h=6.92-a*(n?.85:1.09)+e()*1.1;if(r%2===0){let f=[c*.65,h-1.68,l*.65];t.beam("#563d32",[0,1.86+e(),0],f,.24),t.beam("#80543a",f,[c,h,l],.145)}let u=1.31+e()*.67;t.ball(s[0],c,h-.83,l,u,1.32,u*.91,!0),t.ball(s[1],c-.18,h,l,u*1.03,1.24,u,!0),t.ball(s[2],c-.38,h+.56,l+.14,u*.87,.96,u*.84,!0);for(let f=0;f<5;f++){let d=f*1.26+o,g=c-.36+u*.74*Math.sin(d),x=l+u*.74*Math.cos(d),m=h+.51+e()*.64,p=s[f%3===0?3:2];t.tri(p,[g-.47,m,x],[g+.41,m-.18,x+.15],[g,m+.33,x+.28]),t.tri(p,[g,m-.14,x-.56],[g+.2,m+.34,x],[g+.1,m,x+.35])}}}return t.mesh()}function Ld(){let i=new ce;i.ball("#555763",0,-8,0,9,5.3,8,!0),i.ball("#819763",0,-4.88,0,6.5,1.61,6,!0),i.tube("#725e53",0,-3.12,0,3.6,2.47,"y",.87);for(let t=0;t<5;t++){let e=2.8-t*.238;i.tube(t%2===1?"#c33829":mo,0,-.18+t*3.48,0,e,3.49,"y",(e-.238)/e,24),i.box(fi,0,t*3.48,e-.089,.48,1.05,.17)}for(let t=0;t<9;t++){let e=t*2*xt/9;i.ball(t%2?"#656777":"#848382",Math.cos(e)*6.2,-7.8,Math.sin(e)*6,2.4,2.1+t%3,2,!0)}for(let t of[1.56,5.04,8.52,12,15.48])i.tube("#883e32",0,t,0,2.75-t*.068,.13,"y",1,24);i.tube(fi,0,15.55,0,2.52,.46,"y",1,24),i.illuminate(()=>i.tube(po,0,16.93,0,1.27,2.45,"y",1,20)),i.tube("#c13722",0,18.91,0,1.94,1.6,"y",.06,24),i.tube(Ge,0,19.97,0,.087,1.69);for(let t=0;t<16;t++){let e=t*xt/8,n=Math.cos(e),s=Math.sin(e);i.box(fi,n*2.27,16.12,s*2.27,.097,.95,.097),i.beam(fi,[n*2.27,16.58,s*2.27],[Math.cos(e+xt/8)*2.27,16.58,Math.sin(e+xt/8)*2.27],.076),t%2===0&&i.box(fi,n*1.4,16.93,s*1.4,.13,2.45,.13)}return i.mesh()}function Ud(){let i=new ce,t=new ce;i.tube("#f5deae",0,4.3,0,3.4,15.3,"y",.56,16),i.tube(Ge,0,11.93,0,2.52,.52),i.tube("#bb4932",0,13.91,0,2.68,3.47,"y",.05,16),i.tube(Ge,0,10,1.4,.33,3.06,"z");for(let e of[2,6,9])i.box(fi,0,e,2.86-e*.088,.75,1.35,.34);for(let e of[3.6,7.42])i.tube(di,0,e,0,3.15-e*.09,.22);i.tube(Ge,0,3.54,0,2.91,.22,"y",1,16);for(let e=0;e<16;e++){let n=e*xt/8,s=n+xt/8,r=2.84*Math.sin(n),o=2.84*Math.cos(n);i.box(Ge,r,4,o,.1,1,.1),i.beam(mo,[r,4.45,o],[2.84*Math.sin(s),4.45,2.84*Math.cos(s)],.11)}t.tube(di,0,0,0,.68,.75,"z");for(let e=0;e<4;e++){let n=xt/2*e,s=(r,o,a,c,l,h)=>t.box(r,o*Math.cos(n)-a*Math.sin(n),o*Math.sin(n)+a*Math.cos(n),h,c,l,.13,0,0,n);s(mo,.78,5.38,1.53,6.18,0),s(Ge,0,4.39,.19,8.78,.11),s(di,1.55,5.35,.078,6.26,.11);for(let r=0;r<6;r++)s("#9d693f",.78,2.44+r*1.16,1.58,.075,.13)}return{tower:i.mesh(),sails:t.mesh()}}function Fd(){let i=new ce;i.box("#98503b",0,2.9,0,10,13.8,9),i.box("#324550",0,10,0,10.7,1.05,9.58);for(let t of[1,4,7]){i.box("#d28347",0,t-1.24,0,10.25,.33,9.24);for(let e of[-1,1])for(let n=-2;n<=2;n++){let s=n%2===0?fi:"#ffbd50";i.box(s,5*e,t,n*1.69,.24,1.89,1),i.box(s,n*1.83,t,4.5*e,1,1.89,.24)}}for(let t of[-1,1]){for(let e of[1.8,4.8,7.8])i.box("#ef9351",t*5.14,e,0,.13,.105,9.1),i.box("#ef9351",0,e,t*4.64,10,.105,.13);for(let e of[-4.22,-.84,.84,4.22])i.box("#583733",t*5.08,4.55,e,.34,9.96,.23);for(let e of[10.66,11.4])i.box(di,0,e,t*4.61,10.6,.092,.085);for(let e=-4;e<=4;e++)i.box(Ge,e*1.29,10.96,t*4.61,.08,1,.09)}for(let t of[-2.55,2.55]){for(let n of[-1,1]){let s=Math.sign(t)*4.19;i.tube(di,s,5,n*4.62,.19,10,"y",1,8),i.box("#583731",t,4.6,n*4.61,.24,9.5,.22)}let e=t<0?14:9;i.tube("#593942",t,10+e/2,0,1.13,e,"y",.65);for(let n of[10.52,10+e*.67,9.87+e])i.tube(di,t,n,0,1.18,.62)}return i.mesh()}var zh=-6.4;function Nd(i,t){let e=Me(i^Math.imul(t+1,2654435761));e();let n=t*Le,s=n+Ah+160+oe*Math.floor(e()*3),r=s+(e()<.5?64:96),o=n+cn+128+e()*64,a=t===0||e()<.7,c=t===0||!a||e()<.58,l=t===0?2:1+Math.floor(e()*3),h=18+Math.floor(e()*3),u=n+Ac+96+oe*Math.floor(e()*14),f=Xt.euclideanModulo(t+i,3),d=e()<.5?-1:1,g=Array.from({length:5},(x,m)=>cn/oe-1+m*5+Math.floor(e()*3));return{entrance:s,exit:r,meeting:o,tunnelOpen:a,crossing:c,lighthouse:l,secondBeacon:h,lake:u,landmark:f,lakeSide:d,windmills:g}}function kc(i){let t=Xt.euclideanModulo(i,Le);return zh*Xt.smoothstep(t,Cc,cn)*(1-Xt.smoothstep(t,or-64,or))}function Bd(i,t,e){for(let n=e;n<e+oe;n+=2){let s=kc(n),r=kc(n+2);if(!s&&!r)continue;let o=t(s,n,-.17),a=t(r,n+2,-.17);i.beam("#826657",o,a,3.72,.032);for(let l of[-1,1]){let h=l*.915;i.beam("#5d423a",t(s+h,n,-.058),t(r+h,n+2,-.058),.14,.14),i.beam("#d2c7b4",t(s+h,n,.014),t(r+h,n+2,.014),.135,.032)}for(let l=0;l<3;l++){let h=n+l*2/3;kc(h)<-2.86&&i.box("#69483d",...t(kc(h),h,-.14),2.81,.12,.24,0,Math.atan2(o[0]-a[0],2))}let c=n%Le;if(c===cn||c===or-64){i.tube("#3c3a39",...t(-9,n,2.25),.115,5.4),i.box("#263337",...t(-9,n,4.7),.83,1.65,.49);for(let l of[-1,1])i.tube("#fbcb66",...t(-9,n-l*.255,5),.25,.08,"z"),i.tube("#84ec97",...t(-9,n-l*.255,4.4),.25,.08,"z")}}}function Od(i,t,e,n,s){let r=(u,f,d)=>t(d*Math.cos(xt*f/20),u,4.5+d*Math.sin(xt*f/20)),o=["#645047","#725950","#876957","#96745a"],a="#3c383a",c="#be874e";for(let u=e;u<e+oe;u+=2){let f=u%8===0;for(let d=0;d<20;d++)i.quad(d%2?"#4a4040":"#534744",r(u,d,6),r(u,d+1,6),r(u+2,d+1,6),r(u+2,d,6)),f&&i.beam(a,r(u,d,5.88),r(u,d+1,5.88),.36,.46),(d===5||d===15)&&i.beam(c,r(u,d,5.66),r(u+2,d,5.66),.12);for(let d of[-1,1]){for(let g=0;g<6;g++){let x=g*.85-.6;i.quad(o[(u/2+g)%3],t(6*d,u,x),t(6*d,u+2,x),t(6*d,u+2,x+.85),t(6*d,u,x+.85))}for(let g of[.65,1.03,4.48])i.beam(a,t(5.77*d,u,g),t(5.77*d,u+2,g),.22);if(f){i.box(a,...t(5.86*d,u,2),.46,5,.5);for(let g of[.5,4.28])i.box(c,...t(5.86*d,u,g),.56,.21,.7)}if(u%8===4){i.box(a,...t(5.66*d,u,3.27),.9,1.32,.38),i.tube("#fff3ab",...t(5.18*d,u,3.27),.268,1.08);for(let g of[2.7,3.84])i.tube(c,...t(5.18*d,u,g),.37,.16)}}}let l=Me(e*7919),h=Me(e*3449);i.exteriorRock(()=>{for(let u=0;u<3;u++){let f=e+10+u*6;for(let d=-4;d<=4;d++){let g=Math.abs(d)<=1?12.4:-3,x=19+l()*11-Math.abs(d)*1.24;Oc(i,t(d*10,f,g),8.1,x-g,l()>.5?"#ba6947":"#a75a42",h)}}});for(let u of[n,s]){if(u===n?e!==u:e+oe!==u)continue;let f=u===n?-1:1;for(let d of[-1,1]){i.box("#775447",...t(d*12,u,5),12,12,2);for(let g=0;g<9;g++)i.box(o[(g+1)%4],...t(d*12.7,u+f*1.05,.3+g*1.28),9.8,1.25,.2);for(let g of[8,15]){i.box("#674539",...t(d*g,u+f*1.29,5.8),1.19,13.6,.84);for(let x of[.5,5,10.75,12.25])i.box(c,...t(d*g,u+f*1.29,x),1.53,.25,1.08)}for(let g=0;g<7;g++)i.box(o[g%4],...t(d*6.69,u+f,.35+g*.65),1.43,.635,1.17);i.box(a,...t(d*6.72,u+f,4.42),1.75,.31,1.35)}for(let d=0;d<20;d++){let g=r(u,d,6),x=r(u,d+1,6);i.quad("#775447",g,x,[x[0],12,x[2]],[g[0],12,g[2]]),i.beam(o[d%4],r(u+f*.7,d,6.63),r(u+f*.7,d+1,6.63),1.36,1.55),i.beam(c,r(u+f*1.53,d,6.06),r(u+f*1.53,d+1,6.06),.13)}i.box("#6d4941",...t(0,u,12.3),34,2.7,3),i.box(a,...t(0,u,13.8),35,.48,3.38),i.tube(c,...t(0,u+f*1.58,12),1.12,.37,"z",1,24),i.tube(a,...t(0,u+f*1.8,12),.91,.16,"z",1,24),i.box("#ffda86",...t(0,u+f*1.92,12),.95,.95,.13,0,0,xt/4)}}var On="#253b42",ln="#70412d",pi="#ffedc9",Bn="#dc9842",Gc="#ffe699",kh="#326578",Jv="#fff8d6";function Gd(i,t,e,n){for(let o=e;o<e+32;o+=2){for(let[a,c,l,h]of[[2.14,12,.92,"#d7b085"],[2.14,.44,.94,pi],[2.82,.12,.95,"#ffb63d"]])i.quad(h,t(a,o,l),t(a+c,o,l),t(a+c,o+2,l),t(a,o+2,l));i.quad("#755141",t(2.14,o,-.42),t(2.14,o,.92),t(2.14,o+2,.92),t(2.14,o+2,-.42)),i.beam("#9b7252",t(2.14,o,.66),t(2.14,o+2,.66),.09,.14)}let s=e<n?e:e+32;i.box("#9d7354",...t(8.1,s,.28),11.94,1.26,.14);let r=e<n?e+4:e+28;i.tube(On,...t(5.38,r,2.97),.081,4.1),i.tube(Bn,...t(5.38,r,1.49),.135,1.16),i.tube(On,...t(5.38,r,5.04),.38,.16),i.illuminate(()=>i.tube(Gc,...t(5.38,r,5.52),.28,.86,"y",1.24,6)),i.tube(On,...t(5.38,r,6.13),.53,.43,"y",.13,6)}function zd(i,t,e,n,s){let r=s?"z":"x",o=(a,c,l)=>s?[t+Math.sign(n)*a,e+c,n+Math.sign(n)*l]:[t-l,e+c,n+a];i.tube(On,...o(0,0,0),1.62,.24,r,1,32),i.tube(Bn,...o(0,0,.14),1.49,.088,r,1,32),i.illuminate(()=>i.tube(Jv,...o(0,0,.2),1.31,.072,r,1,32));for(let a=0;a<12;a++){let c=a*xt/6;i.beam(ln,o(Math.sin(c)*.97,Math.cos(c)*.97,.27),o(Math.sin(c)*1.19,Math.cos(c)*1.19,.27),.077)}for(let a of[-1.07,.83])i.beam(On,o(0,0,.31),o(Math.sin(a)*(a<0?.72:1),Math.cos(a)*(a<0?.72:1),.31),.086);i.ball(Bn,...o(0,0,.32),.13)}function kd(i,t,e){for(let[n,s,r,o]of[[1.26,1.37,.65,"#ac5434"],[1.83,1.14,.48,"#386263"]]){i.box(o,t,n,e,.77,r,s);for(let a of[-1,1])i.box("#c49254",t,n,e+a*s*.32,.795,r+.02,.09),i.box(Gc,t-.41,n+.056,e+a*s*.32,.03,.13,.15);i.box(ln,t,n+r*.5+.046,e,.12,.116,.36)}}function Gh(i){let t=new ce,e=i?"#147273":"#8f3336",n=i?"#b84a32":"#345665";t.box(pi,12,4,0,8,8.6,25);for(let s of[-1,1]){let r=s*12.51;t.tri(pi,[8,8.29,r],[16,8.29,r],[12,11.45,r]),t.box(n,12+s*2.33,9.65,0,5.99,.36,27.4,0,0,-s*.635),t.box(ln,12+s*4.67,7.83,0,.25,.32,27.5);for(let o of[-2.6,0,2.6])t.box(ln,12+o,4.45,r,1.78,4.07,.27),t.illuminate(()=>t.box(kh,12+o,4.45,r+s*.16,1.5,3.8,.12)),t.box(pi,12+o,4.45,r+s*.24,.083,3.8,.082),t.box(pi,12+o,5.1,r+s*.24,1.55,.083,.082);for(let o=-6;o<=6;o++)t.box(Bn,12+s*2.33,9.84,o*2.13,6,.064,.067,0,0,-s*.635)}t.tube(ln,12,11.49,0,.17,27.6,"z");for(let s=-4;s<=4;s++){let r=s*2.9;t.box(ln,7.94,4,r,.23,8,.22),t.box(e,7.86,1.43,r,.28,1,2.92),t.box(On,7.84,3.34,r,.24,2.73,1.81),t.illuminate(()=>t.box(s%3?kh:"#ffbc62",7.67,3.34,r,.12,2.45,1.53)),t.box(pi,7.58,3.34,r,.08,2.5,.098),t.box(pi,7.58,3.73,r,.08,.099,1.56),t.box(ln,7.6,1.94,r,.65,.14,2.04),t.box(ln,7.86,6.81,r,.22,1.3,1.59),t.box(kh,7.71,6.81,r,.09,1.08,1.37)}t.box(pi,11,10.44,0,4.73,6.57,4.73);for(let s of[-1,1])for(let r of[-1,1])t.box(ln,11+s*2.33,11,r*2.33,.28,5.39,.28);for(let s of[9.5,13.79])t.box(e,11,s,0,5.35,.43,5.35);for(let s of[-1,1])zd(t,11,11.65,s*2.44,!0);zd(t,8.55,11.65,0,!1),t.tube(Bn,11,14.26,0,2.74,.38),t.ball(e,11,14.26,0,2.61,3.05,2.61);for(let s=0;s<12;s++){let r=s*xt/6,o=a=>[11+Math.cos(r)*2.66*Math.cos(a*xt/10),14.26+3.1*Math.sin(a*xt/10),Math.sin(r)*2.66*Math.cos(a*xt/10)];for(let a=0;a<5;a++)t.beam(Bn,o(a),o(a+1),.087)}if(t.tube(Bn,11,17.94,0,.4,1.73,"y",.08),t.ball(Gc,11,18.94,0,.24),!i){for(let s of[-1,1]){let r=s*9.7;t.box("#924635",13.1,10.45,r,1.42,4.62,1.43);for(let o of[11.96,12.69])t.box(ln,13.1,o,r,1.78,.28,1.78);for(let o of[-1.29,1.29])t.box(e,12+o,4.4,s*12.81,.76,3.77,.09)}t.box("#b96838",10,2.97,21,6,4.55,6.4),t.box(n,10,5.31,21,7,.44,7.6),t.box(ln,6.91,2.62,21,.22,3.37,3.87);for(let s of[-1.74,0,1.74])t.box(pi,6.75,2.62,21+s,.14,3.37,.16);for(let s of[0,1,2])t.box("#c9995e",5.85,1.44+(s===2?1:0),19.12+s*.97,1.1,1.05,1.31)}t.box(e,6.09,5.37,0,5.91,.26,34,0,0,.104),t.box(Bn,3.15,5.06,0,.15,.24,34.11);for(let s=-16;s<=16;s++)t.box(On,6.1,5.51,s,5.98,.091,.12,0,0,.104);for(let s=-3;s<=3;s++){let r=5*s;t.tube(e,4.75,2.99,r,.115,4.14);for(let o of[-1,1])t.beam(e,[4.75,3.65,r],[4.75,5.13,r+o*1.5],.134);for(let o of[1.17,3.62,4.89])t.tube(Bn,4.75,o,r,.19,.25);t.tube(ln,3.58,4.78,r,.044,.55),t.illuminate(()=>t.ball(Gc,3.58,4.39,r,.22,.31,.22)),t.tube(On,3.58,4.69,r,.32,.19,"y",.19)}for(let s of[-1,1]){let r=s*8.3;for(let o of[-1,1])t.box(On,6.59,1.18,r+o,.64,.52,.13);for(let o=0;o<3;o++)t.box("#b36130",6.27+o*.25,1.49,r,.22,.12,2.8),t.box("#b36130",6.99,1.75+.22*o,r,.1,.17,2.8);kd(t,5.63,s*5.23),kd(t,5.63,s*13.27),t.box(ln,5.8,1.27,s*17.9,1.19,.73,2.62);for(let o=0;o<14;o++)t.ball(o%2?"#f47757":"#ffda61",5.46+.55*(o%2),1.81,s*17.9+(o%7-3)*.37,.24,.27,.24,!0)}t.box("#b53526",4.9,1.94,-2.08,.83,2,1),t.box(On,4.44,2.59,-2.08,.11,.16,.71),t.box(Bn,4.44,2.1,-2.08,.1,.39,.62),t.box("#8c3129",4.9,2.99,-2.08,.99,.17,1.11);for(let s of[-23.6,-20.4])t.tube(On,8.2,2.25,s,.093,2.7),t.ball(Bn,8.2,3.64,s,.145);return t.box(ln,8.13,2.93,-22,.17,1.27,4.92),t.mesh()}function Vd(i,t){if(typeof document>"u")return;let e=document.createElement("canvas");e.width=768,e.height=192;let n=e.getContext("2d");n.fillStyle="#103b3e",n.fillRect(0,0,768,192),n.strokeStyle="#eec067",n.lineWidth=7,n.strokeRect(9,9,750,174),n.fillStyle="#fff3cf",n.textAlign="center",n.font='bold 118px "Songti SC","Noto Serif CJK SC",serif',n.fillText("\u2726  "+Array.from(t).join(" ")+"  \u2726",384,137,700);let s=new Qi(e);s.colorSpace=we;let r=new Zt(new Ie(6.8,1.7),new ze({map:s,transparent:!0})),o=r.clone();o.position.set(2.98,5.1,0),o.rotation.y=-xt/2,r.position.set(12,8.56,13.09),r.scale.setScalar(.89);let a=r.clone();a.position.z=-13.09,a.rotation.y=xt;let c=o.clone();c.position.set(8.03,2.93,-22),c.scale.setScalar(.7),i.add(o,r,a,c)}var Hh="#dfbd8b",Hc="#fff0c7",Vc="#89aa48",ur="#f3b34c",Vh="#175d6c";function Hd(i,t,e,n){i.ball("#9adecc",t,-8.96,e,n*1.09,.12,n*.96,!0),i.ball("#6f7171",t,-9.8,e,n,5.3,n*.9,!0),i.tube(Vc,t,-6.39,e,n*.81,1.88,"y",.94,10)}function Wd(){let i=new ce,t=new ce;Hd(i,0,0,17),i.tube("#816358",0,-4.68,0,11.2,2.4,"y",.9,16),i.tube(Hc,0,-3.28,0,10.2,.53),i.tube(Hh,0,1.36,0,6.6,10,"y",.89,16),i.tube(Vh,0,1.8,0,6.24,4.36);for(let e=0;e<16;e++){let n=xt*e/8,s=Math.cos(n)*6.27,r=Math.sin(n)*6.27;i.tube(Hc,s,1.36,r,.39,9.8);for(let o of[-.14,4.88])i.tube(ur,s,o,r,.59,.63)}for(let e of[-2.9,5.6,6.66])i.tube(ur,0,e,0,7.8,.45,"y",1,24);i.tube(Vh,0,6.11,0,7.45,1.03,"y",1,24),i.ball(Vh,0,6.56,0,6.86,4.28,6.86),i.tube(ur,0,11.3,0,1.16,3.88,"y",.69),i.ball(ur,0,13.3,0,1.49),t.ball("#ffe686",0,0,0,1.83);for(let e of[-.9,.49,1.58]){let n=s=>{let r=s*xt/24;return[6.2*Math.cos(r),6.2*Math.sin(r)*Math.cos(e),6.2*Math.sin(r)*Math.sin(e)]};for(let s=0;s<48;s++)t.beam(ur,n(s),n(s+1),.19);t.ball(e<0?"#ef784c":"#36b7c9",...n(e*13),.72)}return{base:i.mesh(),rings:t.mesh()}}function Xd(){let i=new ce;for(let t=-2;t<=2;t++){let e=t*12;Hd(i,0,e,5.9);let n=t===2?1.9:t===-2?5.7:9.42;i.tube(Hh,0,(n-6)/2,e,1.84,n+6,"y",.8,10);for(let r of[-3,n-.5,n])i.box(Hc,0,r,e,3.94,.56,4.1);if(i.box(Vc,0,n+.36,e,4,.3,4.16),t<-1||t>0)continue;let s=(r,o,a)=>[a,9.4+Math.sin(r*xt/16)*o,e+6+Math.cos(r*xt/16)*o];for(let r=0;r<16;r++){for(let o of[-1.6,1.6])if(i.quad(r%2?Hc:Hh,s(r,4.47,o),s(r,6.1,o),s(r+1,6.1,o),s(r+1,4.47,o)),r%3===0){let[,a,c]=s(r,6.1,o),l=3+(7*r+t+1)%6;for(let h=0;h<l;h++)i.ball(h%2?Vc:"#698e44",o*1.04,a+.1-h*.42,c+.18*Math.sin(h*3),.26,.47,.48-h*.038,!0)}for(let o of[4.47,6.1])i.quad(o>5?Vc:"#987655",s(r,o,1.6),s(r,o,-1.6),s(r+1,o,-1.6),s(r+1,o,1.6))}}return i.mesh()}function $v(i,t){let e=new ce;e.ball("#96efe0",0,.066,0,1.92,.082,5.42),e.ball("#196974",0,.12,0,1.64,.114,4.83),e.ball("#704537",0,.57,0,1.41,1.22,4.8),e.ball("#ede1b0",0,1.07,0,1.46,.41,4.5),e.tube("#794432",0,6,0,.095,10.71),e.box("#8b3f26",0,1.44,-1.65,1.5,.39,1.7);for(let s of[-1,1]){e.beam("#70412c",[0,s<0?10.92:8.65,0],[0,1.2,s*4.54],.041);for(let r=-2;r<=2;r++)e.tube(ur,s*1.31,.91,r*.92,.106,.13,"x",1,8)}for(let s of[-1,1]){let r=(o,a)=>[.83*Math.sin(xt*a)*(1-o),1.91+o*(s<0?8.99:6.65)+a*.43,s*(.16+3.94*a*(1-o))];for(let o=0;o<8;o++)for(let a=0;a<5;a++){let c=o/8,l=(o+1)/8,h=a/5,u=(a+1)/5;e.quad(o===1||o===6?i:a<2?"#fff7d4":"#f1d8a1",r(c,h),r(l,h),r(l,u),r(c,u))}}e.tri(i,[0,11.3,0],[0,10.38,0],[.34,10.92,-2.37]);let n=e.mesh();return n.material=t,n}function qd(i){let t=new fe,e=["#b63629","#0a7b91","#dc7824"].map(s=>$v(s,i));t.add(...e);function n(s,r,o,a){if(t.visible=Math.abs(o-s)<314,!!t.visible)for(let[c,l]of e.entries()){let h=r*.047+c*2.16;l.position.set(a*(59+13*Math.cos(h)+c*9),-9+.13*Math.sin(r*1.7+c),s-o+33*Math.sin(h)+c*14),l.rotation.set(.035*Math.sin(r+c),Math.atan2(-a*13*Math.sin(h),33*Math.cos(h)),.087*Math.sin(r*1.14+c)),l.scale.setScalar(1.12+c*.19)}}return{group:t,update:n}}function Kv(){let i=Array.from({length:6},()=>new ne),t={value:0};function e(n,s){let r=0;for(let o of[n,s])for(let{group:a}of o){if(!a.visible)continue;let c=a.rotation.y;i[r++].set(a.position.x,a.position.z,Math.cos(c),Math.sin(c))}t.value=r}return{update:e,uniforms:{carPose:{value:i},carCount:t}}}var go=1;function Yd(){let i=Math.min(1536,Math.max(512,Math.round(innerWidth*devicePixelRatio))),t={value:!0},e=0,n=!1;function s(m){n||!t.value||(e=m>.055?e+1:0,e>=8&&(t.value=!1))}function r(m){n=m,t.value=!m&&e<8}let o=new ts(i,i,Yn),a=new Mn(i,i,{depthTexture:o}),c=new as(-46,46,46,-46,1,175);c.layers.set(go);let l=new ze({side:Be,colorWrite:!1}),h=new ie,u=new D,f=Ic.clone(),d=new D(.2,.43,-.98).normalize(),g=Kv();function x(m,p,_,y,v,E){g.update(v,E),f.copy(Ic).lerp(d,y.x).normalize(),t.value&&(u.set(_,3,-14),c.position.copy(u).addScaledVector(f,94),c.lookAt(u),c.updateMatrixWorld(),h.multiplyMatrices(c.projectionMatrix,c.matrixWorldInverse),p.overrideMaterial=l,m.setRenderTarget(a),m.render(p,c),m.setRenderTarget(null),p.overrideMaterial=null)}return{draw:x,trackFrame:s,setEconomy:r,uniforms:{...g.uniforms,sunRay:{value:f},castShadows:t,sunDepth:{value:o},sunMatrix:{value:h}}}}var Zd=`
  uniform bool castShadows;
  uniform sampler2D sunDepth;
  uniform mat4 sunMatrix;
  uniform vec3 sunRay;
  uniform vec4 carPose[6];
  uniform int carCount;

  // Ambient occlusion stays in the economy path. The outer band receives
  // light from passenger windows only, including the reversed express.
  vec3 undercarriage(vec3 c,vec3 world,float lamps,float upward){
    float occlusion=0., spill=0.;
    for(int i=0;i<6;i++){
      if(i>=carCount)break;
      vec4 car=carPose[i];
      vec2 delta=world.xz-car.xy;
      if(dot(delta,delta)>52.)continue;
      float across=abs(dot(delta,vec2(car.z,-car.w)));
      float along=abs(dot(delta,car.wz));
      float edge=max(across-1.23,along-3.95);
      occlusion=max(occlusion,1.-smoothstep(-.38,.94,edge));
      if(i!=2 && i!=3){
        float light=smoothstep(1.05,1.68,across)*(1.-smoothstep(1.68,3.65,across));
        spill=max(spill,light*(1.-smoothstep(3.1,4.4,along))*(.8+.2*cos(along*5.818)));
      }
    }
    float floorMask=smoothstep(-1.5,-.35,world.y)*(1.-smoothstep(.04,.67,world.y));
    return c*(1.-floorMask*.64*occlusion)+vec3(.106,.046,.01)*spill*lamps*floorMask*smoothstep(.13,.72,upward);
  }

  float shadeAt(vec3 world, float slope){
    if(!castShadows)return 0.;
    vec3 q=(sunMatrix*vec4(world,1.)).xyz*.5+.5;
    float edge=max(abs(q.x-.5),abs(q.y-.5));
    if(edge>=.49)return 0.;
    vec2 size=vec2(textureSize(sunDepth,0));
    vec2 pixel=q.xy*size-.5;
    vec2 centre=floor(pixel+.5);
    float shade=0., weight=0.;
    // A continuous tent filter softens edges as the camera crosses texels.
    float bias=.00063+.0019*(1.-smoothstep(.04,.52,slope));
    for(int i=-1;i<=1;i++){
      for(int j=-1;j<=1;j++){
        vec2 at=centre+vec2(i,j);
        vec2 w=1.5-abs(pixel-at);
        float depth=texture2D(sunDepth,(at+.5)/size).r;
        shade+=w.x*w.y*smoothstep(bias,bias+.0011,q.z-depth);
        weight+=w.x*w.y;
      }
    }
    return shade/weight*(1.-smoothstep(.34,.49,edge));
  }

  vec3 daylight(vec3 base, vec3 world,vec3 n,vec3 view,float finish){
    vec2 p=vec2(world.x,world.z-travel);
    float cloud=sin(p.x*.078+p.y*.085)+.64*sin(p.y*.126-p.x*.041)+.34*cos(p.x*.2+p.y*.17);
    float drift=texture2D(vapour,p*.00083+wind()+.08).r;
    float penumbra=smoothstep(.43,1.68,cloud*.85+(drift-.48)*3.4);
    float shade=shadeAt(world,abs(dot(n,sunRay)));
    float sunlit=(1.-.84*shade)*(1.-.57*penumbra);
    float wet=atmosphere.z;
    // A broad cool fill on shaded slopes keeps the flat polygon facets legible.
    float facing=smoothstep(-.24,.68,dot(n,sunRay));
    if(finish<.5) {
      vec3 bounce=mix(vec3(.79,.86,1.05),vec3(1.03,1.02,.98),facing);
      base*=mix(bounce,vec3(1.),wet*.62);
    }
    vec3 direct=base*mix(vec3(.31,.49,.74),vec3(1.12,1.035,.91),sunlit);
    vec3 evening=base*mix(vec3(.24,.23,.41),vec3(1.13,.56,.29),sunlit)+vec3(.017,.009,.024);
    vec3 night=base*vec3(.092,.16,.31)+vec3(.003,.008,.022);
    vec3 lit=palette(direct,evening,night);
    vec3 diffuse=base*palette(vec3(.41,.55,.68),vec3(.47,.31,.29),vec3(.065,.105,.19));
    lit=mix(lit,diffuse+vec3(.008,.014,.023),.83*wet);
    if(finish>.5){
      float rim=pow(max(0.,1.-abs(dot(n,view))),3.);
      float spec=max(0.,dot(reflect(-view,n),sunRay));
      float gleam=smoothstep(.91,.99,spec);
      float gold=1.-step(.4,min(abs(finish-2.),abs(finish-5.)));
      float roof=1.-step(.4,abs(finish-3.));
      float day=(1.-atmosphere.y)*(1.-.83*wet);
      vec3 highlight=mix(vec3(.96,.94,.8),vec3(1.,.53,.23),atmosphere.x);
      lit+=highlight*sunlit*day*(gleam*(.068+.36*gold)+rim*(.095+.21*gold));
      // Sky reflected in lacquer and rain-darkened roof panels.
      vec3 sky=palette(vec3(.24,.47,.65),vec3(.59,.29,.26),vec3(.09,.18,.34));
      float up=max(0.,n.y);
      lit+=sky*(.18+wet*.45)*(.35*rim+roof*up*(.23+.74*rim));
      lit+=gold*vec3(.052,.027,.008)*atmosphere.y;
      lit*=.77+.23*smoothstep(.4,1.9,world.y);
    }
    return lit;
  }
`;var nn=Xt.smoothstep,Wc=[zc(0),zc(1),zc(2)],Jd=[Oh(!1),Oh(!0)],Wh=["#539a48","#82b844","#a1ca43","#bcd64b","#cedf61"],jv=["#854736","#aa6043","#c67c52","#dc995e","#ce8759"],Qv=["#b47f2a","#dba435","#e9bb46","#f7d466","#ffde79"],$d=Ld(),Xc=Ud(),Kd=Fd(),qh=[Gh(!0),Gh(!1)];qh.forEach((i,t)=>Vd(i,tn[t].name));var Xh=Wd(),t1=Xd(),e1=["#714634","#946447","#875d45"],qc=class{constructor(t,e=Math.floor(Math.random()*2147483647)){this.landscape=t;this.seed=e}pieces=new Map;bends=new Map;group=new fe;stacks=[];plans=new Map;events(t){let e=Math.floor(t/Le);return this.plans.has(e)||this.plans.set(e,Nd(this.seed,e)),this.plans.get(e)}clearance(t,e,n){let s=n.x-e.x,r=n.z-e.z,o=Math.hypot(s,r);if(o<1)return 1;let a=o;for(let c of this.pieces.values())if(!(Math.abs(c.position.z)>95))for(let[l,h,u]of c.userData.obstacles){let f=l-e.x,d=c.position.z+h-e.z,g=(f*s+d*r)/o,x=Math.abs(f*r-d*s)/o;if(g<0||g>o+u+5||x>u+6)continue;let m=Math.max(4.8,g-u-1);a=Math.min(a,Xt.lerp(m,o,nn(x,u,u+6)))}for(let c=1;c<=o;c++){let l=c/o,h=t-e.z-r*l,u=e.x+s*l-this.x(h),f=nn(h%Le,an-$n-50,an-$n)*(1-nn(h%Le,2*an-$n,2*an-$n+43)),d=Xt.lerp(80,u>0?7.3:22,f);if(Math.abs(u)>d){a=Math.min(a,c-.7);break}}return a/o}bend(t){if(!this.bends.has(t)){let e=Me(this.seed^Math.imul(t,2654435761));e(),this.bends.set(t,t===1?-17:(e()-.5)*32)}return this.bends.get(t)}x(t){let e=Math.floor(t/126);return Xt.lerp(this.bend(e),this.bend(e+1),nn(t/126-e,0,1))+4*Math.sin(t/49)}yaw(t){return-Math.atan((this.x(t+3)-this.x(t-3))/6)}nextCar(t){let n=this.x(t),s=8.75;for(let r=0;r<4;r++){let o=this.x(t+s)-n;s=Math.sqrt(8.75*8.75-o*o)}return t+s}region(t){return Ch(t)}blend(t,e){let n=(t+$n+44)/an,s=Math.floor(n),r=Xt.euclideanModulo(s,4);return Xt.lerp(e[(r+3)%4],e[r],nn((n-s)*an,0,88))}atmosphere(t,e){e.set(this.blend(t,[0,1,0,0]),this.blend(t,[0,0,1,0]),this.blend(t,[0,0,0,1]))}height(t,e){let n=Math.abs(t),s=nn(n,2,26),r=4+3*Math.sin(e*.032+t*.063)+3*Math.sin(t*.091-e*.06)+1.5*Math.cos(t*.21+e*.14),o=t<0?-(16+3*Math.cos(e*.034))*nn(n,3,17+2.7*Math.sin(e*.068)):s*r,a=s*(.68+.7*Math.sin(e*.059+t*.13))+nn(n,30,53)*(22+6*Math.sin(e*.047+t*.33)+r),c=(t<0?nn(n,9,26):s)*(.8+1.1*Math.sin(t*.12+e*.045)+1.15*Math.cos(e*.046))+nn(n,28,78)*(r+4),l=this.blend(e,[o,a,c,-16]),h=xs(e);if(h&&(t>0||this.region(e)===2)&&(l+=h*nn(n,8,38)*(9+r*.68)),t>0&&t<32){let u=Math.abs(ui(e).nearest.metres-e);l*=Math.max(nn(u,32,52),nn(t,19,32))}return-.29+l-7*nn(n,68,116)}cameraFloor(t,e){return this.height(t-this.x(e),e)+1.4}build(t){let e=t*oe,n=new fe,s=new ce,r=Me(this.seed^Math.imul(t,73244475)),o=Me(this.seed^Math.imul(t,108141129)),a=this.events(e),{entrance:c,exit:l}=a,h=ui(e).nearest.metres,u=e===h||e===h-oe,f=a.tunnelOpen&&e>=c&&e<l,d=Xt.euclideanModulo(t,Le/oe),g=a.crossing&&d*oe>=Cc&&d*oe<or,x=[],m=[];n.userData={obstacles:x,stacks:m};let p=T=>T[Math.floor(r()*T.length)],_=(T,R,z=0)=>[this.x(R)+T,z,e-R],y=(T,R)=>_(T,R,this.height(T,R)),v=[-256,-184,-136,-96,-72,-56,-42,-32,-24,-19,-15,-12,-10,-8,-6,-4,-2,0,2,4,6,8,10,12,15,19,24,32,42,56,72,96,136,184,256],E=this;function A(T,R){let z=Math.sin(R*.17+T*.42)+Math.sin(R*.11-T*.54),F=Math.round((z+2)*.99),G=Math.sin(T*.33+R*.05)>.63?"#dfa733":Qv[F],W=T<-9?"#828477":Wh[F],q=E.region(R-44),X=E.region(R+44),nt=xs(R);if(nt>0&&(T>0||q===2)){let At=q===2?G:W;return"#"+new zt(At).lerp(new zt(Wh[F]).multiplyScalar(.63),nt).getHexString()}let at=[W,jv[F],G,Wh[F]];if(q===X)return at[q];let dt=E.blend(R,at.map((At,Dt)=>+(Dt===X)));return"#"+new zt(at[q]).lerp(new zt(at[X]),dt).getHexString()}for(let T=e;T<e+oe;T+=2){for(let R=1;R<v.length;R++){let z=v[R-1],F=v[R];s.patch(y(z,T),y(F,T),y(F,T+2),y(z,T+2),[A(z,T),A(F,T),A(F,T+2),A(z,T+2)]),s.groundLast(4,1)}s.quad("#947967",_(-1.85,T,-.15),_(1.85,T,-.15),_(1.85,T+2,-.15),_(-1.85,T+2,-.15)),s.groundLast(6,2),s.beam("#655041",_(0,T,-.49),_(0,T+2,-.49),3.75,.66);for(let R of[-1,1])if(s.beam("#4e3930",_(R*.915,T,-.055),_(R*.915,T+2,-.055),.14,.145),s.beam("#d7cec4",_(R*.915,T,.018),_(R*.915,T+2,.018),.132,.035),this.height(4,T)<-2){if(s.box("#654d3f",..._(R*1.79,T,.29),.092,1.27,.095),s.beam("#b56e3a",_(R*1.79,T,.88),_(R*1.79,T+2,.88),.12),s.beam("#69493c",_(R*1.79,T,.39),_(R*1.79,T+2,.39),.075),T%8===0&&Dd(s,_(R*1.79,T),R,T%32===0),T%8===0&&R===1){let F=this.yaw(T);s.box("#715144",..._(0,T,-6),3.39,11,1.34,0,F),s.box("#9d6d4b",..._(0,T,-3.84),3.72,.38,1.72,0,F),s.box("#cd874b",..._(0,T,-7.57),3.91,.24,2,0,F);for(let G of[-1,1])s.box("#aa6641",..._(G*1.72,T,-5.66),.32,3.42,1.12,0,F),s.box("#e8ae68",..._(G*1.89,T,-4.68),.12,.51,.5,0,F);s.box("#615252",..._(0,T,-8.5),3.77,1.7,1.9,0,F)}let z=F=>-1.15-.17*(Xt.euclideanModulo(F,8)-4)**2;for(let F=T;F<T+2;F+=.5)s.beam("#984e30",_(R*1.76,F,z(F)),_(R*1.76,F+.5,z(F+.5)),.24);s.beam("#ca8c50",_(R*1.76,T,-.52),_(R*1.76,T,z(T)),.12)}for(let R=0;R<3;R++){let z=T+R*2/3;s.box(p(e1),..._(0,z,-.137),2.81,.122,.241,0,this.yaw(z))}}u&&Gd(s,_,e,h),g&&Bd(s,_,e),f&&Od(s,_,e,c,l);for(let T=0;T<930&&!f;T++){let R=(r()>.5?1:-1)*(1.94+r()**2*12),z=e+r()*oe,[F,G,W]=y(R,z);if(u&&R>0||g&&R<0&&R>-8.4||G<-4||this.height(4,z)<-2)continue;let q=this.region(z),X=q===2&&(xs(z)===0||xs(z)<r());if(q===1&&r()<.85)continue;let nt=X?.46+r()*.57:.12+r()*.46,at=X?p(["#f9cf45","#ffec90","#f4b03c","#fff6bf"]):q===1?"#c69146":p(["#739b2f","#598e35","#daea60","#f2e96c","#afd737"]);for(let dt=-1;dt<=1;dt++)s.tri(at,[F-.085,G-.1,W+dt*.08],[F+.085,G-.08,W+dt*.08],[F+dt*.23+.06,G+nt*(1-.25*Math.abs(dt)),W]),s.bendLast(1);if(X&&(s.tri(at,[F,G-.06,W-.07],[F,G-.06,W+.07],[F+.06,G+nt,W]),s.bendLast(1),s.quad("#fff0ae",[F+.06,G+nt-.12,W-.046],[F+.06,G+nt+.12,W-.046],[F+.06,G+nt+.21,W+.048],[F+.06,G+nt-.05,W+.048]),s.bendLast(6)),r()<.23){let dt=p(X?["#d23f32","#fff1a9","#ee632a","#fcdd82"]:["#fffde5","#fffde5","#ffb426","#fffceb","#ff8355"]);for(let At=0;At<3;At++){let Dt=F+r()*.34,qt=G+nt+r()*.22;(At===0||At===1&&q!==1)&&Pd(s,Dt,G,W+(At-.5)*.18,qt-G,dt,o()*6.28)}}}for(let T=0;T<29;T++){let R=(r()>.5?1:-1)*(3+r()*13),z=e+r()*oe;if(f||u&&R>0||g&&R<0&&R>-8.4||this.height(4,z)<-2)continue;let F=r()*.78,G=this.region(z)===1,W=G?"#a36247":p(["#9a9b77","#76865d","#638d32","#89965a"]),[q,X,nt]=y(R,z);if(s.ball(W,q,X,nt,F*(1.2+o()),F,F*(.85+o()),!0),F>.36){let at=Math.sign(R);s.ball(G?"#ce8454":"#9baf56",q+at*F,X,nt+.56*F,F,.51*F,.78*F,!0),s.ball(G?"#8e5140":"#748451",q-at*F*.74,X,nt-.98*F,F*.61,.39*F,.6*F,!0)}}function I(T,R,z,F,G=0,W=E.height(R,z)){let q=T.clone();if(q.scale.setScalar(F),q.position.set(..._(R,z,W)),q.rotation.y=G,q.layers.enable(go),T!==Xc.sails&&T!==Xh.rings&&!qh.some(X=>X===T)){let X=T===$d?3.2:T===Xc.tower?5:Wc.some(nt=>nt===T)?3.9:7;x.push([q.position.x,q.position.z,X*F])}if(T===Kd){q.updateMatrix();for(let X of[-2.55,2.55])m.push(new D(X,X<0?24:19,0).applyMatrix4(q.matrix))}return n.add(q),q}let P=this.region(e+oe/2);if(e===h){let T=I(qh[P===0?0:1],0,h,1,this.yaw(h),0);T.name="station";for(let R=-16;R<=(P===0?16:24);R+=4){let z=new D(9,0,R).applyQuaternion(T.quaternion).add(T.position);x.push([z.x,z.z,6.6])}}if(e===a.lake){let T=a.lake+16,R=a.lakeSide*(a.landmark===0?68:49);a.landmark===0?(I(Xh.base,R,T,1,0,0).name="observatory",I(Xh.rings,R,T,1,0,19.43).name="orbits"):a.landmark===1&&(I(t1,R,T,1,.46*a.lakeSide,0).name="aqueduct")}let S=xs(e+oe/2);if(S>0){let T=Me(this.seed^Math.imul(t,11737));for(let R=0;R<Math.round(16*S);R++){let z=P===0||R%2?1:-1,F=a.windmills.includes(d)?42:14;I(Wc[R%3],z*(F+T()*26),e+T()*oe,.76+T()*.85)}}if(P===0){for(let T=0;T<11;T++)I(Wc[1+T%2],(u?29:15)+r()*42,e+r()*oe,.47+r()*.44);for(let T=0;T<2;T++){let R=e+r()*oe,z=-33-r()*36,F=1.3+r()*3.8;s.ball("#b5f7e7",..._(z,R,-8.95),F*1.3,.074,F*1.02,!0),s.ball("#626975",..._(z,R,-9.43),F,1+r()*3.2,F*.85,!0),s.ball("#888780",..._(z+F*.7,R+.49,-9.15),F*.47,1.47,F*.54,!0)}(d===a.lighthouse||d===a.secondBeacon)&&I($d,-16,e+27,.9,0,0)}if(P===1&&!f){for(let T of[-1,1]){for(let G=0;G<7;G++){let W=T*(39+r()*12),q=e+r()*oe,X=21+13*r(),nt=p(["#914e39","#ac6143","#c57449","#87483d"]);Oc(s,_(W,q,-3),7+r()*5,X,nt,o)}let R=T*(T===1?17:31),z=e+10,F=(t+(T===1?0:2))%4===0;I(F?Jd[1]:Kd,R,z,F?.89:.73+r()*.29,-T*.32),I(Jd[0],R+T*5,z+15,.79+r()*.36);for(let G of[2.1,3.28]){let W=T===1?9:30;for(let q=e;q<e+oe;q+=4)s.pipe("#cb6e35",_(T*W,q,G),_(T*W,q+4,G),.5),s.pipe("#623936",_(T*W,q-.13,G),_(T*W,q+.13,G),.643);for(let q=e;q<e+oe;q+=8)s.box("#4a3533",..._(T*W,q,1),.53,4.22,.67)}}if(t%3===0){let T=e+16;for(let R of[-30,9]){s.tube("#a7562f",..._(R,T,6.35),.71,12.7);for(let z of[4,8,12])s.tube("#4b3435",..._(R,T,z),.9,.36);s.ball("#ce7739",..._(R,T,12.8),.94)}s.tube("#df8a47",..._(-10.5,T,12.8),.68,39,"x");for(let R=-27;R<9;R+=3)s.tube("#583d39",..._(R,T,12.8),.816,.23,"x")}}if(P===2){if(!u&&S<.15&&!a.windmills.includes(d)){let T=(o()>.5?1:-1)*(17+o()*8);Bh(s,y(T,e+9)),o()<.5&&Bh(s,y(T+3,e+11))}for(let T=0;T<12;T++){let R=r()<.5?1:-1;I(Wc[T%3],R*(45+r()*34),e+9+r()*14,.65+r()*.52)}if(a.windmills.includes(d)){let T=u||r()<.5?-1:1,R=T*(T===1?23:35),z=e+12,F=.94+r()*.34,G=-T*.84;I(Xc.tower,R,z,F,G);let W=I(Xc.sails,R,z,F,G);W.translateY(10*F).translateZ(3.06*F),W.name="sails"}for(let T of[-1,1]){if(u&&T===1)continue;let R=T===1?5:-10.5;for(let z=e;z<e+oe;z+=4){s.box("#905735",..._(R,z,this.height(R,z)+.54),.15,1.39,.15);for(let F of[.5,1.02])s.beam("#c39058",_(R,z,this.height(R,z)+F),_(R,z+4,this.height(R,z+4)+F),.124)}}}let M=s.mesh();if(M.name="terrain",n.add(M),this.landscape)for(let T of n.children)T instanceof Zt&&(T.material=this.landscape);return n}update(t,e=t/10){this.stacks.length=0;for(let s of this.plans.keys())Math.abs(s-t/Le)>2&&this.plans.delete(s);let n=Math.floor(t/oe);for(let[s,r]of this.pieces)s>=n-5&&s<=n+7||(r.getObjectByName("terrain").geometry.dispose(),this.group.remove(r),this.pieces.delete(s));for(let s=n-5;s<=n+7;s++){if(!this.pieces.has(s)){let l=this.build(s);this.group.add(l),this.pieces.set(s,l)}let r=this.pieces.get(s);r.position.z=t-s*oe;let o=r.getObjectByName("station");if(o?.children.length){let l=o.children[0];l.material.opacity=1-nn(Math.abs(r.position.z),55,114)}let a=r.getObjectByName("orbits");a&&a.rotation.set(.28,e*.26,e*.13);let c=r.getObjectByName("sails");c&&(c.rotation.z=e*.56+s);for(let l of r.userData.stacks){let h=l.clone();h.z+=r.position.z,Math.abs(h.z)<139&&this.stacks.push(h)}}for(let s of this.bends.keys())Math.abs(s-t/126)>5&&this.bends.delete(s)}};var Yc="#125052",Ni="#c58a40",Fi="#f5c766",Qd="#ac4830",jd="#382d32";function n1(i){function t(s,r,o=0){let a=3.38*Math.cos(s)*(1+.08*Math.sin(s))+o;return[9.6*Math.sin(s),a*Math.cos(r),a*Math.sin(r)]}let e=24,n=36;for(let s=0;s<n;s++){let r=xt*(s/n-.5),o=r+xt/n;for(let a=0;a<e;a++){let c=2*xt*a/e,l=c+2*xt/e,h=Math.cos(c+xt/e),u=h>.28?"#ffeabe":h>-.22?"#eed3a1":"#c69a69";Math.abs(h)<.2&&(u=Yc),(s<6||s>=30)&&(u=Qd),(s===6||s===29)&&(u=Fi),i.quad(u,t(r,c),t(o,c),t(o,l),t(r,l)),a%2===0&&i.quad(Ni,t(r,c,.015),t(o,c,.015),t(o,c+.017,.015),t(r,c+.017,.015)),[8,13,18,23,28].includes(s)&&i.quad(Ni,t(r,c,.035),t(r+.018,c,.035),t(r+.018,l,.035),t(r,l,.035))}}}function tp(i){let t=new ce;n1(t),t.tube(Ni,9.52,0,0,.52,.7,"x",1,24),t.ball(Fi,9.91,0,0,.24);for(let a of[-1,1]){let c=a*3.46;t.tube(Ni,0,0,c,.84,.09,"z",1,32),t.tube(Yc,0,0,c+a*.068,.695,.07,"z",1,32);for(let l of[0,xt/2])t.box(Fi,0,0,c+a*.13,.24,1.25,.06,0,0,l+xt/4);for(let l of[-5.8,-2,2,5.8])t.beam(jd,[l,-1.8,a*1.97],[l*.57,-4.13,a*.82],.071);for(let l=-3;l<=3;l++)t.box(Ni,l*.87,-4.51,a*.933,.69,.54,.075),t.box("#ffefaf",l*.87,-4.5,a*.985,.56,.38,.05);t.tube(Yc,-2.63,-4.805,a*1.28,.43,2.1,"x",.88);for(let l of[-3.51,-1.93])t.tube(Fi,l,-4.805,a*1.28,.45,.1,"x");for(let l of[!0,!1]){let h=(u,f)=>l?[u,a*f,0]:[u,0,a*f];t.quad(Qd,h(-5.8,1.28),h(-8.88,4.26),h(-10.38,4.26),h(-9.08,.21)),t.beam(Fi,h(-5.8,1.28),h(-8.88,4.26),.12),t.beam(Ni,h(-9.08,.21),h(-10.38,4.26),.13),t.beam(Fi,h(-7.34,2.77),h(-9.9,2.77),.14)}}t.box(jd,0,-4.58,0,6.52,1.06,1.82),t.box(Ni,0,-4,0,7,.17,2.04),t.ball(Yc,0,-4.98,0,3.46,.73,1.04),t.tube(Ni,-9.63,0,0,.31,1.41,"x");let e=new ce;for(let a=0;a<3;a++){let c=2*xt*a/3;e.box("#925238",0,Math.cos(c)*.98,Math.sin(c)*.98,.12,1.96,.29,c),e.box(Fi,0,Math.cos(c)*1.81,Math.sin(c)*1.81,.14,.28,.3,c)}e.tube(Fi,0,0,0,.35,.62,"x");let n=t.mesh(),s=e.mesh();s.position.x=-10.17;let r=new fe;r.add(n,s);for(let a of r.children)a instanceof Zt&&(a.material=i);function o(a,c,l){let h=Math.round((a-120)/cn),u=h*cn+(h%2===0?132:232),f=a-u;if(r.visible=Math.abs(f)<270,!r.visible)return;let d=l*.08+h*1.37-.64,g=h%2===0?-1:1;r.position.set(c(u)+g*(14+51*Math.sin(d)),21+1.4*Math.sin(l*.38),f+19*Math.cos(d)),r.rotation.y=Math.atan2(19*Math.sin(d),g*51*Math.cos(d)),r.rotation.z=.038*Math.sin(l*.3),s.rotation.x=l*12.3}return{group:r,update:o}}function ep(i){let t=new ce,e=new ce;t.ball("#fff9e6",0,0,0,.14,.14,.48,!0),t.ball("#fffdf2",0,.086,-.38,.139,.129,.175,!0),t.tri("#f1ad43",[-.062,.083,-.49],[0,.045,-.69],[.062,.083,-.49]);for(let c of[-1,1])t.tri("#dde0dd",[0,0,.19],[c*.26,.064,.79],[0,.04,.59]);e.quad("#fbf8ef",[0,0,-.18],[.68,.19,-.24],[.69,.19,.14],[0,0,.21]),e.quad("#ccd6df",[.68,.19,-.24],[1.17,.04,.028],[1.16,.03,.23],[.69,.19,.14]),e.tri("#384759",[1.17,.04,.028],[1.62,-.12,.45],[1.16,.03,.23]);let n=t.mesh(),s=e.mesh();n.material=s.material=i;let r=new fe,o=Array.from({length:9},(c,l)=>{let h=n.clone(),u=s.clone(),f=s.clone();return u.scale.x=-1,h.add(u,f),h.scale.setScalar(.64+.12*(l%4)),r.add(h),{bird:h,left:u,right:f}});function a(c,l,h){let u=Math.floor((c+$n)/Le),f=c-u*Le<cn,d=u*Le+(f?132:Ac+332);if(r.visible=Math.abs(d-c)<277,!r.visible)return;let g=l*.139+u*3.7,x=h(d)+(f?-42:0)+31*Math.sin(g),m=c-d+40*Math.cos(g),p=Math.atan2(-31*Math.cos(g),40*Math.sin(g));for(let[_,{bird:y,left:v,right:E}]of o.entries()){let A=l+_*1.85,I=Math.floor((_+1)/2)*4.4,P=(_%2?1:-1)*I;y.position.set(x+P*Math.cos(p)+I*Math.sin(p),(f?11.7:7.1)+Math.sin(A*.8)*1.7+.37*_,m+I*Math.cos(p)-P*Math.sin(p)+1.2*Math.cos(A*.52)),y.rotation.set(.08*Math.sin(A),p+.091*Math.sin(A*.56),-.17+.14*Math.cos(A*.85),"YXZ");let S=Xt.smoothstep(Math.sin(A*1.12),-.25,.64);v.rotation.z=-(E.rotation.z=.1+S*.55*Math.sin(4*xt*A))}}return{group:r,update:a}}function np(i,t){let e=new be({uniforms:{atmosphere:{value:t}},transparent:!0,depthWrite:!1,vertexShader:`
      varying vec2 xy;
      varying float age;
      void main(){
        vec4 center=modelViewMatrix*instanceMatrix*vec4(0.,0.,0.,1.);
        center.xy+=position.xy*instanceMatrix[0][0];
        age=instanceMatrix[1][1];
        xy=uv*2.-1.;
        gl_Position=projectionMatrix*center;
      }`,fragmentShader:`
      uniform vec3 atmosphere;
      varying vec2 xy;
      varying float age;
      void main(){
        float radius=length(xy);
        float alpha=(1.-smoothstep(.44,1.,radius))*pow(1.-age,1.7);
        float lit=smoothstep(-.4,.24,xy.y-.37*xy.x);
        vec3 tint=vec3(1.)-atmosphere.x*vec3(.02,.43,.61)-atmosphere.y*vec3(.9,.82,.63);
        tint*=1.-.37*atmosphere.z;
        gl_FragColor=vec4(tint*mix(vec3(.63,.73,.8),vec3(1.,.982,.906),lit),alpha*.83);
        #include <colorspace_fragment>
      }`}),n=new Nr(new Ie(2,2),e,i);return n.frustumCulled=!1,n}function Yh(i){let e=Me(559),n=Array.from({length:35},()=>[e()-.5,e()-.5,e()]),s=np(35,i),r=new ie;function o(a,c,l,h,u,f=1){let d=a*.066*35,g=f===1?0:Xt.smoothstep(Math.abs(h),110,155),x=Math.floor(d),m=a-h,p=u(m);for(let _=0;_<35;_++){let y=(d-x+_)/35,[v,E,A]=n[(x-_+35)%35],I=.35+y*(1.9+A)+.11*Math.sin(A*12);r.makeScale(I,y+(1-y)*g,1),r.setPosition(c+u(m-f*y*12)-p+y*(2+v*3),l+.05+y**.78*6.7+y*E*1.5,h+f*y*11.8),s.setMatrixAt(34-_,r)}s.instanceMatrix.needsUpdate=!0}return{mesh:s,update:o}}function ip(i){let t=np(728,i),e=new ie;function n(s,r){let o=0;for(let a of s){let c=r*.31+a.x*.57,l=(1-Xt.smoothstep(Math.abs(a.z),78,137))*(.74+.24*Math.cos(c*2));for(let h=13;h>=0;h--){let u=((c%1+1)%1+h)/14;e.makeScale(.69+u*3.15,1-(1-u)*l,1),e.setPosition(a.x+u*(8+1.14*Math.sin(c*4-u*6)),a.y+u*11.5,a.z+2.8*u),t.setMatrixAt(o++,e)}}t.count=o,t.visible=o>0,o&&(t.instanceMatrix.needsUpdate=!0)}return{mesh:t,update:n}}function sp(){let t=Me(83722),e=new Float32Array(256*256),n=1,s=0;for(let o=8;o<=256;o*=2){let a=Float32Array.from({length:o*o},t),c=o-1,l=h=>h*h*(3-2*h);for(let h=0;h<256;h++){let u=h*o/256,f=Math.floor(u),d=l(u-f),g=f*o,x=(f+1&c)*o;for(let m=0;m<256;m++){let p=m*o/256,_=Math.floor(p),y=l(p-_),v=_+1&c,E=a[g+_]*(1-y)+a[g+v]*y,A=a[x+_]*(1-y)+a[x+v]*y;e[h*256+m]+=n*(E*(1-d)+A*d)}}s+=n,n*=.59}let r=new Ai(Uint8Array.from(e,o=>Math.round(o*255/s)),256,256,Di);return r.wrapS=r.wrapT=Hn,r.magFilter=We,r.minFilter=qn,r.generateMipmaps=!0,r.needsUpdate=!0,r}var rp=`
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
`;function op(i,t){function e(l){let h=new jr().load("./assets/railway/"+l,t);return h.colorSpace=we,h.generateMipmaps=!1,h.minFilter=We,{value:h}}let n=new D,s={atmosphere:{value:new D},climate:{value:n},vapour:{value:sp()},panorama:e("sky.png"),canyon:e("brass.png"),travel:{value:0},seconds:{value:0},portal:{value:new ft},headlight:{value:new ne}},r=new Zt(new Ln(460,48,24),new be({uniforms:s,side:ke,depthWrite:!1,vertexShader:`
      varying vec3 direction;
      void main(){
        direction=position;
        gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
      }`,fragmentShader:rp+`
      varying vec3 direction;
      void main(){
        gl_FragColor=vec4(horizon(normalize(direction)),1.);
        #include <colorspace_fragment>
      }`}));r.renderOrder=10;let o=Me(718),a=new Ai(Uint8Array.from({length:16384},()=>o()*256),128,128,Di);a.wrapS=a.wrapT=Hn,a.magFilter=We,a.minFilter=Zl,a.generateMipmaps=!0,a.needsUpdate=!0;let c=new be({uniforms:{...s,...i,pigment:{value:a}},vertexColors:!0,side:Be,vertexShader:`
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
      }`,fragmentShader:rp+Zd+`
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
      }`});return Object.assign(c.defaultAttributeValues,{bend:[0],lamp:[0],ground:[0],finish:[0]}),{sky:r,terrain:c,climate:n,travel:s.travel,seconds:s.seconds,portal:s.portal.value,headlight:s.headlight.value,atmosphere:s.atmosphere.value}}function ap(){let i=33.333333333333336,t=0;return(e,n)=>n?e+.5<t?!1:((!t||e-t>=i)&&(t=e),t+=i,!0):(t=0,!0)}function cp(i,t,e,n){return Math.min(e,n?1:1.6,Math.sqrt((n?128e4:3e6)/Math.max(1,i*t)))}function lp(i,t,e){let n=new wc({canvas:i,antialias:!0,alpha:!0}),s=new Ee(48,1,.1,520),r=!0,o,a=!1,c=Yd(),{sky:l,terrain:h,climate:u,travel:f,seconds:d,portal:g,atmosphere:x,headlight:m}=op(c.uniforms,()=>{r=!0}),p=new ji,_=new qc(h,e),y=Fh(),v=tp(h),E=ep(h),A=qd(h),I=Fh("#a93428").reverse(),P=yd(x,g),S=ip(x),M=Yh(x);for(let B of[...y,...I])B.group.traverse(L=>{L instanceof Zt&&(L.layers.enable(go),L.material=h)});p.add(_.group,l,v.group,...y.map(B=>B.group));let T=Yh(x);p.add(P.mesh,A.group,T.mesh,M.mesh,S.mesh,E.group,...I.map(B=>B.group));let R={tunnel:0,passing:0,station:0,rain:0,night:0};function z(B,L){let N=L-(B-L)*.92,Q=Math.abs(N-B)<224;R.passing=1-Xt.smoothstep(Math.abs(N-B),1,48),M.mesh.visible=Q;for(let[j,rt]of I.entries())if(rt.group.visible=Q,!!Q&&(j>0&&(N=_.nextCar(N)),rt.group.position.set(_.x(N)+zh,0,B-N),rt.group.rotation.y=_.yaw(N)+Math.PI,rt.roll(-N),!j)){let yt=rt.group.localToWorld(new D(0,4.45,-2.83));M.update(B,yt.x,yt.y,yt.z,F,-1)}}let F=B=>_.x(B),G=!1;function W(){r=!0;let B=cp(innerWidth,innerHeight,devicePixelRatio,G);n.setDrawingBufferSize(innerWidth,innerHeight,B),s.aspect=innerWidth/innerHeight,s.updateProjectionMatrix()}let q=Dc;function X(B){q=B,r=!0}let nt="jade";function at(B){nt!==B&&(nt=B,Rd(y,B),r=!0)}function dt(B){B!==G&&(G=B,c.setEconomy(B),W())}W(),window.addEventListener("resize",W);let At=0,Dt=0,qt=1,Gt=null;i.onpointerdown=B=>{i.style.cursor="",Gt={x:B.clientX,y:B.clientY,w:At,h:Dt},i.setPointerCapture(B.pointerId)},i.onpointermove=B=>{if(!Gt){if(a&&o){let L=o.pick(new ft(2*B.clientX/innerWidth-1,1-2*B.clientY/innerHeight));i.style.cursor=L?"pointer":""}return}r=!0,At=Gt.w+(B.clientX-Gt.x)*.005,a&&(At=Xt.clamp(At,-.45,.35)),Dt=Xt.clamp(Gt.h+(B.clientY-Gt.y)*.003,-.15,a?.34:.48)};let K=new cs;i.onpointerup=B=>{if(!Gt||Math.hypot(B.clientX-Gt.x,B.clientY-Gt.y)>5)return;let L=new ft(2*B.clientX/innerWidth-1,1-2*B.clientY/innerHeight);if(a){let N=o?.pick(L);N==="lamp"?o.toggleLamp():N&&t(N);return}K.setFromCamera(L,s),K.intersectObjects(y.map(N=>N.group),!0).length&&t("journal")},i.onlostpointercapture=()=>Gt=null,i.onwheel=B=>{r=!0,qt=Xt.clamp(qt+B.deltaY*7e-4,.76,a?1.12:1.31)};function it(){r=!0,i.style.cursor="",At=0,Dt=0,qt=1,vt=1}let vt=1,Lt=-1,Et="auto",Jt="auto",re=10;function U(B,L){Et=B,Jt=L,r=!0}function st(B,L,N=B/10,Q=!1,j){if(!r&&B===Lt&&N===d.value)return _.region(B);a=L===2;let rt=Math.max(0,N-d.value);rt>0&&Lt>=0&&(re=Xt.clamp((B-Lt)/rt,0,20)),vd(x,N,_.seed,Et,Jt),P.update(B,N,re),d.value=N,Lt=B,r=!1,_.update(B,N);let yt=_.events(B),{entrance:Rt,exit:C,meeting:b}=yt;yt.tunnelOpen?g.set(B-Rt,B-C):g.set(-500,-500);let k=Xt.smoothstep;R.tunnel=yt.tunnelOpen?k(Math.min(B+10-Rt,C-B-10),-15,8):0,R.night=x.y,R.rain=x.z*(1-.92*R.tunnel),R.station=1-k(Math.abs(B+18-ui(B).nearest.metres),7,42),z(B,yt.crossing?b:1/0),A.update(B,N,yt.lake,yt.landmark===2?-1:-yt.lakeSide),S.update(_.stacks,N),E.update(B,N,F);let Y=B;y.forEach((Tt,St)=>{St>0&&(Y=_.nextCar(Y)),Tt.group.position.set(_.x(Y),0,B-Y),Tt.group.rotation.y=_.yaw(Y),Tt.roll(B)});let et=y[2].group,$=et.rotation.y,Pt=-Math.sin($),ut=-Math.cos($);m.set(et.position.x+4.12*Pt,et.position.z+4.12*ut,Pt,ut);let Ct=y[2].group.localToWorld(new D(0,4.45,-2.83));T.update(B,Ct.x,Ct.y,Ct.z,F);let bt=_.x(B),ot=_.yaw(B);v.update(B,F,N);let mt=s.aspect<1;if(L===0||L===3||L===4){let Tt=L===3,St=L===4,pt=St?17.8:Tt?mt?17.9:8.75:3,kt=new D(_.x(B+pt),2.3,-pt),O=(St?-2.6:Tt?mt?-2.2:-1.35:mt?-.29:-.53)+At+ot,lt=(St?24:Tt?mt?22.6:26:mt?27:20)*qt,gt=(Tt?.213:St?.253:.235)+Dt,wt=yt.tunnelOpen?1-k(Math.max(Rt-B,B-C),41,88):0,tt=St||Tt&&mt?31:-11,Ut=Math.atan2(_.x(B+tt)-kt.x,pt-tt),Ht=O-At,le=Math.atan2(Math.sin(Ut-Ht),Math.cos(Ut-Ht)),te=Ht+wt*le+Math.atan2(Math.sin(At),Math.cos(At))*(1-wt),hn=Xt.lerp(lt*Math.cos(gt),Math.hypot(_.x(B+tt)-kt.x,pt-tt),wt),xn=Xt.lerp(Math.sin(gt)*lt*.72,2.95,wt);s.position.set(kt.x+Math.sin(te)*hn,2.3+xn,kt.z+Math.cos(te)*hn);let yo=_.clearance(B,kt,s.position);vt=Math.min(yo,vt+rt*.74),s.position.lerp(kt,1-vt);let _n=B-s.position.z,ki=s.position.x-_.x(_n),bo=(1-k(Math.abs(ki),2,4))*k(_n-B,-9,-6)*(1-k(_n-B,24,27));s.position.y+=Math.max(0,5.9-s.position.y)*bo;let Mo=yt.crossing?1-k(Math.abs(b-B),13,48):0;ki<0&&(s.position.y+=Mo*3.65*k(-ki,1,4)),s.position.y=Math.max(s.position.y,_.cameraFloor(s.position.x,_n));let ys=(Tt||St?0:mt?.035:.157)*(1-wt)*vt,So=Math.atan2(s.position.y-2.3,vt*hn);s.rotation.set(-So+.051-.04*wt,te+ys,0,"YXZ")}else{let Tt=L===1,St=Q?-1:1;s.position.set(Tt?0:-1.59*St,Tt?3.54:2.78,Tt?-4.24:1),(Tt?y[2]:y[0]).group.localToWorld(s.position);let pt=Tt?y[2].group.rotation.y:ot+Math.PI/2*St;s.rotation.set(Tt?-.092-Dt:-.105-Dt,pt+(Tt?Xt.clamp(At,-.87,.87):At),0,"YXZ")}return s.fov=(mt?60:48)*(L===1||L===2?qt:1),s.updateProjectionMatrix(),l.position.copy(s.position),f.value=B,_.atmosphere(B,u),c.draw(n,p,bt,x,y,I),n.render(p,s),a&&(o??=Id(()=>{r=!0}),o.draw(n,s.aspect,At,Dt,qt,N,x,R.tunnel,nt,Q,G,B,Xt.clamp((_.yaw(B+6)-_.yaw(B-6))*(Q?-8:8),-1,1),j,q)),_.region(B)}return{render:st,setWeather:U,setEconomy:dt,setPaint:at,setDecor:X,reset:it,effects:R,events:B=>_.events(B),trackFrame:c.trackFrame}}function hp(i){let t=[...i.querySelectorAll("#rail-line path")],e=t.map(h=>h.getTotalLength()),n=[...i.querySelectorAll("#districts text")],s=i.querySelector("#map-train"),r=i.querySelector("#map-region"),o=i.querySelector("#map-next"),a=i.querySelector("#chart-description");a.textContent=Jn.map(([h])=>h).join("\u3001")+"\uFF0C\u987A\u65F6\u9488\u73AF\u7EBF\u3002\u9014\u7ECF"+tn.map(({name:h})=>h).join("\u548C")+"\u3002",n.forEach((h,u)=>h.textContent=Jn[u][0]),i.querySelectorAll("#map-stations g").forEach((h,u)=>{let{name:f,offset:d}=tn[u],{region:g,progress:x}=uo(d),m=t[g].getPointAtLength(e[g]*x);h.setAttribute("transform",`translate(${m.x} ${m.y})`),h.querySelector("text").textContent=f});let c=-1,l=-1;return h=>{if(Math.floor(h)===l)return;l=Math.floor(h);let{region:u,terrain:f,progress:d}=uo(h),{next:g}=ui(h);u!==c&&(n.forEach((E,A)=>E.classList.toggle("here",A===u)),t.forEach((E,A)=>E.classList.toggle("here",A===u)),c=u);let x=t[u],m=e[u]*d,p=x.getPointAtLength(m),_=x.getPointAtLength(Math.max(0,m-1)),y=x.getPointAtLength(Math.min(e[u],m+1)),v=Math.atan2(y.y-_.y,y.x-_.x)*180/Math.PI;s.setAttribute("transform",`translate(${p.x} ${p.y}) rotate(${v})`),r.textContent=Jn[u][0]+" \xB7 "+f,o.textContent=g.name+" \xB7 "+Math.ceil(g.metres-h)+" \u7C73"}}function Zh(i){let t=new Set,e=s=>"qrc.railway.souvenir.v1."+s;for(let{charm:s}of tn)try{i?.getItem(e(s))==="1"&&t.add(s)}catch{}function n(s){let r=t.size;for(let{offset:o,charm:a}of tn)if(!(s<o||t.has(a))){t.add(a);try{i?.setItem(e(a),"1")}catch{}}return t.size!==r}return{collected:t,visit:n}}var Zc=class{constructor(t,e){this.ctx=t;this.pan=t.createStereoPanner(),this.pan.connect(e),this.bed=this.layer(7,"air",e),this.roof=this.layer(11,"roof",e),this.glass=this.layer(17,"glass",this.pan)}bed;roof;glass;pan;amount=-1;side=0;layer(t,e,n){let s=Math.min(24e3,this.ctx.sampleRate),r=this.ctx.createBuffer(2,t*s,s),o=r.getChannelData(0),a=r.getChannelData(1),c=Math.random;if(e==="air")for(let f of[o,a]){let d=0,g=0;for(let x=0;x<f.length;x++)d+=.53*(c()*2-1-d),g+=.065*(d-g),f[x]=(d-.7*g)*(.18+.025*Math.sin(4*Math.PI*x/f.length))}else{let d=function(g,x,m){let p=Math.floor(g*s),_=(f?1050:280)*(1.29-.61*x+.18*c()),y=(f?118:62)*(1.31-.51*x),v=x*(f?.245:.2),E=0;for(let A=0;A<s*.085;A++){let I=A/s,P=2*Math.PI*_*I;E+=(f?.72:.26)*(c()*2-1-E);let S=E*Math.exp(-410*I)*1.85,M=(Math.sin(P)+.52*Math.sin(P*1.57)+.28*Math.sin(P*2.42))*Math.exp(-y*I),T=.26*Math.tanh((S+.53*M)*v*Math.min(1,I*4900)/.26),R=(p+A)%o.length;o[R]+=T*(1-m),a[R]+=T*m}};var u=d;let f=e==="glass";for(let g=.03;g<t;g+=(.18+c()**2*2.3)/(f?9:24)){let x=.08+c()*.84,m=.11+c()**3*.88;d(g,m,x),f&&c()<.32&&d(g+.024+c()*.073,m*.53,x)}}let l=this.ctx.createBufferSource(),h=this.ctx.createGain();return h.gain.value=0,l.loop=!0,l.buffer=r,l.connect(h).connect(n),l.start(),h}set(t,e,n=this.ctx.currentTime){if(t===this.amount&&e===this.side)return;let s=e!==0;this.bed.gain.setTargetAtTime(t*(s?.38:1),n,.26),this.roof.gain.setTargetAtTime(t*(s?1.45:.67),n,.18),this.glass.gain.setTargetAtTime(t**1.45*(s?1.95:.14),n,.14),this.pan.pan.setTargetAtTime(e*.29,n,.18),this.amount=t,this.side=e}};var Jc=class{ctx=new AudioContext;gain=this.ctx.createGain();rails=this.ctx.createGain();echo=this.ctx.createGain();echoLevel=0;lastEcho=-1;passing=this.ctx.createGain();lastPass=0;inStation=!1;surf=this.ctx.createGain();shower;side=0;outside=this.ctx.createBiquadFilter();outsideGain=this.ctx.createGain();soundtrack=this.ctx.createGain();score;region=0;sleepTimer;noise=this.ctx.createBuffer(1,this.ctx.sampleRate*4,this.ctx.sampleRate);lastJoint=-1;lastPuff=-1;constructor(){this.gain.gain.value=0;let t=this.ctx.createDynamicsCompressor();t.threshold.value=-6,t.knee.value=5,t.ratio.value=12,t.connect(this.ctx.destination),this.gain.connect(t),this.outside.type="lowpass",this.outside.frequency.value=14e3,this.outside.connect(this.outsideGain).connect(this.gain),this.soundtrack.gain.value=0,this.soundtrack.connect(t);let e=this.noise.getChannelData(0);for(let l=0;l<e.length;l++)e[l]=Math.random()*2-1;this.wind(330,.85,void 0,this.outsideGain),this.wind(1300,.12,void 0,this.outsideGain);let n=this.ctx.createStereoPanner(),s=this.ctx.createOscillator(),r=this.ctx.createGain(),o=this.ctx.createGain();n.pan.value=-.65,s.frequency.value=.148,r.gain.value=.42,o.gain.value=.55,s.connect(r).connect(o.gain),s.start(),this.wind(970,.67,void 0,o),o.connect(n).connect(this.surf).connect(this.outside);let a=this.ctx.createDelay();a.delayTime.value=.196,this.rails.connect(this.outside),this.rails.connect(a).connect(this.echo).connect(this.outside),this.echo.gain.value=0;let c=this.ctx.createStereoPanner();c.pan.value=-.78,this.passing.gain.value=0,this.passing.connect(c).connect(this.outside),this.wind(1450,.94,void 0,this.passing),this.surf.gain.value=0}wind(t,e,n,s=this.gain){let r=this.ctx.createBufferSource(),o=this.ctx.createBiquadFilter(),a=this.ctx.createGain();if(r.buffer=this.noise,o.type="lowpass",o.frequency.value=t,a.gain.value=e,r.connect(o).connect(a).connect(s),n){let c=this.ctx.currentTime;a.gain.setValueAtTime(.001,c),a.gain.linearRampToValueAtTime(e,c+.025),a.gain.exponentialRampToValueAtTime(.001,c+n),r.start(c,Math.random()*2,n)}else r.loop=!0,r.start()}set(t,e){window.clearTimeout(this.sleepTimer),t>0||e>0?this.ctx.resume():this.sleepTimer=window.setTimeout(()=>void this.ctx.suspend(),600),this.gain.gain.setTargetAtTime(t,this.ctx.currentTime,.052),this.soundtrack.gain.setTargetAtTime(e,this.ctx.currentTime,.085),e>0&&!this.score&&(this.score=new Eo(this.ctx,this.soundtrack),this.score.setRegion(this.region)),this.score?.setPlaying(e>0)}setRegion(t){this.region=t,this.score?.setRegion(t);let e=this.ctx.currentTime;this.surf.gain.setTargetAtTime([1,0,.13,.38][t],e,1.18),this.echoLevel=[.025,.32,.04,.17][t]}platformBell(){let t=this.ctx.createStereoPanner();t.pan.value=.61,t.connect(this.gain);let e=this.ctx.currentTime;for(let[n,s]of[[0,659.25],[.54,493.88]]){let r=e+n;for(let[o,a,c]of[[1,.125,2.1],[2.02,.041,1.55],[3.11,.018,.85]]){let l=this.ctx.createOscillator(),h=this.ctx.createGain();l.frequency.value=s*o,h.gain.setValueAtTime(0,r),h.gain.linearRampToValueAtTime(a,r+.012),h.gain.exponentialRampToValueAtTime(1e-5,r+c),l.connect(h).connect(t),l.start(r),l.stop(r+c)}}}weather(t,e,n,s){this.score?.setMood(t,n),t>0&&s&&!this.shower&&(this.shower=new Zc(this.ctx,this.gain)),this.shower?.set(s?t:0,e),this.side!==e&&(this.outside.frequency.setTargetAtTime(e?1420:14e3,this.ctx.currentTime,.14),this.outsideGain.gain.setTargetAtTime(e?.39:1,this.ctx.currentTime,.14),this.side=e)}step(t,e,n){let s=this.ctx.currentTime;if(!this.inStation&&n.station>.7&&this.platformBell(),this.inStation=n.station>.7,(n.passing>0||this.lastPass>0)&&this.passing.gain.setTargetAtTime(n.passing,s,.12),this.lastPass<.32&&n.passing>=.32)for(let c of[329.63,392,493.88]){let l=this.ctx.createOscillator(),h=this.ctx.createGain();l.frequency.setValueAtTime(c*1.044,s),l.frequency.linearRampToValueAtTime(c*.965,s+1.4/e),h.gain.setValueAtTime(0,s),h.gain.linearRampToValueAtTime(.059,s+.15),h.gain.linearRampToValueAtTime(0,s+1.5/e),l.connect(h).connect(this.passing),l.start(s),l.stop(s+1.5/e)}this.lastPass=n.passing;let r=this.echoLevel+.37*n.tunnel;this.lastEcho!==r&&(this.echo.gain.setTargetAtTime(r,s,.32),this.lastEcho=r);let o=Math.floor(t/7),a=Math.floor(t/3.5);if(a!==this.lastPuff&&(this.lastPuff=a,this.wind(2100,.23,.36/e,this.rails)),o!==this.lastJoint){this.lastJoint=o;for(let c of[0,.128]){let l=this.ctx.currentTime+c/e,h=this.ctx.createOscillator(),u=this.ctx.createGain();h.type="triangle",h.frequency.setValueAtTime(c?155:184,l),h.frequency.exponentialRampToValueAtTime(54,l+.1),u.gain.setValueAtTime(.001,l),u.gain.linearRampToValueAtTime(.39,l+.006),u.gain.exponentialRampToValueAtTime(.001,l+.17),h.connect(u).connect(this.rails),h.start(l),h.stop(l+.18)}}}};var Nt=i=>document.querySelector(i),tu=Nt("#journey"),Oi=Nt("#volume"),zi=Nt("#music-volume"),Kc=Nt("#hide"),fr=Nt("#economy"),jc=Nt("#views"),_o=[...jc.querySelectorAll("button")],pp=Nt("#journal"),Jh=Nt("#atlas"),$h,$c=[1,1.5,2,.5],Bi=1,vs=0,xi=!1,kn=!0,mi=!1,An=!0,zn=0,Kh=0,Kn=0,gi,Oe,mp="qrc.railway.settings.v1",gp=document.querySelectorAll(".sky-choice input");function xp(){return{lamp:Nt('input[name="lamp"]:checked').value,trim:Nt('input[name="trim"]:checked').value,clock:Nt('input[name="clock"]:checked').value,paint:Nt('input[name="paint"]:checked').value,light:Nt('input[name="light"]:checked').value,weather:Nt('input[name="weather"]:checked').value}}function _p(){let{light:i,weather:t,paint:e,...n}=xp();Oe?.setDecor(n),Oe?.setPaint(e),Nt("#window").dataset.paint=e,Oe?.setWeather(i,t)}gp.forEach(i=>{i.onchange=()=>{_p(),jn()}});function jn(){try{localStorage.setItem(mp,JSON.stringify({speed:Bi,view:vs,rightWindow:xi,...xp(),hide:Kc.checked,economy:fr.checked,volume:Oi.valueAsNumber,music:zi.valueAsNumber}))}catch{}}function i1(){try{let i=JSON.parse(localStorage.getItem(mp)??"{}");$c.includes(i.speed)&&(Bi=i.speed),Number.isFinite(i.volume)&&(Oi.valueAsNumber=i.volume),Number.isFinite(i.music)&&(zi.valueAsNumber=i.music),Kc.checked=i.hide===!0,fr.checked=i.economy===!0,xi=i.rightWindow===!0;for(let t of gp)i[t.name]===t.value&&(t.checked=!0);Number.isInteger(i.view)&&_o[i.view]&&vo(i.view),Nt("#speed").textContent=Bi+"\xD7"}catch{}}Kc.onchange=jn;fr.onchange=()=>{Oe?.setEconomy(fr.checked),jn()};Oi.onchange=jn;zi.onchange=jn;function eu(i,t,e){Nt(i).querySelector("use").setAttribute("href","#"+t),Nt(i).ariaLabel=e,Nt(i).title=e}function vp(){let i=Nt("#music"),t=Ms[Kn].title;Nt("#track").textContent=t,i.title=i.ariaLabel+" \xB7 "+t+" (B)"}function dr(){let i=An&&!document.hidden&&!!Oe;(!kn||mi)&&!gi&&Oe&&(gi=new Jc),gi?.setRegion(Kn),gi?.set(i&&!kn?Number(Oi.value)/100:0,i&&mi?Number(zi.value)/100:0);let t=Nt("#music");t.setAttribute("aria-pressed",String(mi)),t.ariaLabel=mi?"\u5173\u95ED\u80CC\u666F\u97F3\u4E50":"\u5F00\u542F\u80CC\u666F\u97F3\u4E50",vp(),eu("#sound",kn?"silent":"audible",kn?"\u5F00\u542F\u73AF\u5883\u97F3":"\u5173\u95ED\u73AF\u5883\u97F3")}Nt("#music").onclick=()=>{mi=!mi,mi&&zi.value==="0"&&(zi.value="48"),dr(),jn()};zi.oninput=()=>{mi=zi.value!=="0",dr()};Nt("#sound").onclick=()=>{kn=!kn,!kn&&Oi.value==="0"&&(Oi.value="26"),dr(),jn()};Oi.oninput=()=>{kn=Oi.value==="0",dr()};Nt("#play").onclick=()=>{An=!An,eu("#play",An?"pause":"resume",An?"\u6682\u505C\u884C\u9A76":"\u7EE7\u7EED\u884C\u9A76"),dr()};Nt("#speed").onclick=()=>{Bi=$c[($c.indexOf(Bi)+1)%$c.length],Nt("#speed").textContent=Bi+"\xD7",jn()};function Qc(i){jc.hidden=!i,Nt("#camera").setAttribute("aria-expanded",String(i))}Nt("#camera").onclick=()=>Qc(jc.hidden);document.addEventListener("click",i=>{i.target.closest("nav")||Qc(!1)});function yp(){Oe&&(Oe.reset(),An||Oe.render(zn,vs,Kh,xi,xo.collected))}function bp(){Nt("#swap").textContent=xi?"\u2190 \u770B\u5DE6\u7A97":"\u770B\u53F3\u7A97 \u2192"}Nt("#swap").onclick=()=>{xi=!xi,yp(),bp(),jn()};function vo(i){vs=i,bp(),yp(),_o.forEach((t,e)=>t.setAttribute("aria-pressed",String(i===e))),Nt("#camera span").textContent=_o[i].textContent,Nt("#window").hidden=vs!==2,Qc(!1),jn()}_o.forEach((i,t)=>i.onclick=()=>vo(t));Nt("#inspect-cabin").onclick=()=>{vo(2),Nt("#settings").close()};Nt(".reset").onclick=()=>{xi=!1,vo(0),Nt("#settings").close()};Nt("#fullscreen").hidden=!document.fullscreenEnabled;Nt("#fullscreen").onclick=async()=>{document.fullscreenElement?await document.exitFullscreen():await document.documentElement.requestFullscreen()};document.onfullscreenchange=()=>eu("#fullscreen",document.fullscreenElement?"shrink":"expand",document.fullscreenElement?"\u9000\u51FA\u5168\u5C4F":"\u8FDB\u5165\u5168\u5C4F");var s1=["\u6211\u559C\u6B22\u4ECE\u6D77\u8FB9\u51FA\u53D1\u3002\u5148\u770B\u5230\u7901\u77F3\u4E0A\u7684\u7EA2\u767D\u706F\u5854\uFF0C\u62AC\u5934\u624D\u53D1\u73B0\uFF0C\u4E91\u91CC\u4E5F\u6709\u51E0\u5EA7\u5C0F\u5C9B\u3002","\u6CBF\u7740\u94DC\u7BA1\u5F80\u5C71\u8C37\u91CC\u671B\uFF0C\u53EF\u4EE5\u770B\u89C1\u70DF\u56F1\u540E\u9762\u7684\u5927\u949F\u3002\u542C\u8BF4\u8FD9\u91CC\u7684\u5DE5\u4EBA\u9760\u949F\u58F0\u6362\u73ED\u3002","\u7BF1\u7B06\u4E00\u683C\u4E00\u683C\u5F80\u540E\u8DD1\uFF0C\u9EA6\u7530\u91CC\u7684\u98CE\u8F66\u624D\u6162\u60A0\u60A0\u5730\u8F6C\u4E86\u534A\u5708\u3002\u4ECA\u5929\u8FD9\u6BB5\u8DEF\uFF0C\u9002\u5408\u5750\u5728\u7A97\u8FB9\u3002","\u8F66\u8F6E\u8E0F\u4E0A\u957F\u6865\u4EE5\u540E\uFF0C\u4F4E\u5934\u5C31\u80FD\u770B\u89C1\u6E56\u6C34\u3002\u8FD9\u91CC\u662F\u6211\u60F3\u628A\u8F66\u901F\u8C03\u6162\u4E00\u534A\u7684\u5730\u65B9\u3002"],Mp=-1;function r1(i){let[t,e]=Jn[i];Nt("#region").textContent=t,Nt("#english").textContent=e,gi?.setRegion(i),vp();let n=document.createElement("div"),s=document.createElement("span");s.textContent=e,s.setAttribute("aria-hidden","true"),n.append(t,s),n.onanimationend=()=>n.remove(),Nt("#arrival").replaceChildren(n),Mp=i}var Sp=Nt("#line"),up=Jn.map(([i])=>{let t=document.createElement("span");return t.textContent=i,Sp.append(t),t});function o1(){try{return Zh(localStorage)}catch{return Zh()}}var xo=o1();function Tp(){for(let{name:i,charm:t,souvenir:e}of tn){let n=Nt(`#keepsakes [data-charm="${t}"]`),s=xo.collected.has(t);n.classList.toggle("found",s),n.querySelector("strong").textContent=e,n.querySelector("span").textContent=i+(s?" \xB7 \u5DF2\u6302\u4E0A":" \xB7 \u672A\u6536\u96C6")}}Tp();var fp="",dp=-1;function wp(){let{progress:i,terrain:t}=uo(zn),e=Kn+"-"+t+"-"+(zn/1e3).toFixed(2);Sp.style.setProperty("--position",((Kn+i)/up.length*100).toFixed(2)+"%"),fp!==e&&(fp=e,up.forEach((n,s)=>n.setAttribute("aria-current",s===Kn?"location":"false")),Nt("#stamp").textContent=Jn[Kn][0]+" \xB7 "+t,Nt("#entry").textContent=s1[Kn],Nt("#distance").textContent="\u5DF2\u884C\u9A76 "+(zn/1e3).toFixed(2)+" km")}document.querySelectorAll("[data-dialog]").forEach(i=>{let t=Nt("#"+i.dataset.dialog);i.onclick=()=>{t.showModal(),t===pp&&wp(),t===Jh&&($h??=hp(Jh),$h(zn))},t.querySelector(".close").onclick=()=>t.close(),t.onclick=e=>{e.target===t&&!t.matches(":hover")&&t.close()}});var Ep=performance.now();function a1(){Ep=performance.now(),document.body.classList.remove("idle")}for(let i of["pointermove","pointerdown","keydown","focusin","wheel"])document.addEventListener(i,a1);document.addEventListener("keydown",i=>{document.querySelector("dialog[open]")||i.metaKey||i.ctrlKey||i.altKey||i.repeat||(i.code==="Escape"&&Qc(!1),i.code==="Space"&&!i.target.closest("button")&&(i.preventDefault(),Nt("#play").click()),i.code==="KeyG"&&Nt('[data-dialog="atlas"]').click(),i.code==="KeyB"&&Nt("#music").click(),i.code==="KeyM"&&Nt("#sound").click(),i.code==="KeyC"&&vo((vs+1)%_o.length))});var jh=performance.now(),c1=ap();document.addEventListener("visibilitychange",()=>{jh=performance.now(),dr()});function Qh(i){if(!Oe)return;if(!c1(i,fr.checked&&An&&!document.hidden)){requestAnimationFrame(Qh);return}let t=Math.max(0,Math.min(.12,(i-jh)/1e3));jh=i,!document.hidden&&An&&(Kh+=t,zn+=t*Bi*10),Oe.trackFrame(An&&!document.hidden?t:0),xo.collected.size<tn.length&&xo.visit(zn)&&Tp(),Kn=Oe.render(zn,vs,Kh,xi,xo.collected),gi&&An&&!document.hidden&&(!kn||mi)&&(gi.weather(Oe.effects.rain,vs===2?xi?1:-1:0,Oe.effects.night,!kn),kn||gi.step(zn,Bi,Oe.effects)),Mp!==Kn&&r1(Kn);let{metres:e,name:n}=ui(zn).previous;e>=0&&e!==dp&&(dp=e,Nt("#station").textContent=n,Nt("#mileage").textContent=(e/1e3).toFixed(2)+" km",Nt("#postmark").hidden=!1),Jh.open&&An&&$h?.(zn),pp.open&&An&&wp(),Kc.checked&&i-Ep>5e3&&jc.hidden&&!document.querySelector("dialog[open]")&&document.body.classList.add("idle"),requestAnimationFrame(Qh)}function Ap(){Nt("#error").hidden=!1,Nt("footer").hidden=!0,tu.hidden=!0,gi?.set(0,0),Oe=void 0}tu.addEventListener("webglcontextlost",Ap);try{i1(),Oe=lp(tu,i=>Nt(`[data-dialog="${i}"]`).click()),_p(),Oe.setEconomy(fr.checked),requestAnimationFrame(Qh)}catch(i){console.error(i),Ap()}})();
/*! For license information please see ride.js.LEGAL.txt */
