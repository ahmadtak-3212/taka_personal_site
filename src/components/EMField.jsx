import { useEffect, useRef } from "react";

// Electric field lines of an oscillating point charge, traced in 3D and drawn
// in perspective from a slowly drifting camera.
// A point that left the charge a time tau ago sits at
//   r(t - tau) + tau * (c * n + v(t - tau)),
// so each line points at where the charge would be had it kept its old velocity.
// Where the velocity changed, the line kinks, and the kinks travel outward at c:
// that travelling kink is the radiated wave. It is strongest at right angles to
// the motion and vanishes along it, which the 3D view shows as the camera turns.
export default function EMField({ isMobile }) {
  const ref = useRef(null);

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas.getContext("2d");
    const C = 130;            // wave speed, px per second
    const PERIOD = 3.2;       // seconds per oscillation
    const W = (2 * Math.PI) / PERIOD;
    const AMP = 24;           // px; peak speed is about 0.36 c
    const LINES = isMobile ? 60 : 90;
    const STEP = 0.05;        // seconds between traced points
    const CHUNK = 10;         // points per stroke, so brightness can vary along a line
    const FOCAL = 950;        // camera distance, px
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let w = 0, h = 0, raf = 0;

    // evenly spread directions on a sphere (Fibonacci lattice)
    const dirs = [];
    for (let k = 0; k < LINES; k++) {
      const y = 1 - (2 * (k + 0.5)) / LINES;
      const r = Math.sqrt(1 - y * y), a = k * Math.PI * (3 - Math.sqrt(5));
      dirs.push([r * Math.cos(a), y, r * Math.sin(a)]);
    }

    const resize = () => {
      const r = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = r.width; h = r.height;
      canvas.width = Math.round(w * dpr); canvas.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const draw = (ms) => {
      const t = ms / 1000;
      // the camera drifts: slow, unrelated sways in heading, height and distance
      const yaw = 0.035 * t + 0.55 * Math.sin(0.13 * t) + 0.3 * Math.sin(0.071 * t + 1.3);
      const tilt = 0.38 + 0.24 * Math.sin(0.09 * t + 2.1) + 0.1 * Math.sin(0.043 * t);
      const focal = FOCAL * (1 + 0.14 * Math.sin(0.057 * t + 0.6));
      const cx = (isMobile ? w * 0.5 : w * 0.24) + 22 * Math.sin(0.067 * t);
      const cy = (isMobile ? h * 0.17 : h * 0.5) + 14 * Math.sin(0.051 * t + 1.1);
      const reach = Math.hypot(Math.max(cx, w - cx), Math.max(cy, h - cy)) * 1.15;
      const n = Math.ceil(reach / C / STEP) + 2;
      const ca = Math.cos(yaw), sa = Math.sin(yaw);
      const ct = Math.cos(tilt), st = Math.sin(tilt);
      ctx.clearRect(0, 0, w, h);
      ctx.globalCompositeOperation = "lighter";
      ctx.lineJoin = "round"; ctx.lineCap = "round";

      const py = new Float32Array(n), vy = new Float32Array(n);
      for (let i = 0; i < n; i++) {
        const te = t - i * STEP;
        py[i] = AMP * Math.sin(W * te);
        vy[i] = AMP * W * Math.cos(W * te);
      }

      // world point -> screen: orbit about the vertical axis, tilt, then perspective
      const sx = new Float32Array(n), sy = new Float32Array(n), sz = new Float32Array(n);
      for (let k = 0; k < LINES; k++) {
        const [dx, dy, dz] = dirs[k];
        for (let i = 0; i < n; i++) {
          const tau = i * STEP;
          const x = tau * C * dx, y = py[i] + tau * (C * dy + vy[i]), z = tau * C * dz;
          const x1 = x * ca + z * sa, z1 = -x * sa + z * ca;
          const y2 = y * ct - z1 * st, z2 = y * st + z1 * ct;
          const s = focal / (focal + z2);
          sx[i] = cx + x1 * s; sy[i] = cy - y2 * s; sz[i] = z2;
        }
        for (let i = 0; i < n - 1; i += CHUNK) {
          const j = Math.min(i + CHUNK, n - 1), m = (i + j) >> 1;
          const z = sz[m];
          if (z < -focal * 0.72) break;                    // about to pass the camera
          const near = Math.max(0, Math.min(1, 0.5 - z / (reach * 1.6)));   // 1 near, 0 far
          const fade = Math.max(0, 1 - (m * STEP * C) / reach);
          const alpha = (0.10 + 0.55 * near) * (0.18 + 0.82 * fade * fade);
          ctx.strokeStyle = `rgba(${Math.round(30 + 90 * near)},${Math.round(150 + 60 * near)},${Math.round(225 + 30 * near)},${alpha.toFixed(3)})`;
          ctx.lineWidth = 0.6 + 1.1 * near;
          ctx.beginPath(); ctx.moveTo(sx[i], sy[i]);
          for (let q = i + 1; q <= j; q++) ctx.lineTo(sx[q], sy[q]);
          ctx.stroke();
        }
      }

      const gy = cy - py[0] * ct;
      const glow = ctx.createRadialGradient(cx, gy, 0, cx, gy, 30);
      glow.addColorStop(0, "rgba(255,255,255,1)");
      glow.addColorStop(0.16, "rgba(150,225,255,0.95)");
      glow.addColorStop(1, "rgba(20,157,221,0)");
      ctx.fillStyle = glow;
      ctx.beginPath(); ctx.arc(cx, gy, 30, 0, 2 * Math.PI); ctx.fill();
      ctx.globalCompositeOperation = "source-over";

      if (!still) raf = requestAnimationFrame(draw);
    };

    resize();
    const ro = new ResizeObserver(() => { resize(); if (still) draw(4000); });
    ro.observe(canvas);
    if (still) draw(4000); else raf = requestAnimationFrame(draw);
    return () => { cancelAnimationFrame(raf); ro.disconnect(); };
  }, [isMobile]);

  return <canvas ref={ref} aria-hidden="true" style={{ position: "absolute", inset: 0, width: "100%", height: "100%", display: "block" }} />;
}
