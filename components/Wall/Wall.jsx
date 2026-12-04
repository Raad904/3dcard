"use client";
import { useLayoutEffect, useMemo, useRef } from "react";
import * as THREE from "three";

const vs = `attribute float aTile; varying vec2 vUv; varying float vTile; varying vec3 vW;
void main(){ vUv=uv; vTile=aTile; vec4 wp=modelMatrix*instanceMatrix*vec4(position,1.); vW=wp.xyz; gl_Position=projectionMatrix*viewMatrix*wp; }`;
const fs = `uniform sampler2D uMap; uniform vec3 uC; varying vec2 vUv; varying float vTile; varying vec3 vW;
void main(){
  float c=mod(vTile,4.), r=floor(vTile/4.);
  vec4 col=texture2D(uMap,(vec2(c,3.-r)+vUv)/4.);
  float d=distance(vW.xz,uC.xz);
  float l=0.10+0.9*exp(-d*d/650.);
  l*=0.45+0.55*exp(-vW.y/16.);
  gl_FragColor=vec4(col.rgb*l,1.);
  #include <colorspace_fragment>
}`;

// Curved, funnelling tunnel of instanced cards (one draw call).
export default function Wall({ atlas, light, mobile }) {
  const ref = useRef();
  const rows = mobile ? 30 : 48, cols = mobile ? 12 : 20;
  const tiles = useMemo(() => Float32Array.from({ length: rows * cols }, () => Math.floor(Math.random() * 16)), [rows, cols]);
  const uniforms = useMemo(() => ({ uMap: { value: atlas }, uC: light.uC }), [atlas, light]);

  useLayoutEffect(() => {
    const d = new THREE.Object3D(); d.up.set(0, 0, -1);
    const R = Array.from({ length: rows }, (_, i) => 17 - 11 * Math.pow(i / (rows - 1), 0.8));
    const k = 95 / R.reduce((a, b) => a + b, 0);
    let z = 0, n = 0;
    for (let i = 0; i < rows; i++) {
      const t = i / (rows - 1), r = R[i], cx = Math.sin(t * Math.PI * 1.3) * 6 * t; // S-curve
      z -= r * k * 0.5; const h = r * k;
      for (let j = 0; j < cols; j++) {
        const a = 0.02 * Math.PI + (j / (cols - 1)) * 0.96 * Math.PI;
        d.position.set(cx + Math.cos(a) * r * 1.2, Math.sin(a) * r, z);
        d.lookAt(cx + (Math.random() - 0.5) * 1.2, (Math.random() - 0.5) * 1.2, z + (Math.random() - 0.5) * 1.2);
        d.scale.set(((Math.PI * 1.1 * r) / cols) * 0.94, h * 0.94, 1);
        d.updateMatrix(); ref.current.setMatrixAt(n++, d.matrix);
      }
      z -= r * k * 0.5;
    }
    ref.current.instanceMatrix.needsUpdate = true;
  }, [rows, cols]);

  return (
    <instancedMesh ref={ref} args={[null, null, rows * cols]} frustumCulled={false}>
      <planeGeometry args={[1, 1]}>
        <instancedBufferAttribute attach="attributes-aTile" args={[tiles, 1]} />
      </planeGeometry>
      <shaderMaterial vertexShader={vs} fragmentShader={fs} uniforms={uniforms} side={THREE.DoubleSide} />
    </instancedMesh>
  );
}
