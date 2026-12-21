/**
 * Living neural field, raw OGL.
 *
 * All motion happens on the GPU: node drift, mouse attraction and the signal pulses
 * travelling along edges are computed in the vertex/fragment shaders from a time uniform.
 * The CPU only updates three uniforms per frame.
 */
import { Geometry, Mesh, Program, Renderer, Transform } from "ogl";

export type FieldOptions = {
  nodes: number;
  dpr: number;
  paper: boolean;
  /** Horizontal centre of the cloud in model units (pushes it away from the text). */
  offsetX?: number;
  spread?: number;
};

const NODE_COMMON = /* glsl */ `
  uniform float uTime;
  uniform vec2 uMouse;      // in clip space, -1..1
  uniform float uMouseOn;   // 0..1
  uniform float uAspect;

  vec3 drift(vec3 p, float seed) {
    float t = uTime * 0.12;
    return p + vec3(
      sin(t + seed * 6.28) * 0.035,
      cos(t * 0.9 + seed * 4.1) * 0.035,
      sin(t * 0.7 + seed * 2.3) * 0.06
    );
  }

  // Slow rotation + perspective so the field has depth.
  vec4 project(vec3 p, out float depth, out float near) {
    float a = uTime * 0.02;
    float c = cos(a), s = sin(a);
    p.xz = mat2(c, -s, s, c) * p.xz;
    float z = p.z + 2.2;
    depth = clamp((2.9 - z) / 1.4, 0.0, 1.0);
    vec2 xy = p.xy / z * 2.2;
    xy.x /= uAspect;
    // attraction toward the mouse
    vec2 d = uMouse - xy;
    float dist = length(vec2(d.x * uAspect, d.y));
    near = smoothstep(0.55, 0.0, dist) * uMouseOn;
    xy += d * near * 0.18;
    return vec4(xy, 0.0, 1.0);
  }
`;

const nodeVert = /* glsl */ `
  attribute vec3 position;
  attribute float seed;
  ${NODE_COMMON}
  uniform float uDpr;
  varying float vDepth;
  varying float vNear;
  varying float vSeed;
  void main() {
    float depth, near;
    gl_Position = project(drift(position, seed), depth, near);
    vDepth = depth;
    vNear = near;
    vSeed = seed;
    float beat = 0.5 + 0.5 * sin(uTime * 1.3 + seed * 40.0);
    gl_PointSize = (3.0 + depth * 7.0 + near * 9.0 + beat * 1.5) * uDpr;
  }
`;

const nodeFrag = /* glsl */ `
  precision highp float;
  uniform vec3 uA;
  uniform vec3 uB;
  uniform vec3 uSignal;
  uniform float uPaper;
  varying float vDepth;
  varying float vNear;
  varying float vSeed;
  void main() {
    vec2 c = gl_PointCoord - 0.5;
    float r = length(c);
    float core = smoothstep(0.18, 0.0, r);
    float halo = smoothstep(0.5, 0.0, r);
    float a = (core * 0.9 + halo * halo * 0.35) * (0.35 + vDepth * 0.75 + vNear);
    vec3 col = mix(uA, uB, vSeed);
    col = mix(col, uSignal, step(0.94, vSeed) * 0.85);
    col = mix(col, vec3(1.0), vNear * 0.5 * (1.0 - uPaper));
    if (a < 0.01) discard;
    gl_FragColor = vec4(col * (uPaper > 0.5 ? 1.0 : a), a);
  }
`;

const edgeVert = /* glsl */ `
  attribute vec3 position;
  attribute float seed;
  attribute float side;     // 0 at this end, 1 at the other end
  attribute float edgeSeed;
  ${NODE_COMMON}
  varying float vT;
  varying float vNear;
  varying float vDepth;
  varying float vEdge;
  void main() {
    float d0, n0;
    vec4 p = project(drift(position, seed), d0, n0);
    vT = side;
    vNear = n0;
    vDepth = d0;
    vEdge = edgeSeed;
    gl_Position = p;
  }
`;

