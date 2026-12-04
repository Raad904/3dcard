"use client";
import dynamic from "next/dynamic";
import { useState } from "react";
import useScrollProgress from "../hooks/useScrollProgress";
import Overlay from "./Overlay/Overlay";
import Loader from "./Overlay/Loader";
const Scene = dynamic(() => import("./Scene/Scene"), { ssr: false });

export default function Experience() {
  useScrollProgress();
  const [ready, setReady] = useState(false);
  return (
    <main>
      <div className="fixed inset-0 bg-black"><Scene onReady={() => setReady(true)} /></div>
      <Overlay />
      <Loader ready={ready} />
      <div style={{ height: "1000vh" }} aria-hidden />
    </main>
  );
}
