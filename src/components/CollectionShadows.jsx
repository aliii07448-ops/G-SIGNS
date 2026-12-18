import { useEffect, useRef } from "react";

const VERT = `
attribute vec2 aPos;
uniform float uTime;
uniform vec2 uMouse;
varying vec2 vUv;

float hash(vec2 p) {
  return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
}

void main() {
  float time = uTime * 0.8;
  vec2 pos = aPos;
  float rand = hash(pos);
  float localWave1 = sin(pos.y * 2.5 + time * (1.0 + rand * 0.4)) * (0.007 + rand * 0.008);
  float localWave2 = cos(pos.x * 2.0 + time * (0.9 + rand * 0.6)) * (0.005 + rand * 0.006);
  pos.x += (localWave1 + localWave2 * 0.3) * 0.5;
  pos.y += sin(time * 0.6 + rand * 3.14) * 0.005;
  vec2 uv = aPos * 0.5 + 0.5;
  uv.x -= uMouse.x;
  uv.y -= uMouse.y;
  vUv = uv;
  gl_Position = vec4(pos, 0.0, 1.0);
}
`;

const FRAG = `
precision highp float;
uniform float uTime;
uniform sampler2D uTexture;
uniform sampler2D uTextureNoise;
uniform float uAlpha;
uniform float uFade;
uniform float uAspectRatio;
uniform float uLayer;
uniform bool uFlipX;
uniform bool uCover;
uniform bool uBottom;
uniform vec2 uOffSet;
uniform float uRotation;
uniform vec2 uMouse;
varying vec2 vUv;

vec2 ruv(vec2 uv, float a) {
  float s = sin(a);
  float c = cos(a);
  return (mat2(c, -s, s, c) * (uv - 0.5)) + 0.5;
}

void main() {
  vec2 uv = vUv;
  float uScreenAspect = uAspectRatio;
  float uTexAspect = 1.0;

  if (uScreenAspect > uTexAspect) {
    if (uCover) {
      float scaleX = 0.5 / uScreenAspect;
      uv.x = (uv.x - 0.5) * scaleX + 0.5;
    } else {
      float scale = uScreenAspect / uTexAspect;
      uv.x = (uv.x - 0.5) * 0.5 + 0.5;
      uv.y = 1.0 - (1.0 - uv.y) * scale;
    }
  } else {
    if (uCover) {
      float scaleX = 0.5 / uScreenAspect;
      uv.x = (uv.x - 0.5) * scaleX + 0.5;
    } else {
      uv.y = (uv.y - 0.5) * 1.5 + 0.5;
      uv.y -= 0.5 / 2.0;
    }
  }

  uv += uOffSet;
  uv = ruv(uv, uRotation);
  if (uFlipX) uv = vec2(1.0 - uv.x, uv.y);

  float tex = texture2D(uTexture, uv).r;
  if (uLayer == 1.0) tex = texture2D(uTexture, uv).g;

  if (uv.x < 0.0 || uv.x > 1.0 || uv.y < 0.0 || uv.y > 1.0) discard;

  gl_FragColor = vec4(vec3(0.0), tex * 0.85);

  float r = 0.091;
  float ang = 0.25;
  vec2 circularOffset = vec2(cos(ang), sin(ang)) * r;
  vec3 noise = texture2D(uTextureNoise, vUv * 0.2).rgb;
  vec3 noise2 = texture2D(uTextureNoise, vUv * 0.6 + circularOffset).rgb;
  gl_FragColor.a *= (noise2.x + 0.1);
  gl_FragColor.a *= uFade;
  gl_FragColor.a *= uAlpha;

  if (uLayer == 1.0 || uLayer == 0.0) {
    float edge = 0.155;
    float radius = 0.35;
    float angle = radians(90.0);
    mat2 rot = mat2(cos(angle), -sin(angle), sin(angle), cos(angle));
    float mask = 1.0 - smoothstep(radius - edge, radius + edge, length(rot * (uv - vec2(0.5)) * vec2(1.0)));
    gl_FragColor.a *= mask;
  }
}
`;

function compile(gl, type, source) {
  const shader = gl.createShader(type);
  gl.shaderSource(shader, source);
  gl.compileShader(shader);
  if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
    gl.deleteShader(shader);
    return null;
  }
  return shader;
}