const edgeFrag = /* glsl */ `
  precision highp float;
  uniform float uTime;
  uniform vec3 uA;
  uniform vec3 uB;
  uniform vec3 uSignal;
  uniform float uPaper;
  varying float vT;
  varying float vNear;
  varying float vDepth;
  varying float vEdge;
  void main() {
    // a signal pulse travels along a subset of edges ("thinking")
    float speed = 0.18 + vEdge * 0.25;
    float phase = fract(uTime * speed + vEdge * 13.0);
    float active = step(0.55, fract(vEdge * 7.31));
    float pulse = smoothstep(0.12, 0.0, abs(vT - phase)) * active;
    float base = 0.1 + vDepth * 0.16;
    float a = base + vNear * 0.6 + pulse * 0.8;
    vec3 col = mix(uA, uB, vT);
    col = mix(col, uSignal, pulse * step(0.8, fract(vEdge * 3.7)));
    gl_FragColor = vec4(col * (uPaper > 0.5 ? 1.0 : a), a);
  }
`;

function hex(h: string): [number, number, number] {
  const n = parseInt(h.slice(1), 16);
  return [((n >> 16) & 255) / 255, ((n >> 8) & 255) / 255, (n & 255) / 255];
}

/** Deterministic PRNG so the network has the same shape on every load. */
function rng(seed: number) {
  return () => {
    seed = (seed * 1664525 + 1013904223) % 4294967296;
    return seed / 4294967296;
  };
}

