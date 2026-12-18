import { useEffect, useRef } from "react";

const IMAGES = [
  "higold.png",
  "al-saba.webp",
  "lemon-tree.webp",
  "bansi-diam.webp",
  "cemcor.webp",
  "shah-ghouse.jpg",
  "solidline.webp",
  "the-palace.png",
  "khaleel-dental.webp",
  "dlf-place.webp",
  "hotel-hyderabad-grand.webp",
  "maggi-menu.webp",
  "mit-smi.webp",
  "lavesto.webp",
  "firstcry.webp",
  "deccan-elite.webp",
  "agniv-decors.webp",
  "brisbane-markets.webp",
  "g-signs.png",
  "better-together.webp",
  "sky8-night.jpg",
  "aswan-furniture.webp",
  "firm-hospitals.webp",
  "harold.webp",
  "coca-cola.png",
  "zaspire.webp",
  "nisum-night.webp",
  "karnataka-aahar.webp",
  "oliva-building.webp",
  "gulzar.webp",
  "budweiser.webp",
  "sky8-day.webp",
  "teluguness.jpg",
  "aurum.webp",
  "awfis.jpg",
  "shalimar.webp",
  "car-boots.jpg",
  "greenarch.webp",
  "nisum-day.webp",
  "sarvi.jpg",
  "lasani-laundry.webp",
  "skyline.webp",
  "oliva-lightbox.webp",
  "facade-work.png",
  "karnataka-aahar-store.webp",
].map((file) => `/hero/${file}`);

const COUNT = IMAGES.length;
const RADIUS = 10;
const SPACING = 2;
const FOG_FAR = 78;
const CAM_Z = 5;
const SPEED_START = 300;
const SPEED_IDLE = 10;
const SLOWDOWN = 1.1;
const FOV = 45;

function easeOut(t) {
  return t >= 1 ? 1 : 1 - 2 ** (-6 * t);
}

export default function HeroField() {
  const root = useRef(null);

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const nodes = [...el.querySelectorAll(".plane")];
    const golden = Math.PI * (3 - Math.sqrt(5));
    nodes.forEach((node, i) => {
      const angle = i * golden;
      node._x = Math.cos(angle) * RADIUS;
      node._y = Math.sin(angle) * RADIUS;
      node._z = -FOG_FAR - i * SPACING;
      node._aspect = 0.74;
      node._size = 1.5 + Math.random() * 0.5;
      const img = node.querySelector("img");
      const setAspect = () => {
        if (img.naturalWidth) node._aspect = img.naturalWidth / img.naturalHeight;
      };
      if (img.complete) setAspect();
      else img.addEventListener("load", setAspect, { once: true });
    });

    const tan = Math.tan((FOV * Math.PI) / 360);
    let start = performance.now();
    let last = start;
    let frame;

    const place = () => {
      const w = el.clientWidth;
      const h = el.clientHeight || 1;
      const aspect = w / h;
      nodes.forEach((node) => {
        const depth = CAM_Z - node._z;
        if (depth < 0.8) {
          node.style.visibility = "hidden";
          return;
        }
        const ndcX = node._x / (depth * tan * aspect);
        const ndcY = node._y / (depth * tan);
        const size = node._size;
        const pixH = (size / (2 * depth * tan)) * h;
        const pixW = node._aspect >= 1 ? pixH * node._aspect : pixH;
        const pixH2 = node._aspect >= 1 ? pixH : pixH / node._aspect;
        const px = (ndcX + 1) * 0.5 * w - pixW / 2;
        const py = (1 - ndcY) * 0.5 * h - pixH2 / 2;
        if (px > w + 40 || py > h + 40 || px + pixW < -40 || py + pixH2 < -40 || pixW > w * 1.6) {
          node.style.visibility = "hidden";
          return;
        }
        const fade = Math.min(1, Math.max(0.12, 1 - (depth - 6) / 42));
        node.style.visibility = "visible";
        node.style.opacity = String(fade);
        node.style.width = `${pixW}px`;
        node.style.height = `${pixH2}px`;
        node.style.transform = `translate3d(${px}px, ${py}px, 0)`;
      });
    };

    const tick = (now) => {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      const t = (now - start) / 1000;
      const speed = SPEED_START + (SPEED_IDLE - SPEED_START) * easeOut(Math.min(1, t / SLOWDOWN));
      let back = Math.min(...nodes.map((node) => node._z));
      nodes.forEach((node) => {
        node._z += speed * dt;
        if (node._z > CAM_Z) {
          node._z = back - SPACING;
          back = node._z;
        }
      });
      place();
      frame = requestAnimationFrame(tick);
    };

    place();
    if (!reduce) frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, []);

  return (
    <div className="hero-field" ref={root} aria-hidden="true">
      {Array.from({ length: COUNT }, (_, i) => (
        <span className="plane" key={i}>
          <img src={IMAGES[i % IMAGES.length]} alt="" />
        </span>
      ))}
    </div>
  );
}
