import { useEffect } from "react";

export default function SmoothScroll() {
  useEffect(() => {
    const root = document.documentElement;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const previous = root.style.scrollBehavior;
    root.style.scrollBehavior = "auto";

    let target = window.scrollY;
    let current = window.scrollY;
    let frame = 0;
    let last = 0;
    let wroteAt = 0;

    const maxScroll = () => Math.max(0, root.scrollHeight - window.innerHeight);

    const tick = (now) => {
      const dt = last ? Math.min(48, now - last) : 16.67;
      last = now;
      const glide = 1 - Math.pow(0.9, dt / 16.67);
      current += (target - current) * glide;
      if (Math.abs(target - current) < 0.4) current = target;
      wroteAt = performance.now();
      window.scrollTo(0, current);
      frame = current === target ? 0 : requestAnimationFrame(tick);
      if (!frame) last = 0;
    };

    const start = () => {
      if (!frame) frame = requestAnimationFrame(tick);
    };

    const onWheel = (event) => {
      if (event.ctrlKey || event.defaultPrevented) return;
      let node = event.target;
      while (node && node !== document.body) {
        if (node instanceof Element) {
          const style = getComputedStyle(node);
          if (/(auto|scroll)/.test(style.overflowY) && node.scrollHeight > node.clientHeight + 1) {
            const dy = event.deltaY;
            const top = node.scrollTop;
            const room = node.scrollHeight - node.clientHeight - top;
            if ((dy > 0 && room > 1) || (dy < 0 && top > 1)) return;
          }
        }
        node = node.parentElement;
      }
      event.preventDefault();
      let delta = event.deltaY;
      if (event.deltaMode === 1) delta *= 16;
      if (event.deltaMode === 2) delta *= window.innerHeight;
      target = Math.min(maxScroll(), Math.max(0, target + delta));
      start();
    };

    const onScroll = () => {
      if (performance.now() - wroteAt < 80) return;
      target = window.scrollY;
      current = window.scrollY;
    };

    window.addEventListener("wheel", onWheel, { passive: false });
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("wheel", onWheel);
      window.removeEventListener("scroll", onScroll);
      if (frame) cancelAnimationFrame(frame);
      root.style.scrollBehavior = previous;
    };
  }, []);

  return null;
}
