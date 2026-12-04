"use client";
import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { store } from "../../lib/store";
import { charZ } from "../../lib/path";
import { footstep } from "../../lib/audio";

const shadowFs = `varying vec2 vUv; void main(){ float d=distance(vUv,vec2(.5))*2.; gl_FragColor=vec4(0.,0.,0.,0.7*smoothstep(1.,0.,d)); }`;
const shadowVs = `varying vec2 vUv; void main(){ vUv=uv; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }`;

// Procedural woman in a long dark coat. To use a rigged GLB (Mixamo/Sketchfab), drop it in /public/models and
// replace the <group ref={body}> contents with drei's useGLTF + useAnimations (play "Walk" while scrolling).
export default function Character() {
  const root = useRef(), body = useRef(), legL = useRef(), legR = useRef(), armL = useRef(), armR = useRef();
  const target = useMemo(() => new THREE.Object3D(), []);
  const coat = useMemo(() => new THREE.LatheGeometry([[0.001, 0.25], [0.27, 0.25], [0.23, 0.7], [0.17, 1.1], [0.2, 1.3], [0.08, 1.42], [0.001, 1.42]].map(([x, y]) => new THREE.Vector2(x, y)), 24), []);
  const st = useRef({ phase: 0, z: charZ(0), sign: 1 });

  useFrame(() => {
    const p = store.smooth, z = charZ(p), s = st.current;
    const dz = Math.abs(z - s.z); s.z = z;
    s.phase += dz * 3.2;
    const w = Math.min(1, dz * 60), sw = Math.sin(s.phase);
    root.current.position.z = z;
    body.current.position.y = Math.abs(sw) * 0.025 * w;
    legL.current.rotation.x = sw * 0.55 * w; legR.current.rotation.x = -sw * 0.55 * w;
    armL.current.rotation.x = -sw * 0.4 * w; armR.current.rotation.x = sw * 0.4 * w;
    const sg = Math.sign(sw) || 1;
    if (sg !== s.sign && w > 0.2 && store.sound) footstep();
    s.sign = sg;
  });

  const dark = "#141312";
  return (
    <group ref={root}>
      <primitive object={target} />
      <spotLight position={[0.6, 13, 1.5]} target={target} angle={0.45} penumbra={1} intensity={900} distance={40} color="#fff3e2" />
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.02, 0]}>
        <planeGeometry args={[1.8, 1.8]} />
        <shaderMaterial transparent depthWrite={false} vertexShader={shadowVs} fragmentShader={shadowFs} />
      </mesh>
      <group ref={body} rotation={[0, Math.PI, 0]}>
        <mesh geometry={coat} scale={[1, 1, 0.72]}><meshStandardMaterial color={dark} roughness={0.8} side={THREE.DoubleSide} /></mesh>
        {[[legL, -0.07], [legR, 0.07]].map(([r, x], i) => (
          <group key={i} ref={r} position={[x, 0.32, 0]}><mesh position={[0, -0.16, 0]}><cylinderGeometry args={[0.035, 0.03, 0.34, 8]} /><meshStandardMaterial color="#0c0c0c" /></mesh></group>
        ))}
        {[[armL, -0.22], [armR, 0.22]].map(([r, x], i) => (
          <group key={i} ref={r} position={[x, 1.3, 0]}><mesh position={[0, -0.28, 0]}><cylinderGeometry args={[0.04, 0.035, 0.6, 8]} /><meshStandardMaterial color={dark} roughness={0.8} /></mesh></group>
        ))}
        <mesh position={[0, 1.55, 0]}><sphereGeometry args={[0.085, 16, 16]} /><meshStandardMaterial color="#d9b9a0" roughness={0.6} /></mesh>
        <mesh position={[0, 1.57, -0.02]}><sphereGeometry args={[0.095, 16, 16]} /><meshStandardMaterial color="#1a1210" /></mesh>
        <mesh position={[0, 1.4, -0.05]}><cylinderGeometry args={[0.08, 0.06, 0.32, 10]} /><meshStandardMaterial color="#1a1210" /></mesh>
      </group>
    </group>
  );
}
