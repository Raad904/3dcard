"use client";
import { useEffect, useState } from "react";
import { looks, chapters, finale } from "../../data/looks";
import { store } from "../../lib/store";
import { chapter as chapterOf, lookIndex } from "../../lib/path";
import { startAudio, stopAudio } from "../../lib/audio";

const pad = (n) => String(n).padStart(2, "0");
const N = looks.length;
const goto = (p) => {
  const y = p * (document.documentElement.scrollHeight - window.innerHeight);
  store.lenis ? store.lenis.scrollTo(y) : window.scrollTo({ top: y });
};
const lookP = (i) => 0.4 + ((i + 0.5) * 0.5) / N;

export default function Overlay() {
  const [s, setS] = useState({ c: 0, l: 0 });
  const [sound, setSound] = useState(false);
  useEffect(() => {
    let raf;
    const tick = () => {
      const p = store.smooth, c = chapterOf(p), l = lookIndex(p);
      setS((o) => (o.c === c && o.l === l ? o : { c, l }));
      raf = requestAnimationFrame(tick);
    };
    tick();
    return () => cancelAnimationFrame(raf);
  }, []);
  const toggleSound = () => { const v = !sound; setSound(v); store.sound = v; v ? startAudio() : stopAudio(); };
  const { c, l } = s;
  const look = looks[l];
  const text = c < 3 ? chapters[c] : c === 4 ? finale : null;

  return (
    <div className="pointer-events-none fixed inset-0 z-20 font-sans text-cream">
      <header className="pointer-events-auto absolute inset-x-0 top-0 flex items-center justify-between px-6 py-6 md:px-10">
        <div className="flex items-center gap-5">
          <button aria-label="Back to start" onClick={() => goto(0)} className="text-lg opacity-80 hover:opacity-100">←</button>
          <span className="font-display text-xl tracking-wide md:text-2xl">Maison Ardent</span>
        </div>
        <nav className="flex items-center gap-4 text-[10px] uppercase tracking-[0.2em] md:gap-6 md:text-[11px] md:tracking-[0.25em]">
          <button onClick={() => goto(lookP(0))} className="flex items-center gap-3">Index <span className="hidden h-px w-8 bg-cream/60 sm:block" /></button>
          <button onClick={toggleSound} aria-pressed={sound}>{sound ? "Sound off" : "Sound on"}</button>
        </nav>
      </header>

      {text && (
        <div key={c} className="absolute bottom-10 left-6 max-w-[62vw] animate-fadeUp md:bottom-14 md:left-10 md:max-w-[80vw]">
          <h1 className="font-display text-3xl leading-[1.05] sm:text-4xl md:text-7xl">{text.title}</h1>
          {text.sub && <p className="mt-4 max-w-md text-[10px] uppercase tracking-[0.25em] text-cream/70 md:text-[11px]">{text.sub}</p>}
        </div>
      )}

      {c === 3 && (
        <>
          <ul className="absolute right-6 top-1/2 hidden max-h-[60vh] -translate-y-1/2 space-y-3 overflow-y-auto text-right md:block md:right-10">
            {looks.map((k, i) => (
              <li key={k.slug} className="pointer-events-auto">
                <button onClick={() => goto(lookP(i))} className={`flex items-center justify-end gap-3 text-[11px] uppercase tracking-[0.25em] transition-opacity duration-700 ${i === l ? "opacity-100" : "opacity-40 hover:opacity-70"}`}>
                  {k.name}<span className={`h-px bg-cream transition-all duration-700 ${i === l ? "w-10" : "w-3"}`} />
                </button>
              </li>
            ))}
          </ul>
          {/* No key={l}: remounting per look restarted the 1.1s fade from opacity 0,
              so with 51 looks the card stayed invisible while scrolling. */}
          <div className="absolute bottom-10 right-6 max-w-[85vw] animate-fadeUp text-right md:bottom-14 md:right-10">
            <h2 className="font-display text-3xl font-black leading-none sm:text-4xl md:text-8xl">{look.name}</h2>
            <p className="mt-2 text-[10px] uppercase tracking-[0.25em] text-cream/70 md:mt-4 md:text-[11px]">{look.cat} · Look {pad(look.n)}</p>
            <p className="mt-2 line-clamp-3 font-display text-sm italic text-cream/90 md:mt-2 md:text-lg">“{look.quote}”</p>
            <div className="pointer-events-auto mt-3 flex flex-wrap justify-end gap-x-5 gap-y-2 text-[10px] uppercase tracking-[0.2em] md:mt-5 md:gap-6 md:text-[11px]">
              <a href={`#${look.slug}`} className="underline underline-offset-4">Step inside →</a>
              <a href={`/#${look.slug}`} target="_blank" rel="noreferrer">Open in a new tab ↗</a>
            </div>
          </div>
        </>
      )}

      {c !== 3 && (
        <div className="absolute bottom-10 right-6 text-[11px] tracking-[0.3em] md:bottom-14 md:right-10">
          {c === 4 ? `${pad(N)} / ${pad(N)}` : `${pad(c + 1)} / 03`}
        </div>
      )}
      {c === 3 && <div className="absolute right-6 top-24 hidden text-[11px] tracking-[0.3em] md:right-10 md:block">{pad(l + 1)} / {pad(N)}</div>}
    </div>
  );
}
