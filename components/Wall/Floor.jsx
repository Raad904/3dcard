"use client";
import { useMemo } from "react";

const vs = `varying vec3 vW; void main(){ vec4 w=modelMatrix*vec4(position,1.); vW=w.xyz; gl_Position=projectionMatrix*viewMatrix*w; }`;
const fs = `uniform vec3 uC; varying vec3 vW;
void main(){ float d=distance(vW.xz,uC.xz); float g=exp(-d*d/55.)*0.95+exp(-d*d/600.)*0.07;
  gl_FragColor=vec4(vec3(0.93,0.89,0.81)*g,1.); }`;

// Pale glowing spotlight floor that follows the character and fades to black.
export default function Floor({ light }) {
  const uniforms = useMemo(() => ({ uC: light.uC }), [light]);
  return (
    <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, -50]}>
      <planeGeometry args={[90, 220]} />
      <shaderMaterial vertexShader={vs} fragmentShader={fs} uniforms={uniforms} />
    </mesh>
  );
}
