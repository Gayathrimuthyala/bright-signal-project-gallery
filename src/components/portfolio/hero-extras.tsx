import { Pause, Play } from "lucide-react";
import { useEffect, useRef, useState } from "react";

import { roles } from "@/lib/portfolio-data";

export function TypedRole() {
  const [text, setText] = useState<string>(roles[0]);
  const [paused, setPaused] = useState(false);
  const state = useRef({ role: 0, len: roles[0].length, deleting: true, hold: 12 });

  useEffect(() => {
    if (paused) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setPaused(true);
      return;
    }
    const id = window.setInterval(() => {
      const s = state.current;
      const word = roles[s.role] ?? roles[0];
      if (s.hold > 0) {
        s.hold -= 1;
        return;
      }
      if (s.deleting) {
        s.len -= 1;
        if (s.len <= 0) {
          s.deleting = false;
          s.role = (s.role + 1) % roles.length;
        }
      } else {
        s.len += 1;
        if (s.len >= (roles[s.role] ?? word).length) {
          s.deleting = true;
          s.hold = 16;
        }
      }
      setText((roles[s.role] ?? word).slice(0, Math.max(s.len, 0)));
    }, 90);
    return () => window.clearInterval(id);
  }, [paused]);

  return (
    <div className="mt-5 flex items-center gap-3">
      <p className="font-display text-2xl font-semibold sm:text-3xl" aria-label={roles.join(", ")}>
        <span className="text-gradient">{paused ? (roles[state.current.role] ?? roles[0]) : text}</span>
        {!paused && <span className="caret-blink ml-0.5 text-brand-cyan">|</span>}
      </p>
      <button
        type="button"
        onClick={() => setPaused((p) => !p)}
        aria-label={paused ? "Play role animation" : "Pause role animation"}
        className="grid size-7 place-items-center rounded-full border border-border bg-card text-muted-foreground transition-colors hover:text-foreground"
      >
        {paused ? <Play className="size-3" /> : <Pause className="size-3" />}
      </button>
    </div>
  );
}

export function Constellation() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const colors = ["#5b7cfa", "#4fd1e8", "#8b5cf6"];
    let w = 0;
    let h = 0;
    let frame = 0;
    const nodes = Array.from({ length: 70 }, (_, i) => ({
      x: Math.random(),
      y: Math.random(),
      vx: (Math.random() - 0.5) * 0.0004,
      vy: (Math.random() - 0.5) * 0.0004,
      c: colors[i % colors.length] ?? "#5b7cfa",
    }));
    const resize = () => {
      w = canvas.width = canvas.offsetWidth;
      h = canvas.height = canvas.offsetHeight;
    };
    const draw = () => {
      ctx.clearRect(0, 0, w, h);
      for (const n of nodes) {
        n.x += n.vx;
        n.y += n.vy;
        if (n.x < 0 || n.x > 1) n.vx *= -1;
        if (n.y < 0 || n.y > 1) n.vy *= -1;
      }
      nodes.forEach((a, i) => {
        for (const b of nodes.slice(i + 1)) {
          const d = Math.hypot((a.x - b.x) * w, (a.y - b.y) * h);
          if (d < 130) {
            ctx.strokeStyle = `rgba(110,130,250,${0.28 * (1 - d / 130)})`;
            ctx.beginPath();
            ctx.moveTo(a.x * w, a.y * h);
            ctx.lineTo(b.x * w, b.y * h);
            ctx.stroke();
          }
        }
        ctx.fillStyle = a.c;
        ctx.globalAlpha = 0.7;
        ctx.beginPath();
        ctx.arc(a.x * w, a.y * h, 1.8, 0, Math.PI * 2);
        ctx.fill();
        ctx.globalAlpha = 1;
      });
      if (!still) frame = requestAnimationFrame(draw);
    };
    resize();
    draw();
    const onResize = () => {
      resize();
      if (still) draw();
    };
    window.addEventListener("resize", onResize);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("resize", onResize);
    };
  }, []);

  return <canvas ref={ref} aria-hidden="true" className="pointer-events-none absolute inset-0 h-full w-full" />;
}
