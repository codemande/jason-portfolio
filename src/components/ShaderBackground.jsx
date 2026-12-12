import { useEffect, useRef } from "react";
import { enterLite, startsLite, startsReduced } from "../perf";
import "./ShaderBackground.css";

// GLSL aurora: domain-warped fractal noise, tinted cyan / violet / magenta,
// bent by the pointer and slowly drifting with scroll.
const VERT = `
attribute vec2 p;
void main(){ gl_Position = vec4(p, 0.0, 1.0); }
`;

const FRAG = `
precision highp float;
uniform vec2 uRes;
uniform float uTime;
uniform vec2 uMouse;
uniform float uScroll;
uniform float uLight;

float hash(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123); }

float noise(vec2 p){
  vec2 i = floor(p), f = fract(p);
  vec2 u = f * f * (3.0 - 2.0 * f);
  return mix(mix(hash(i), hash(i + vec2(1.0, 0.0)), u.x),
             mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), u.x), u.y);
}

float fbm(vec2 p){
  float v = 0.0, a = 0.5;
  for(int i = 0; i < 5; i++){
    v += a * noise(p);
    p = p * 2.02 + vec2(7.3, 3.1);
    a *= 0.5;
  }
  return v;
}

void main(){
  vec2 uv = gl_FragCoord.xy / uRes.xy;
  vec2 p = (gl_FragCoord.xy - 0.5 * uRes.xy) / min(uRes.x, uRes.y);
  float t = uTime * 0.06;

  vec2 m = (uMouse - 0.5) * vec2(uRes.x / uRes.y, 1.0);
  float md = length(p - m);
  p += (p - m) * exp(-md * 3.2) * 0.22;

  vec2 q = vec2(fbm(p * 1.4 + t), fbm(p * 1.4 - t + 3.7));
  vec2 r = vec2(fbm(p * 1.8 + q * 2.2 + vec2(1.7, 9.2) + t * 1.3),
                fbm(p * 1.8 + q * 2.2 + vec2(8.3, 2.8) - t));
  float f = fbm(p * 1.2 + r * 2.0 + uScroll * 0.15);

  vec3 cyan = vec3(0.0, 0.75, 1.0);
  vec3 violet = vec3(0.55, 0.25, 1.0);
  vec3 magenta = vec3(0.98, 0.72, 0.25);

  vec3 col = mix(cyan, violet, smoothstep(0.2, 0.7, f));
  col = mix(col, magenta, smoothstep(0.55, 1.0, r.x * f * 1.7));

  float intensity = smoothstep(0.2, 0.9, f) * 0.8;
  intensity *= 0.55 + 0.45 * smoothstep(0.0, 1.0, 1.0 - uv.y);
  intensity += exp(-md * 4.0) * 0.12;

  vec3 base = vec3(0.020, 0.024, 0.050);
  vec3 outc = base + col * intensity * 0.95;

  float vig = smoothstep(1.25, 0.2, length(uv - 0.5) * 1.4);
  outc *= mix(0.55, 1.0, vig);

  // Light theme: pale pearl base with soft blue, indigo and champagne washes.
  vec3 lbase = vec3(0.965, 0.977, 0.995);
  vec3 lcol = mix(vec3(0.36, 0.62, 1.0), vec3(0.27, 0.72, 0.92), smoothstep(0.2, 0.7, f));
  lcol = mix(lcol, vec3(0.62, 0.70, 1.0), smoothstep(0.55, 1.0, r.x * f * 1.7));
  float li = smoothstep(0.2, 0.9, f) * 0.5;
  li *= 0.55 + 0.45 * smoothstep(0.0, 1.0, 1.0 - uv.y);
  li += exp(-md * 4.0) * 0.10;
  vec3 louts = mix(lbase, lcol, li * 0.42);
  louts = mix(louts, lbase, (1.0 - vig) * 0.45);

  gl_FragColor = vec4(mix(outc, louts, uLight), 1.0);
}
`;

function compile(gl, type, src) {
  const s = gl.createShader(type);
  gl.shaderSource(s, src);
  gl.compileShader(s);
  if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) {
    console.warn(gl.getShaderInfoLog(s));
    return null;
  }
  return s;
}

