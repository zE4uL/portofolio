"use client";

import { useEffect, useRef, useState } from "react";

/**
 * ShaderAtmosphere — a fixed, full-viewport WebGL field behind the page.
 * Slow fbm noise tinted with the theme accent, a soft pointer bloom, and a hue/energy
 * shift driven by --atmos-progress (0..1, set by the page: scroll position or chapter).
 *
 * Cheap by design: renders at ≤ 0.5× DPR, capped to 30fps, pauses when the tab is hidden
 * or the canvas is off-screen, renders a single still frame under prefers-reduced-motion,
 * and falls back to nothing if WebGL is unavailable (the CSS gradients remain).
 */

const VERT = `attribute vec2 p; void main(){ gl_Position = vec4(p, 0.0, 1.0); }`;

const FRAG = `
precision mediump float;
uniform vec2  uRes;
uniform float uTime;
uniform vec2  uPointer;   // 0..1, y up
uniform float uProgress;  // 0..1 story progress
uniform vec3  uAccent;    // theme accent
uniform vec3  uWarm;      // secondary tint (sticker yellow / ember)
uniform vec3  uPaper;     // page ground the field sits on
uniform float uDark;      // 0 light, 1 dark
uniform float uIntensity; // master alpha
uniform float uTone;      // 0 setup, 1 decide, 2 outcome, 3 reflect
uniform float uPulse;     // one-shot warm pulse (decays)

float hash(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
float noise(vec2 p){
  vec2 i = floor(p), f = fract(p);
  vec2 u = f*f*(3.0-2.0*f);
  return mix(mix(hash(i), hash(i+vec2(1,0)), u.x), mix(hash(i+vec2(0,1)), hash(i+vec2(1,1)), u.x), u.y);
}
float fbm(vec2 p){
  float v = 0.0, a = 0.5;
  mat2 r = mat2(0.8, 0.6, -0.6, 0.8);
  for(int i=0;i<5;i++){ v += a*noise(p); p = r*p*2.03 + 0.7; a *= 0.5; }
  return v;
}

void main(){
  vec2 uv = gl_FragCoord.xy / uRes;
  vec2 q = uv; q.x *= uRes.x / uRes.y;
  float t = uTime * 0.05;

  // two drifting noise fields, the second warped by the first
  float n1 = fbm(q * 1.6 + vec2(t, -t * 0.7) + uProgress * 2.0);
  float n2 = fbm(q * 2.4 - vec2(t * 0.6, t * 0.4) + n1 * 1.5);
  float field = smoothstep(0.35, 0.85, n2);

  // pointer bloom
  vec2 pp = uPointer; pp.x *= uRes.x / uRes.y;
  float bloom = exp(-pow(distance(q, pp) * 2.2, 2.0));

  // chapter tone: setup = cool accent, decide = focused accent, outcome = warm, reflect = calm
  float warmth = smoothstep(1.5, 2.0, uTone) * (1.0 - smoothstep(2.5, 3.0, uTone)) * 0.6 + uPulse * 0.5;
  float energy = mix(0.75, 1.15, smoothstep(0.5, 1.0, uTone)) * (1.0 - smoothstep(2.5, 3.0, uTone) * 0.35);
  vec3 tint = mix(uAccent, uWarm, clamp(warmth, 0.0, 0.8));
  float alpha = (field * 0.9 + bloom * 0.7) * uIntensity * energy;

  float edge = smoothstep(0.0, 0.35, uv.y) * smoothstep(1.0, 0.55, uv.y) * 0.6 + 0.4;
  alpha *= edge;
  float a = alpha * mix(0.22, 0.27, uDark);

  // Output is a final premultiplied pixel (premultipliedAlpha context, no GL blending).
  // Never write colour above alpha: browsers composite such pixels inconsistently.
  if (uDark > 0.5) {
    // dark: an additive glow of the tint (CSS screen)
    gl_FragColor = vec4(tint * a, a);
  } else {
    // light: lift the paper toward the tint, paper * (1 + 0.9a(tint - a)), drawn as a
    // normal blend with the least coverage that reaches it (multiply can only darken)
    vec3 lift = uPaper * 0.9 * a * (tint - a);
    vec3 room = mix(uPaper, 1.0 - uPaper, step(0.0, lift));
    vec3 need = abs(lift) / max(room, vec3(0.001));
    float g = clamp(max(need.r, max(need.g, need.b)), 0.0, 1.0);
    gl_FragColor = vec4(clamp(uPaper + lift / max(g, 0.001), 0.0, 1.0) * g, g);
  }
}
`;

function hexToRgb(hex: string): [number, number, number] {
  const h = hex.trim().replace("#", "");
  const v = h.length === 3 ? h.split("").map((c) => c + c).join("") : h;
  const n = parseInt(v, 16);
  return [((n >> 16) & 255) / 255, ((n >> 8) & 255) / 255, (n & 255) / 255];
}

type Props = {
  /** 0..1 intensity multiplier. Default 1. */
  intensity?: number;
  className?: string;
};

