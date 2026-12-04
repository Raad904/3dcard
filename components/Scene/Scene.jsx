"use client";
import { useEffect, useMemo, useState } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";
import Wall from "../Wall/Wall";
import Floor from "../Wall/Floor";
import Character from "../Character/Character";
import HeroCard from "./HeroCard";
import { looks } from "../../data/looks";
import { store } from "../../lib/store";
import { camAt, charZ } from "../../lib/path";
import { loadImages, makeAtlas, makeHero } from "../../lib/textures";

function Rig({ light, mobile }) {
  const { camera } = useThree();
  const pos = useMemo(() => new THREE.Vector3(), []), look = useMemo(() => new THREE.Vector3(), []);
  useFrame((_, dt) => {
    store.smooth += (store.target - store.smooth) * (1 - Math.exp(-dt * (store.reduced ? 60 : 3.2))); // slow, cinematic easing
    camAt(store.smooth, mobile, pos, look);
    camera.position.copy(pos); camera.lookAt(look);
    light.uC.value.set(0, 0, charZ(store.smooth));
  });
  return null;
}

export default function Scene({ onReady }) {
  const [tex, setTex] = useState(null);
  const mobile = useMemo(() => typeof window !== "undefined" && window.innerWidth < 768, []);
  const light = useMemo(() => ({ uC: { value: new THREE.Vector3(0, 0, -8) } }), []);
  useEffect(() => {
    const fonts = document.fonts ? Promise.all([document.fonts.load('700 40px "Playfair Display"'), document.fonts.load("500 12px Jost")]) : Promise.resolve();
    fonts.catch(() => {}).then(() => loadImages(looks)).then((imgs) => {
      setTex({ atlas: makeAtlas(imgs), hero: looks.map((l, i) => makeHero(l, i, imgs[i])) });
      onReady?.();
    });
  }, [onReady]);
  if (!tex) return null;
  return (
    <Canvas dpr={[1, mobile ? 1.5 : 2]} camera={{ fov: mobile ? 55 : 38, near: 0.1, far: 400, position: [0, 8, 30] }}>
      <color attach="background" args={["#000"]} />
      <ambientLight intensity={0.05} />
      <Rig light={light} mobile={mobile} />
      <Wall atlas={tex.atlas} light={light} mobile={mobile} />
      <Floor light={light} />
      <Character />
      <HeroCard tex={tex.hero} />
    </Canvas>
  );
}
