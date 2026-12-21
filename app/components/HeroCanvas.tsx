"use client";

import { useEffect, useRef } from "react";

/* Métal liquide en 3D (raymarching WebGL, sans librairie) :
   des gouttes de chrome noir qui fusionnent, reflètent un studio éclairé
   (bandes blanches + un panneau bleu) et suivent le curseur.
   - se met en pause hors écran ;
   - baisse sa résolution si la machine peine ;
   - image fixe si l'utilisateur préfère réduire les animations ;
   - repli en CSS si WebGL est indisponible. */

const VERT = `attribute vec2 aPos;
void main(){ gl_Position = vec4(aPos, 0.0, 1.0); }`;

const FRAG = `
#ifdef GL_FRAGMENT_PRECISION_HIGH
precision highp float;
#else
precision mediump float;
#endif
uniform vec2 uRes;
uniform float uTime;
uniform vec4 uBalls[7];
uniform vec4 uCS;
uniform float uBoundR;
uniform float uEnv;
uniform vec3 uAccent;

const float CAM_Z = 6.0;
const float FOCAL = 2.0;

float smin(float a, float b, float k){
  float h = max(k - abs(a - b), 0.0) / k;
  return min(a, b) - h * h * k * 0.25;
}

float map(vec3 p){
  vec3 q = (p - uCS.xyz) / uCS.w;
  float d = length(q - uBalls[0].xyz) - uBalls[0].w;
  for (int i = 1; i < 7; i++){
    d = smin(d, length(q - uBalls[i].xyz) - uBalls[i].w, 0.56);
  }
  d += 0.016 * sin(q.x * 5.0 + uTime * 0.9) * sin(q.y * 4.3 - uTime * 0.7) * sin(q.z * 4.7 + uTime * 0.5);
  return d * uCS.w;
}

vec3 calcNormal(vec3 p){
  vec2 e = vec2(1.0, -1.0) * 0.0015 * uCS.w;
  return normalize(e.xyy * map(p + e.xyy) + e.yyx * map(p + e.yyx) + e.yxy * map(p + e.yxy) + e.xxx * map(p + e.xxx));
}

vec3 env(vec3 d){
  float c = cos(uEnv), s = sin(uEnv);
  d.xz = mat2(c, -s, s, c) * d.xz;
  float y = d.y;
  vec3 col = mix(vec3(0.006), vec3(0.055, 0.053, 0.05), smoothstep(-0.9, 0.9, y));
  col += vec3(0.35, 0.34, 0.32) * smoothstep(0.035, 0.0, abs(y - 0.02));
  float top = smoothstep(0.74, 0.78, y) * smoothstep(0.36, 0.30, abs(d.x + 0.12));
  col += vec3(1.0, 0.985, 0.96) * top * 1.7;
  float strip = smoothstep(0.075, 0.035, abs(d.x - 0.70)) * smoothstep(-0.30, -0.24, y) * smoothstep(0.80, 0.74, y);
  col += vec3(1.0) * strip * 2.6;
  float strip2 = smoothstep(0.03, 0.012, abs(d.x - 0.36)) * smoothstep(-0.1, 0.0, y) * smoothstep(0.6, 0.5, y);
  col += vec3(0.9) * strip2 * 1.2;
  float acc = smoothstep(0.2, 0.12, abs(d.x + 0.74)) * smoothstep(-0.55, -0.45, y) * smoothstep(0.45, 0.35, y);
  col += uAccent * acc * 3.0;
  col += vec3(0.03, 0.028, 0.026) * smoothstep(-0.5, -1.0, y);
  return col;
}

vec3 shade(vec3 p, vec3 rd){
  vec3 n = calcNormal(p);
  vec3 r = reflect(rd, n);
  float ndv = clamp(dot(n, -rd), 0.0, 1.0);
  vec3 col = env(r) * (0.6 + 0.4 * pow(1.0 - ndv, 5.0));
  col += uAccent * pow(1.0 - ndv, 3.0) * 0.05;
  return col;
}

vec3 aces(vec3 x){
  return clamp((x * (2.51 * x + 0.03)) / (x * (2.43 * x + 0.59) + 0.14), 0.0, 1.0);
}

void main(){
  vec2 uv = (gl_FragCoord.xy - 0.5 * uRes) / uRes.y;
  vec3 ro = vec3(0.0, 0.0, CAM_Z);
  vec3 rd = normalize(vec3(uv, -FOCAL));

  vec3 oc = ro - uCS.xyz;
  float b = dot(oc, rd);
  float c = dot(oc, oc) - uBoundR * uBoundR;
  float h = b * b - c;
  if (h < 0.0) { gl_FragColor = vec4(0.0); return; }
  h = sqrt(h);
  float t = max(-b - h, 0.0);
  float tEnd = -b + h;

  float minD = 1e4;
  float tMin = t;
  bool hit = false;
  for (int i = 0; i < 80; i++){
    float d = map(ro + rd * t);
    if (d < minD){ minD = d; tMin = t; }
    if (d < 0.0005 * t){ hit = true; break; }
    t += d * 0.9;
    if (t > tEnd) break;
  }

  float px = 1.5 * tMin / (FOCAL * uRes.y);
  vec3 col;
  float alpha;
  if (hit){ col = shade(ro + rd * t, rd); alpha = 1.0; }
  else if (minD < px){ col = shade(ro + rd * tMin, rd); alpha = 1.0 - minD / px; }
  else { gl_FragColor = vec4(0.0); return; }

  col = pow(aces(col * 1.05), vec3(0.4545));
  gl_FragColor = vec4(col * alpha, alpha);
}`;

