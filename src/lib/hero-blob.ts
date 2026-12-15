/**
 * Glossy red blob for the home hero: a dense icosphere whose vertices are pushed
 * by animated Perlin noise (technique from 21st.dev "R3F Blob"), shaded with a
 * clearcoated physical material lit by a studio environment for real reflections.
 * Loaded lazily so three.js never blocks the first paint.
 */
import {
  IcosahedronGeometry,
  Mesh,
  PerspectiveCamera,
  Scene,
  ShaderMaterial,
  WebGLRenderer,
} from 'three';

// Classic 3D Perlin noise (Stefan Gustavson), as used by the 21st.dev R3F Blob.
const NOISE = `
uniform float uTime;
uniform float uAmp;
vec4 permute(vec4 x){return mod(((x*34.0)+1.0)*x,289.0);}
vec4 taylorInvSqrt(vec4 r){return 1.79284291400159-0.85373472095314*r;}
vec3 fade(vec3 t){return t*t*t*(t*(t*6.0-15.0)+10.0);}
float cnoise(vec3 P){
  vec3 Pi0=floor(P),Pi1=Pi0+vec3(1.0);Pi0=mod(Pi0,289.0);Pi1=mod(Pi1,289.0);
  vec3 Pf0=fract(P),Pf1=Pf0-vec3(1.0);
  vec4 ix=vec4(Pi0.x,Pi1.x,Pi0.x,Pi1.x),iy=vec4(Pi0.yy,Pi1.yy),iz0=Pi0.zzzz,iz1=Pi1.zzzz;
  vec4 ixy=permute(permute(ix)+iy),ixy0=permute(ixy+iz0),ixy1=permute(ixy+iz1);
  vec4 gx0=ixy0/7.0,gy0=fract(floor(gx0)/7.0)-0.5;gx0=fract(gx0);
  vec4 gz0=vec4(0.5)-abs(gx0)-abs(gy0),sz0=step(gz0,vec4(0.0));
  gx0-=sz0*(step(0.0,gx0)-0.5);gy0-=sz0*(step(0.0,gy0)-0.5);
  vec4 gx1=ixy1/7.0,gy1=fract(floor(gx1)/7.0)-0.5;gx1=fract(gx1);
  vec4 gz1=vec4(0.5)-abs(gx1)-abs(gy1),sz1=step(gz1,vec4(0.0));
  gx1-=sz1*(step(0.0,gx1)-0.5);gy1-=sz1*(step(0.0,gy1)-0.5);
  vec3 g000=vec3(gx0.x,gy0.x,gz0.x),g100=vec3(gx0.y,gy0.y,gz0.y),g010=vec3(gx0.z,gy0.z,gz0.z),g110=vec3(gx0.w,gy0.w,gz0.w);
  vec3 g001=vec3(gx1.x,gy1.x,gz1.x),g101=vec3(gx1.y,gy1.y,gz1.y),g011=vec3(gx1.z,gy1.z,gz1.z),g111=vec3(gx1.w,gy1.w,gz1.w);
  vec4 norm0=taylorInvSqrt(vec4(dot(g000,g000),dot(g010,g010),dot(g100,g100),dot(g110,g110)));
  g000*=norm0.x;g010*=norm0.y;g100*=norm0.z;g110*=norm0.w;
  vec4 norm1=taylorInvSqrt(vec4(dot(g001,g001),dot(g011,g011),dot(g101,g101),dot(g111,g111)));
  g001*=norm1.x;g011*=norm1.y;g101*=norm1.z;g111*=norm1.w;
  float n000=dot(g000,Pf0),n100=dot(g100,vec3(Pf1.x,Pf0.yz)),n010=dot(g010,vec3(Pf0.x,Pf1.y,Pf0.z)),n110=dot(g110,vec3(Pf1.xy,Pf0.z));
  float n001=dot(g001,vec3(Pf0.xy,Pf1.z)),n101=dot(g101,vec3(Pf1.x,Pf0.y,Pf1.z)),n011=dot(g011,vec3(Pf0.x,Pf1.yz)),n111=dot(g111,Pf1);
  vec3 f=fade(Pf0);
  vec4 nz=mix(vec4(n000,n100,n010,n110),vec4(n001,n101,n011,n111),f.z);
  vec2 nyz=mix(nz.xy,nz.zw,f.y);
  return 2.2*mix(nyz.x,nyz.y,f.x);
}
vec3 displace(vec3 p){
  vec3 s=normalize(p);
  float d=cnoise(s*1.2+uTime*0.2)*0.75+cnoise(s*2.3-uTime*0.27)*0.28;
  return s*(1.0+uAmp*d);
}`;

