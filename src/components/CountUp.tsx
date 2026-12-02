"use client";
import { useEffect, useState } from "react";
import { useInView, prefersReducedMotion } from "@/lib/useInView";

export default function CountUp({ value, duration = 1400, className }: {
  value: string; duration?: number; className?: string;
}) {
  const m = value.match(/\d[\d,]*\.?\d*/);
  const { ref, inView } = useInView<HTMLSpanElement>(0.5);
  const target = m ? parseFloat(m[0].replace(/,/g, "")) : 0;
  const [n, setN] = useState(0);

  useEffect(() => {
    if (!inView || !m) return;
    if (prefersReducedMotion()) { setN(target); return; }
    let raf = 0;
    const t0 = performance.now();
    const tick = (t: number) => {
      const p = Math.min((t - t0) / duration, 1);
      setN(target * (1 - Math.pow(1 - p, 3)));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [inView]);

  if (!m) return <span className={className}>{value}</span>;
  const decimals = m[0].includes(".") ? m[0].split(".")[1].length : 0;
  const shown = n.toLocaleString("en-IN", {
    minimumFractionDigits: decimals, maximumFractionDigits: decimals, useGrouping: m[0].includes(","),
  });
  const i = m.index ?? 0;
  return <span ref={ref} className={className}>{value.slice(0, i)}{shown}{value.slice(i + m[0].length)}</span>;
}