/* Trajectoires des gouttes, en unités locales :
   amplitude x/y/z, vitesse angulaire x/y/z, phase, rayon */
const BALLS: readonly (readonly number[])[] = [
  [0.66, 0.45, 0.36, 0.31, 0.43, 0.27, 0.0, 0.56],
  [0.61, 0.56, 0.46, 0.37, 0.29, 0.33, 1.7, 0.46],
  [0.79, 0.38, 0.36, 0.23, 0.37, 0.41, 3.1, 0.42],
  [0.47, 0.70, 0.50, 0.41, 0.25, 0.29, 4.4, 0.38],
  [0.38, 0.36, 0.58, 0.47, 0.51, 0.35, 5.6, 0.33],
  [0.88, 0.27, 0.36, 0.19, 0.53, 0.23, 2.4, 0.29],
];
const MOUSE_R = 0.4;
const WORLD_PER_UV = 3; // CAM_Z / FOCAL
const CLUSTER_R = 1.45; // rayon approximatif du groupe en unités locales

/* Où placer le métal selon le format : à droite sur grand écran, en haut sur mobile */
function layout(aspect: number) {
  if (aspect >= 1) {
    const cr = 0.36;
    return { cu: Math.min(0.17 * aspect, 0.5 * aspect - cr - 0.03), cv: 0.05, cr };
  }
  if (aspect >= 0.8) return { cu: 0.12 * aspect, cv: 0.14, cr: 0.27 };
  return { cu: 0, cv: 0.2, cr: Math.min(0.41 * aspect, 0.24) };
}

const clamp = (v: number, a: number, b: number) => Math.min(Math.max(v, a), b);
const easeOutCubic = (x: number) => 1 - Math.pow(1 - x, 3);

function compile(gl: WebGLRenderingContext, type: number, src: string) {
  const s = gl.createShader(type);
  if (!s) return null;
  gl.shaderSource(s, src);
  gl.compileShader(s);
  if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) {
    gl.deleteShader(s);
    return null;
  }
  return s;
}

function getContext(canvas: HTMLCanvasElement): WebGLRenderingContext | null {
  try {
    return canvas.getContext("webgl", {
      alpha: true,
      premultipliedAlpha: true,
      antialias: false,
      depth: false,
      stencil: false,
      powerPreference: "high-performance",
    });
  } catch {
    return null;
  }
}