export function createField(canvas: HTMLCanvasElement, opts: FieldOptions) {
  const renderer = new Renderer({
    canvas,
    dpr: opts.dpr,
    alpha: true,
    antialias: false,
    premultipliedAlpha: true,
    powerPreference: "low-power",
  });
  const gl = renderer.gl;
  gl.clearColor(0, 0, 0, 0);

  const rand = rng(7);
  const N = opts.nodes;
  const pos = new Float32Array(N * 3);
  const seeds = new Float32Array(N);
  for (let i = 0; i < N; i++) {
    // ellipsoid cloud, wider than tall, biased to the right so text stays readable
    const u = rand() * Math.PI * 2;
    const v = Math.acos(2 * rand() - 1);
    const r = Math.cbrt(rand());
    const sp = opts.spread ?? 1;
    pos[i * 3] = Math.cos(u) * Math.sin(v) * r * 1.15 * sp + (opts.offsetX ?? 0.5);
    pos[i * 3 + 1] = Math.sin(u) * Math.sin(v) * r * 0.85 * sp;
    pos[i * 3 + 2] = Math.cos(v) * r * 0.6;
    seeds[i] = rand();
  }

  // k-nearest edges (built once)
  const K = 4;
  const pairs: [number, number][] = [];
  const seen = new Set<string>();
  for (let i = 0; i < N; i++) {
    const d: [number, number][] = [];
    for (let j = 0; j < N; j++) {
      if (i === j) continue;
      const dx = pos[i * 3] - pos[j * 3];
      const dy = pos[i * 3 + 1] - pos[j * 3 + 1];
      const dz = pos[i * 3 + 2] - pos[j * 3 + 2];
      d.push([dx * dx + dy * dy + dz * dz, j]);
    }
    d.sort((a, b) => a[0] - b[0]);
    for (let k = 0; k < K; k++) {
      const j = d[k][1];
      const key = i < j ? `${i}-${j}` : `${j}-${i}`;
      if (!seen.has(key) && d[k][0] < 0.12) {
        seen.add(key);
        pairs.push([i, j]);
      }
    }
  }

  const E = pairs.length;
  const ePos = new Float32Array(E * 6);
  const eSeed = new Float32Array(E * 2);
  const eSide = new Float32Array(E * 2);
  const eEdge = new Float32Array(E * 2);
  pairs.forEach(([a, b], k) => {
    const s = rand();
    for (let end = 0; end < 2; end++) {
      const me = end === 0 ? a : b;
      for (let c = 0; c < 3; c++) {
        ePos[(k * 2 + end) * 3 + c] = pos[me * 3 + c];
      }
      eSeed[k * 2 + end] = seeds[me];
      eSide[k * 2 + end] = end;
      eEdge[k * 2 + end] = s;
    }
  });

  const palette = (paper: boolean) =>
    paper
      ? { a: hex("#0b6f8f"), b: hex("#5b3fd1"), s: hex("#2f6b00") }
      : { a: hex("#4cc9f0"), b: hex("#8b5cf6"), s: hex("#a3ff12") };
  let pal = palette(opts.paper);

  const uniforms = {
    uTime: { value: 0 },
    uMouse: { value: [10, 10] as number[] },
    uMouseOn: { value: 0 },
    uAspect: { value: 1 },
    uDpr: { value: opts.dpr },
    uA: { value: pal.a },
    uB: { value: pal.b },
    uSignal: { value: pal.s },
    uPaper: { value: opts.paper ? 1 : 0 },
  };

  const scene = new Transform();

  const edgeGeo = new Geometry(gl, {
    position: { size: 3, data: ePos },
    seed: { size: 1, data: eSeed },
    side: { size: 1, data: eSide },
    edgeSeed: { size: 1, data: eEdge },
  });
  const edgeProg = new Program(gl, {
    vertex: edgeVert,
    fragment: edgeFrag,
    uniforms,
    transparent: true,
    depthTest: false,
    depthWrite: false,
  });
  const edges = new Mesh(gl, { mode: gl.LINES, geometry: edgeGeo, program: edgeProg });
  edges.setParent(scene);

  const nodeGeo = new Geometry(gl, {
    position: { size: 3, data: pos },
    seed: { size: 1, data: seeds },
  });
  const nodeProg = new Program(gl, {
    vertex: nodeVert,
    fragment: nodeFrag,
    uniforms,
    transparent: true,
    depthTest: false,
    depthWrite: false,
  });
  const nodes = new Mesh(gl, { mode: gl.POINTS, geometry: nodeGeo, program: nodeProg });
  nodes.setParent(scene);

  const setBlending = (paper: boolean) => {
    for (const p of [edgeProg, nodeProg]) {
      if (paper) p.setBlendFunc(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA);
      else p.setBlendFunc(gl.ONE, gl.ONE); // additive glow on dark
    }
  };
  setBlending(opts.paper);

  let mouseTarget = { x: 10, y: 10, on: 0 };
  const resize = () => {
    // measure the container: OGL writes inline px sizes onto the canvas itself
    const box = canvas.parentElement ?? canvas;
    const w = box.clientWidth;
    const h = box.clientHeight;
    renderer.setSize(w, h);
    uniforms.uAspect.value = w / Math.max(h, 1);
  };
  resize();

  let raf = 0;
  let running = false;
  let last = performance.now();
  let t = 0;

  const frame = (now: number) => {
    const dt = Math.min((now - last) / 1000, 0.05);
    last = now;
    t += dt;
    uniforms.uTime.value = t;
    const m = uniforms.uMouse.value;
    m[0] += (mouseTarget.x - m[0]) * 0.08;
    m[1] += (mouseTarget.y - m[1]) * 0.08;
    uniforms.uMouseOn.value += (mouseTarget.on - uniforms.uMouseOn.value) * 0.06;
    gl.clear(gl.COLOR_BUFFER_BIT);
    renderer.render({ scene, clear: false, sort: false, frustumCull: false });
    if (running) raf = requestAnimationFrame(frame);
  };

  return {
    start() {
      if (running) return;
      running = true;
      last = performance.now();
      raf = requestAnimationFrame(frame);
    },
    stop() {
      running = false;
      cancelAnimationFrame(raf);
    },
    /** Render one still frame (reduced motion / paused). */
    still(time = 6) {
      uniforms.uTime.value = time;
      gl.clear(gl.COLOR_BUFFER_BIT);
      renderer.render({ scene, clear: false, sort: false, frustumCull: false });
    },
    pointer(x: number, y: number, on: boolean) {
      mouseTarget = { x, y, on: on ? 1 : 0 };
    },
    setPaper(paper: boolean) {
      pal = palette(paper);
      uniforms.uA.value = pal.a;
      uniforms.uB.value = pal.b;
      uniforms.uSignal.value = pal.s;
      uniforms.uPaper.value = paper ? 1 : 0;
      setBlending(paper);
    },
    resize,
    destroy() {
      this.stop();
      gl.getExtension("WEBGL_lose_context")?.loseContext();
    },
  };
}

export type Field = ReturnType<typeof createField>;