export function initBlob(
  canvas: HTMLCanvasElement,
  pointer: { x: number; y: number; nx: number; ny: number },
  root: HTMLElement,
) {
  const renderer = new WebGLRenderer({
    canvas,
    alpha: true,
    antialias: true,
    powerPreference: 'high-performance',
    // No GPU (software GL) would render this on the CPU and stall the page for seconds: throw, caller skips the blob.
    failIfMajorPerformanceCaveat: true,
  });
  renderer.setPixelRatio(Math.min(devicePixelRatio || 1, 2));

  const scene = new Scene();
  const camera = new PerspectiveCamera(32, 1, 0.1, 20);
  camera.position.z = 4.6;

  const uniforms = { uTime: { value: 0 }, uAmp: { value: 0.3 } };
  const material = new ShaderMaterial({
    uniforms,
    vertexShader: `${NOISE}
varying vec3 vNormal;
varying vec3 vView;
void main(){
  // Displace, then rebuild the normal from two displaced neighbours so lighting follows the new shape.
  vec3 p=displace(position);
  vec3 tg=normalize(cross(normal,abs(normal.y)<0.99?vec3(0.0,1.0,0.0):vec3(1.0,0.0,0.0)));
  vec3 bt=cross(normal,tg);
  vec3 dn=normalize(cross(displace(position+tg*0.01)-p,displace(position+bt*0.01)-p));
  vNormal=normalize(normalMatrix*dn);
  vec4 mv=modelViewMatrix*vec4(p,1.0);
  vView=-mv.xyz;
  gl_Position=projectionMatrix*mv;
}`,
    // Shading from the reference site: most of the body falls into deep maroon, light only on top.
    fragmentShader: `
varying vec3 vNormal;
varying vec3 vView;
void main(){
  vec3 N=normalize(vNormal);
  vec3 V=normalize(vView);
  vec3 L=normalize(vec3(-0.5,0.8,0.6));
  vec3 R=reflect(-V,N);
  vec3 red=vec3(1.0,0.18,0.18);
  vec3 deep=vec3(0.2,0.02,0.04);
  vec3 ink=vec3(0.91,0.93,0.96);
  float diff=max(dot(N,L),0.0);
  // fake studio: two soft boxes and a floor glow in the reflection
  float box1=smoothstep(0.55,0.75,R.y)*smoothstep(0.9,0.2,abs(R.x+0.2));
  float box2=smoothstep(0.65,0.9,-R.x)*smoothstep(0.6,0.1,abs(R.y-0.1))*0.6;
  float floorGlow=smoothstep(-0.2,-0.9,R.y)*0.35;
  float spec=pow(max(dot(R,L),0.0),90.0);
  float fres=pow(1.0-max(dot(N,V),0.0),3.0);
  vec3 col=mix(deep,red,diff*0.85+0.1);
  col+=red*floorGlow;
  col+=mix(red,ink,0.55)*(box1+box2)*0.75;
  col+=ink*spec*1.2;
  col+=red*fres*0.9;
  gl_FragColor=vec4(col,1.0);
}`,
  });

  const blob = new Mesh(new IcosahedronGeometry(1, 72), material);
  scene.add(blob);

  const draw = (t: number) => {
    const w = canvas.clientWidth;
    const h = canvas.clientHeight;
    if (!w || !h) return;
    if (canvas.width !== Math.round(w * renderer.getPixelRatio())) {
      renderer.setSize(w, h, false);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
    }

    // Swell a little while the pointer is over the blob; turn slowly, leaning toward the pointer.
    const c = canvas.getBoundingClientRect();
    const r = root.getBoundingClientRect();
    const px = pointer.x + r.left;
    const py = pointer.y + r.top;
    const over = px > c.left && px < c.right && py > c.top && py < c.bottom;
    uniforms.uAmp.value += ((over ? 0.4 : 0.3) - uniforms.uAmp.value) * 0.04;
    uniforms.uTime.value = t;
    blob.rotation.y += (t * 0.18 + pointer.nx * 0.5 - blob.rotation.y) * 0.05;
    blob.rotation.x += (t * 0.11 + pointer.ny * 0.35 - blob.rotation.x) * 0.05;

    renderer.render(scene, camera);
  };

  canvas.dataset.ready = 'true';
  return { draw };
}