export default function HeroCanvas() {
  const wrapRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const wrap = wrapRef.current;
    const canvas = canvasRef.current;
    if (!wrap || !canvas) return;
    const fail = () => {
      wrap.dataset.webgl = "off";
    };

    const gl = getContext(canvas);
    if (!gl) return fail();

    const vs = compile(gl, gl.VERTEX_SHADER, VERT);
    const fs = compile(gl, gl.FRAGMENT_SHADER, FRAG);
    const program = gl.createProgram();
    if (!vs || !fs || !program) return fail();
    gl.attachShader(program, vs);
    gl.attachShader(program, fs);
    gl.linkProgram(program);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return fail();
    gl.useProgram(program);

    const buffer = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    const aPos = gl.getAttribLocation(program, "aPos");
    gl.enableVertexAttribArray(aPos);
    gl.vertexAttribPointer(aPos, 2, gl.FLOAT, false, 0, 0);

    const u = (name: string) => gl.getUniformLocation(program, name);
    const U = {
      res: u("uRes"),
      time: u("uTime"),
      balls: u("uBalls"),
      cs: u("uCS"),
      bound: u("uBoundR"),
      env: u("uEnv"),
      accent: u("uAccent"),
    };
    gl.uniform3f(U.accent, 0.0, 0.42, 1.0);
    gl.clearColor(0, 0, 0, 0);

    const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const growDelay = document.documentElement.dataset.intro === "skip" ? 0.1 : 1.0;
    const maxPR = Math.min(window.devicePixelRatio || 1, 1.5);
    let quality = window.innerWidth < 768 ? 0.8 : 0.9;
    let w = 1;
    let h = 1;

    const resize = () => {
      const r = canvas.getBoundingClientRect();
      w = Math.max(r.width, 1);
      h = Math.max(r.height, 1);
      canvas.width = Math.max(1, Math.round(w * maxPR * quality));
      canvas.height = Math.max(1, Math.round(h * maxPR * quality));
      gl.viewport(0, 0, canvas.width, canvas.height);
    };
    resize();

    const pointer = { x: 0, y: 0, active: false };
    const onPointer = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      const r = canvas.getBoundingClientRect();
      if (e.clientY < r.top || e.clientY > r.bottom) {
        pointer.active = false;
        return;
      }
      pointer.x = ((e.clientX - r.left - r.width / 2) / r.height) * WORLD_PER_UV;
      pointer.y = ((r.top + r.height / 2 - e.clientY) / r.height) * WORLD_PER_UV;
      pointer.active = true;
    };
    const onPointerLeave = () => {
      pointer.active = false;
    };
    window.addEventListener("pointermove", onPointer, { passive: true });
    document.documentElement.addEventListener("pointerleave", onPointerLeave);

    const data = new Float32Array(28);
    const mouseL = { x: 0.9, y: 0.2 };
    let envSmooth = 0;
    const t0 = performance.now();
    let last = 0;

    const draw = (now: number) => {
      const t = calm ? 6 : (now - t0) / 1000;
      const dt = last ? Math.min((now - last) / 1000, 0.1) : 1 / 60;
      last = now;

      const L = layout(w / h);
      const S = (L.cr * WORLD_PER_UV) / CLUSTER_R;
      const cx = L.cu * WORLD_PER_UV;
      const cy = L.cv * WORLD_PER_UV;
      const grow = calm ? 1 : easeOutCubic(clamp((t - growDelay) / 1.8, 0, 1));
      const scroll = clamp(window.scrollY / h, 0, 1);
      const spread = (1 + scroll * 0.6) * (0.35 + 0.65 * grow);
      const rot = t * 0.12 + scroll * 1.4;
      const cr = Math.cos(rot);
      const sr = Math.sin(rot);

      let bound = 0;
      for (let i = 0; i < BALLS.length; i++) {
        const [ax, ay, az, wx, wy, wz, ph, r] = BALLS[i];
        const x0 = ax * Math.sin(t * wx + ph);
        const y0 = ay * Math.sin(t * wy + ph * 1.3 + 1.0);
        const z0 = az * Math.sin(t * wz + ph * 0.7 + 2.0);
        const x = (x0 * cr - z0 * sr) * spread;
        const y = y0 * spread;
        const z = (x0 * sr + z0 * cr) * spread;
        const rr = r * grow * (1 - scroll * 0.25);
        data[i * 4] = x;
        data[i * 4 + 1] = y;
        data[i * 4 + 2] = z;
        data[i * 4 + 3] = rr;
        bound = Math.max(bound, Math.hypot(x, y, z) + rr);
      }

      // La 7e goutte suit le curseur (ou dérive seule sur mobile).
      let tx: number;
      let ty: number;
      if (pointer.active && !calm) {
        tx = (pointer.x - cx) / S;
        ty = (pointer.y - cy) / S;
      } else {
        tx = 0.95 * Math.sin(t * 0.5);
        ty = 0.6 * Math.cos(t * 0.37);
      }
      const len = Math.hypot(tx, ty);
      if (len > 1.6) {
        tx *= 1.6 / len;
        ty *= 1.6 / len;
      }
      const k = calm ? 1 : 1 - Math.pow(0.02, dt);
      mouseL.x += (tx - mouseL.x) * k;
      mouseL.y += (ty - mouseL.y) * k;
      const mr = MOUSE_R * grow;
      data[24] = mouseL.x;
      data[25] = mouseL.y;
      data[26] = 0.35;
      data[27] = mr;
      bound = Math.max(bound, Math.hypot(mouseL.x, mouseL.y, 0.35) + mr) + 0.3;

      const envTarget = pointer.active ? (pointer.x - cx) * 0.12 : 0;
      envSmooth += (envTarget - envSmooth) * k;

      gl.uniform2f(U.res, canvas.width, canvas.height);
      gl.uniform1f(U.time, t);
      gl.uniform4fv(U.balls, data);
      gl.uniform4f(U.cs, cx, cy, 0, S);
      gl.uniform1f(U.bound, bound * S);
      gl.uniform1f(U.env, t * 0.06 + envSmooth);
      gl.clear(gl.COLOR_BUFFER_BIT);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
      if (!wrap.dataset.ready) wrap.dataset.ready = "1";
    };

    // Boucle : ne tourne que si le hero est visible ; baisse la résolution si besoin.
    let raf = 0;
    let running = false;
    let frames = 0;
    let avg = 16.7;
    let prev = 0;
    const loop = (now: number) => {
      raf = requestAnimationFrame(loop);
      if (prev) avg = avg * 0.92 + (now - prev) * 0.08;
      prev = now;
      frames++;
      if (frames > 90 && frames % 60 === 0 && avg > 24 && quality > 0.5) {
        quality = Math.max(0.5, quality - 0.12);
        resize();
      }
      draw(now);
    };
    const start = () => {
      if (running || calm) return;
      running = true;
      prev = 0;
      last = 0;
      raf = requestAnimationFrame(loop);
    };
    const stop = () => {
      running = false;
      cancelAnimationFrame(raf);
    };

    const ro = new ResizeObserver(() => {
      resize();
      if (calm) draw(performance.now());
    });
    ro.observe(canvas);

    const io = new IntersectionObserver(([entry]) => (entry.isIntersecting ? start() : stop()));
    io.observe(wrap);

    const onLost = (e: Event) => {
      e.preventDefault();
      stop();
      fail();
    };
    canvas.addEventListener("webglcontextlost", onLost);

    if (calm) draw(performance.now());
    else start();

    return () => {
      stop();
      ro.disconnect();
      io.disconnect();
      canvas.removeEventListener("webglcontextlost", onLost);
      window.removeEventListener("pointermove", onPointer);
      document.documentElement.removeEventListener("pointerleave", onPointerLeave);
      gl.deleteBuffer(buffer);
      gl.deleteProgram(program);
      gl.deleteShader(vs);
      gl.deleteShader(fs);
    };
  }, []);

  return (
    <div ref={wrapRef} className="hero-canvas" aria-hidden="true">
      <canvas ref={canvasRef} />
      <div className="hero-fallback" />
    </div>
  );
}