export default function ShaderBackground() {
  const canvasRef = useRef(null);
  const wrapRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const wrap = wrapRef.current;
    // Weak devices and data-saver mode get the static gradient from the start.
    if (startsLite()) {
      wrap.classList.add("is-static");
      enterLite();
      return;
    }
    const gl = canvas.getContext("webgl", {
      antialias: false,
      alpha: false,
      powerPreference: "low-power",
    });
    if (!gl) {
      canvas.classList.add("shader-fallback");
      return;
    }

    const vs = compile(gl, gl.VERTEX_SHADER, VERT);
    const fs = compile(gl, gl.FRAGMENT_SHADER, FRAG);
    if (!vs || !fs) {
      canvas.classList.add("shader-fallback");
      return;
    }
    const prog = gl.createProgram();
    gl.attachShader(prog, vs);
    gl.attachShader(prog, fs);
    gl.linkProgram(prog);
    gl.useProgram(prog);

    const buf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buf);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    const loc = gl.getAttribLocation(prog, "p");
    gl.enableVertexAttribArray(loc);
    gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);

    const uRes = gl.getUniformLocation(prog, "uRes");
    const uTime = gl.getUniformLocation(prog, "uTime");
    const uMouse = gl.getUniformLocation(prog, "uMouse");
    const uScroll = gl.getUniformLocation(prog, "uScroll");
    const uLight = gl.getUniformLocation(prog, "uLight");
    const targetLight = () =>
      document.documentElement.getAttribute("data-theme") === "light" ? 1 : 0;
    let light = targetLight();

    // Render at reduced resolution: the effect is soft, so it costs almost nothing.
    let SCALE = startsReduced() ? 0.35 : 0.5;
    let lastW = 0;
    let lastH = 0;
    const resize = () => {
      const iw = window.innerWidth;
      const ih = window.innerHeight;
      // Ignore height-only changes (mobile address bar show/hide) to avoid flicker.
      if (lastW && iw === lastW && Math.abs(ih - lastH) < 220) return;
      lastW = iw;
      lastH = ih;
      const w = Math.max(2, Math.floor(iw * SCALE));
      const h = Math.max(2, Math.floor(ih * SCALE));
      canvas.width = w;
      canvas.height = h;
      gl.viewport(0, 0, w, h);
      gl.uniform2f(uRes, w, h);
    };
    resize();
    window.addEventListener("resize", resize);

    const mouse = { x: 0.5, y: 0.5, tx: 0.5, ty: 0.5 };
    const onMove = (e) => {
      mouse.tx = e.clientX / window.innerWidth;
      mouse.ty = 1 - e.clientY / window.innerHeight;
    };
    window.addEventListener("pointermove", onMove);

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let raf;
    let visible = true;
    const t0 = performance.now();

    // Frame-rate watchdog. If the median frame takes longer than about 30 ms (under 33 fps),
    // render at a smaller size first, and if that is still too slow, stop and use the gradient.
    let prev = 0;
    let samples = [];
    let warm = 0;
    let level = 0;
    const settle = () => {
      samples = [];
      warm = 0;
      prev = 0;
    };
    const giveUp = () => {
      cancelAnimationFrame(raf);
      visible = false;
      canvas.style.display = "none";
      wrap.classList.add("is-static");
      enterLite();
    };
    const watch = (now) => {
      if (prev) {
        if (warm < 15) warm++;
        else samples.push(now - prev);
      }
      prev = now;
      if (samples.length < 50 || reduced) return;
      const sorted = [...samples].sort((a, b) => a - b);
      const median = sorted[sorted.length >> 1];
      settle();
      if (median <= 30) return;
      if (level === 0 && SCALE > 0.3) {
        level = 1;
        SCALE = 0.3;
        lastW = 0;
        resize();
      } else {
        giveUp();
      }
    };

    const draw = (now) => {
      watch(now);
      if (!visible) return;
      mouse.x += (mouse.tx - mouse.x) * 0.05;
      mouse.y += (mouse.ty - mouse.y) * 0.05;
      gl.uniform1f(uTime, (now - t0) / 1000 + 20);
      gl.uniform2f(uMouse, mouse.x, mouse.y);
      light += (targetLight() - light) * 0.1;
      gl.uniform1f(uLight, light);
      gl.uniform1f(uScroll, window.scrollY / Math.max(1, window.innerHeight));
      gl.drawArrays(gl.TRIANGLES, 0, 3);
      if (!reduced && visible) raf = requestAnimationFrame(draw);
    };
    raf = requestAnimationFrame(draw);

    const mo = new MutationObserver(() => {
      if (reduced) {
        light = targetLight();
        draw(performance.now());
      }
    });
    mo.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });

    const onVis = () => {
      if (wrap.classList.contains("is-static")) return;
      visible = !document.hidden;
      settle();
      if (visible && !reduced) raf = requestAnimationFrame(draw);
    };
    document.addEventListener("visibilitychange", onVis);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", onMove);
      document.removeEventListener("visibilitychange", onVis);
      mo.disconnect();
    };
  }, []);

  return (
    <div className="shader-wrap" ref={wrapRef} aria-hidden="true">
      <canvas ref={canvasRef} className="shader-canvas" />
      <div className="shader-grid" />
    </div>
  );
}