export default function ShaderAtmosphere({ intensity = 1, className = "" }: Props) {
  const ref = useRef<HTMLCanvasElement>(null);
  const [enabled, setEnabled] = useState(false);

  // Only on fine-pointer desktops with motion allowed; phones and reduced-motion keep the CSS gradients.
  useEffect(() => {
    const mq = window.matchMedia("(pointer: fine) and (min-width: 1024px) and (prefers-reduced-motion: no-preference)");
    const apply = () => setEnabled(mq.matches);
    const id = setTimeout(apply, 0);
    mq.addEventListener("change", apply);
    return () => {
      clearTimeout(id);
      mq.removeEventListener("change", apply);
    };
  }, []);

  useEffect(() => {
    if (!enabled) return;
    const canvas = ref.current;
    if (!canvas) return;
    const gl = canvas.getContext("webgl", { alpha: true, antialias: false, premultipliedAlpha: true, powerPreference: "low-power" });
    if (!gl) return;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const coarse = window.matchMedia("(pointer: coarse)").matches;

    // --- program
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
    if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) return;
    gl.useProgram(prog);

    const buf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buf);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    const loc = gl.getAttribLocation(prog, "p");
    gl.enableVertexAttribArray(loc);
    gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
    // No GL blending: each frame is one full-screen draw into a cleared buffer, so the shader
    // writes the final pixel. (Blending would multiply the colour by alpha a second time.)

    const U = (n: string) => gl.getUniformLocation(prog, n);
    const uRes = U("uRes"), uTime = U("uTime"), uPointer = U("uPointer"), uProgress = U("uProgress");
    const uAccent = U("uAccent"), uWarm = U("uWarm"), uPaper = U("uPaper"), uDark = U("uDark"), uIntensity = U("uIntensity");
    const uTone = U("uTone"), uPulse = U("uPulse");

    // --- state
    let w = 0, h = 0;
    const scale = coarse ? 0.35 : 0.5;
    const pointer = { x: 0.5, y: 0.5, tx: 0.5, ty: 0.5 };
    let progress = 0, tProgress = 0, tone = 0, tTone = 0, pulse = 0, lastTone = -1;
    let raf = 0, last = 0, visible = true, running = true;
    const start = performance.now();

    const readTheme = () => {
      const cs = getComputedStyle(document.documentElement);
      const accent = cs.getPropertyValue("--accent") || "#2f6b4f";
      const warm = cs.getPropertyValue("--sticker") || "#f6d35b";
      const paper = cs.getPropertyValue("--paper") || "#f6f3ec";
      const dark = document.documentElement.dataset.theme === "dark" ? 1 : 0;
      gl.uniform3fv(uAccent, hexToRgb(accent));
      gl.uniform3fv(uWarm, hexToRgb(warm));
      gl.uniform3fv(uPaper, hexToRgb(paper));
      gl.uniform1f(uDark, dark);
    };

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5) * scale;
      w = Math.max(1, Math.floor(window.innerWidth * dpr));
      h = Math.max(1, Math.floor(window.innerHeight * dpr));
      canvas.width = w;
      canvas.height = h;
      gl.viewport(0, 0, w, h);
      gl.uniform2f(uRes, w, h);
    };

    const readProgress = () => {
      const cs = getComputedStyle(document.documentElement);
      const v = parseFloat(cs.getPropertyValue("--atmos-progress"));
      if (!Number.isNaN(v)) tProgress = Math.min(1, Math.max(0, v));
      else {
        const max = document.documentElement.scrollHeight - window.innerHeight;
        tProgress = max > 0 ? window.scrollY / max : 0;
      }
      const t = parseFloat(cs.getPropertyValue("--atmos-tone"));
      tTone = Number.isNaN(t) ? 0 : t;
      if (tTone === 2 && lastTone !== 2 && lastTone !== -1) pulse = 1; // entering the outcomes chapter
      lastTone = tTone;
    };

    const draw = (now: number) => {
      gl.uniform1f(uTime, (now - start) / 1000);
      pointer.x += (pointer.tx - pointer.x) * 0.06;
      pointer.y += (pointer.ty - pointer.y) * 0.06;
      progress += (tProgress - progress) * 0.05;
      tone += (tTone - tone) * 0.04;
      pulse *= 0.965;
      gl.uniform2f(uPointer, pointer.x, pointer.y);
      gl.uniform1f(uProgress, progress);
      gl.uniform1f(uTone, tone);
      gl.uniform1f(uPulse, pulse);
      gl.uniform1f(uIntensity, intensity);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
    };

    const loop = (now: number) => {
      if (!running) return;
      raf = requestAnimationFrame(loop);
      if (!visible || now - last < 33) return; // ~30fps cap
      last = now;
      readProgress();
      draw(now);
    };

    const onMove = (e: PointerEvent) => {
      pointer.tx = e.clientX / window.innerWidth;
      pointer.ty = 1 - e.clientY / window.innerHeight;
    };
    const onVis = () => {
      visible = document.visibilityState === "visible";
    };
    // Redraw in the same frame as the theme flip: the two themes use different CSS blend
    // modes, and last frame's pixels under the new mode would flash.
    const themeObs = new MutationObserver(() => {
      readTheme();
      draw(performance.now());
    });

    resize();
    readTheme();
    readProgress();
    window.addEventListener("resize", resize);
    document.addEventListener("visibilitychange", onVis);
    themeObs.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });

    if (reduce) {
      progress = tProgress;
      draw(performance.now());
    } else {
      if (!coarse) window.addEventListener("pointermove", onMove, { passive: true });
      raf = requestAnimationFrame(loop);
    }

    return () => {
      running = false;
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", onMove);
      document.removeEventListener("visibilitychange", onVis);
      themeObs.disconnect();
      gl.getExtension("WEBGL_lose_context")?.loseContext();
    };
  }, [intensity, enabled]);

  if (!enabled) return null;
  return <canvas ref={ref} className={`atmos ${className}`} aria-hidden="true" />;
}