export default function CollectionShadows() {
  const ref = useRef(null);

  useEffect(() => {
    const canvas = ref.current;
    const section = canvas?.parentElement;
    if (!canvas || !section) return;
    const gl = canvas.getContext("webgl", { alpha: true, antialias: false, premultipliedAlpha: false });
    if (!gl) return;

    const vs = compile(gl, gl.VERTEX_SHADER, VERT);
    const fs = compile(gl, gl.FRAGMENT_SHADER, FRAG);
    if (!vs || !fs) return;
    const program = gl.createProgram();
    gl.attachShader(program, vs);
    gl.attachShader(program, fs);
    gl.linkProgram(program);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return;
    gl.useProgram(program);

    const buffer = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, -1, 1, 1, -1, 1, 1]), gl.STATIC_DRAW);
    const loc = gl.getAttribLocation(program, "aPos");
    gl.enableVertexAttribArray(loc);
    gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);

    const u = {
      time: gl.getUniformLocation(program, "uTime"),
      mouse: gl.getUniformLocation(program, "uMouse"),
      tex: gl.getUniformLocation(program, "uTexture"),
      noise: gl.getUniformLocation(program, "uTextureNoise"),
      alpha: gl.getUniformLocation(program, "uAlpha"),
      fade: gl.getUniformLocation(program, "uFade"),
      aspect: gl.getUniformLocation(program, "uAspectRatio"),
      layer: gl.getUniformLocation(program, "uLayer"),
      flip: gl.getUniformLocation(program, "uFlipX"),
      cover: gl.getUniformLocation(program, "uCover"),
      bottom: gl.getUniformLocation(program, "uBottom"),
      offset: gl.getUniformLocation(program, "uOffSet"),
      rotation: gl.getUniformLocation(program, "uRotation"),
    };

    gl.uniform1f(u.alpha, 0.9);
    gl.uniform1f(u.layer, 1);
    gl.uniform1i(u.flip, 0);
    gl.uniform1i(u.cover, 1);
    gl.uniform1i(u.bottom, 0);
    gl.uniform2f(u.offset, -0.15, -0.15);
    gl.uniform1f(u.rotation, Math.PI * 1.9);
    gl.uniform1i(u.tex, 0);
    gl.uniform1i(u.noise, 1);

    const load = (url, unit) =>
      new Promise((resolve) => {
        const image = new Image();
        image.onload = () => {
          const texture = gl.createTexture();
          gl.activeTexture(gl.TEXTURE0 + unit);
          gl.bindTexture(gl.TEXTURE_2D, texture);
          gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, true);
          gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, image);
          gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
          gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
          gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
          gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
          resolve();
        };
        image.onerror = () => resolve();
        image.src = url;
      });

    let alive = true;
    let frame = 0;
    let fade = 0;
    let time = 0;
    const started = performance.now();
    let last = started;
    const mouse = { x: 0, y: 0 };
    const prev = { x: 0, y: 0 };
    const vel = { x: 0, y: 0 };
    const shift = { x: 0, y: 0 };
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const w = canvas.clientWidth;
      const h = canvas.clientHeight;
      if (!w || !h) return;
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      gl.viewport(0, 0, canvas.width, canvas.height);
      gl.uniform1f(u.aspect, h / w);
    };

    const draw = (now) => {
      if (!alive) return;
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      if (!reduced) {
        time += dt * 3;
        const dx = mouse.x - prev.x;
        const dy = mouse.y - prev.y;
        prev.x = mouse.x;
        prev.y = mouse.y;
        const len = Math.hypot(dx, dy);
        const nx = len > 0.002 ? dx / len : 0;
        const ny = len > 0.002 ? dy / len : 0;
        vel.x += nx * 0.008 - vel.x * 8 * dt;
        vel.y += ny * 0.008 - vel.y * 8 * dt;
        shift.x += vel.x * dt;
        shift.y += vel.y * dt;
        const damp = Math.exp(-6 * dt);
        shift.x *= damp;
        shift.y *= damp;
        fade = Math.min(1, 1 - Math.exp(-((now - started) / 1000) * 0.7));
        const rect = section.getBoundingClientRect();
        const total = rect.height + window.innerHeight;
        const passed = window.innerHeight - rect.top;
        const p = Math.min(1, Math.max(0, passed / total));
        canvas.style.transform = `translate3d(0, ${-0.2 * p * rect.height}px, 0)`;
      } else {
        fade = 1;
      }
      gl.uniform1f(u.time, time);
      gl.uniform1f(u.fade, fade);
      gl.uniform2f(u.mouse, shift.x, shift.y);
      gl.clearColor(0, 0, 0, 0);
      gl.clear(gl.COLOR_BUFFER_BIT);
      gl.disable(gl.BLEND);
      gl.drawArrays(gl.TRIANGLES, 0, 6);
      if (!reduced) frame = requestAnimationFrame(draw);
    };

    const onMove = (event) => {
      mouse.x = (event.clientX / window.innerWidth) * 2 - 1;
      mouse.y = -((event.clientY / window.innerHeight) * 2 - 1);
    };

    const io = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) window.addEventListener("mousemove", onMove);
      else window.removeEventListener("mousemove", onMove);
    });
    io.observe(section);

    const ro = new ResizeObserver(resize);
    ro.observe(canvas);
    resize();

    Promise.all([
      load("/shadows/packed_texture_3.png", 0),
      load("/shadows/noiseTexture.png", 1),
    ]).then(() => {
      if (!alive) return;
      frame = requestAnimationFrame(draw);
    });

    return () => {
      alive = false;
      cancelAnimationFrame(frame);
      window.removeEventListener("mousemove", onMove);
      io.disconnect();
      ro.disconnect();
    };
  }, []);

  return <canvas ref={ref} className="type-shadows" aria-hidden="true" />;
}
