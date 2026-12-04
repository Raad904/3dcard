"use client";
import { useEffect, useState } from "react";
import { useProgress } from "@react-three/drei";

export default function Loader({ ready }) {
  const { progress } = useProgress();
  const [fake, setFake] = useState(0);
  const [gone, setGone] = useState(false);
  useEffect(() => {
    const id = setInterval(() => setFake((f) => Math.min(f + 4, 90)), 60);
    return () => clearInterval(id);
  }, []);
  useEffect(() => { if (ready) { setFake(100); const t = setTimeout(() => setGone(true), 900); return () => clearTimeout(t); } }, [ready]);
  if (gone) return null;
  const shown = Math.round(ready ? 100 : Math.max(progress, fake));
  return (
    <div className={`fixed inset-0 z-50 flex flex-col items-center justify-center bg-black transition-opacity duration-700 ${ready ? "opacity-0" : "opacity-100"}`}>
      <div className="font-display text-3xl tracking-wide">Maison Ardent</div>
      <div className="mt-8 h-px w-48 bg-cream/20"><div className="h-px bg-cream transition-all duration-300" style={{ width: `${shown}%` }} /></div>
      <div className="mt-3 text-[10px] uppercase tracking-[0.3em] text-stone">{shown}%</div>
    </div>
  );
}
