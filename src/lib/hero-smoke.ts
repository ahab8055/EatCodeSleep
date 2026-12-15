/**
 * Hero background smoke, ported from the design exploration (eatcode-sleepin, variant E):
 * domain-warped fbm noise tinted brand red, anchored top-right, billowing toward a
 * lazily-followed pointer. Rendered at 60% resolution: smoke is soft, pixels are not.
 */

const VERT = 'attribute vec2 p;void main(){gl_Position=vec4(p,0.0,1.0);}';

const FRAG = `precision highp float;
uniform vec2 uRes;
uniform float uTime;
uniform vec2 uMouse;

float hash(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
float noise(vec2 p){
  vec2 i = floor(p), f = fract(p);
  vec2 u = f * f * (3.0 - 2.0 * f);
  return mix(mix(hash(i), hash(i + vec2(1.0, 0.0)), u.x),
             mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), u.x), u.y);
}
float fbm(vec2 p){
  float v = 0.0, a = 0.5;
  for (int i = 0; i < 5; i++) { v += a * noise(p); p = p * 2.03 + vec2(1.7, 9.2); a *= 0.5; }
  return v;
}

void main(){
  vec2 uv = gl_FragCoord.xy / uRes;
  float ar = uRes.x / uRes.y;
  vec2 p = vec2(uv.x * ar, uv.y);
  float t = uTime * 0.045;

  vec2 q = vec2(fbm(p * 1.5 + t), fbm(p * 1.5 - t + 3.1));
  vec2 r = vec2(fbm(p * 1.7 + q * 2.2 + vec2(1.7, 9.2) + t * 1.4),
                fbm(p * 1.7 + q * 2.2 + vec2(8.3, 2.8) - t));
  float f = fbm(p * 1.3 + r * 1.8);

  vec2 m = vec2(uMouse.x * ar, uMouse.y);
  float near = exp(-3.2 * distance(p, m));
  float anchor = exp(-1.9 * distance(p, vec2(ar * 0.82, 0.12)));

  float heat = smoothstep(0.02, 0.95, f * f * (anchor * 1.9 + near * 1.1));

  vec3 bg  = vec3(10.0, 16.0, 32.0) / 255.0;   // --bg
  vec3 red = vec3(255.0, 46.0, 46.0) / 255.0;  // --primary
  vec3 col = mix(bg, red, heat * 0.5);

  // soft vignette back into the page colour
  col = mix(bg, col, smoothstep(1.35, 0.25, distance(uv, vec2(0.62, 0.3))));
  // dither against banding
  col += (hash(gl_FragCoord.xy + fract(uTime)) - 0.5) / 255.0;
  gl_FragColor = vec4(col, 1.0);
}`;

export function initSmoke(canvas: HTMLCanvasElement, pointer: { x: number; y: number }) {
  const gl = canvas.getContext('webgl', {
    antialias: false,
    alpha: false,
    powerPreference: 'low-power',
    // Software GL renders this full-screen shader on the CPU; return null and keep the CSS gradient fallback.
    failIfMajorPerformanceCaveat: true,
  });
  if (!gl) return null;

  const compile = (type: number, src: string) => {
    const s = gl.createShader(type)!;
    gl.shaderSource(s, src);
    gl.compileShader(s);
    return s;
  };
  const prog = gl.createProgram()!;
  gl.attachShader(prog, compile(gl.VERTEX_SHADER, VERT));
  gl.attachShader(prog, compile(gl.FRAGMENT_SHADER, FRAG));
  gl.linkProgram(prog);
  if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) return null;
  gl.useProgram(prog);

  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
  const attr = gl.getAttribLocation(prog, 'p');
  gl.enableVertexAttribArray(attr);
  gl.vertexAttribPointer(attr, 2, gl.FLOAT, false, 0, 0);
  const uRes = gl.getUniformLocation(prog, 'uRes');
  const uTime = gl.getUniformLocation(prog, 'uTime');
  const uMouse = gl.getUniformLocation(prog, 'uMouse');

  const resize = () => {
    const dpr = Math.min(devicePixelRatio || 1, 1.5) * 0.6;
    canvas.width = Math.max(1, Math.round(canvas.clientWidth * dpr));
    canvas.height = Math.max(1, Math.round(canvas.clientHeight * dpr));
    gl.viewport(0, 0, canvas.width, canvas.height);
    gl.uniform2f(uRes, canvas.width, canvas.height);
  };
  resize();
  new ResizeObserver(resize).observe(canvas);

  // Smoke drifts after the pointer slowly; start 40s in so it is already formed on load.
  const target = { x: 0.75, y: 0.3 };
  const eased = { ...target };
  const draw = (t: number) => {
    if (pointer.x > -9999) {
      target.x = pointer.x / canvas.clientWidth;
      target.y = 1 - pointer.y / canvas.clientHeight;
    }
    eased.x += (target.x - eased.x) * 0.035;
    eased.y += (target.y - eased.y) * 0.035;
    gl.uniform1f(uTime, t + 40);
    gl.uniform2f(uMouse, eased.x, eased.y);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
  };

  canvas.dataset.ready = 'true';
  return { draw };
}
