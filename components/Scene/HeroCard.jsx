"use client";
import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import gsap from "gsap";
import { store } from "../../lib/store";
import { charZ, lookIndex, liftAmount } from "../../lib/path";

const vs = `varying vec2 vUv; void main(){ vUv=uv; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }`;
// 9 vertical strips: staggered slide + white edge glitch, A -> B at mid-slide.
const fs = `uniform sampler2D uA,uB; uniform float uP; varying vec2 vUv;
void main(){
  float N=9.; float i=floor(vUv.x*N); float h=fract(sin(i*91.7)*437.5);
  float s=clamp((uP-h*0.45)/0.55,0.,1.); s=s*s*(3.-2.*s);
  float dir=mod(i,2.)<1.?1.:-1.;
  vec2 uv=vUv; uv.y+=dir*sin(s*3.14159)*0.22;
  if(uv.y<0.||uv.y>1.) discard;
  vec4 c = s<0.5 ? texture2D(uA,uv) : texture2D(uB,uv);
  float e=fract(vUv.x*N); float edge=(1.-smoothstep(0.,0.05,e))+smoothstep(0.95,1.,e);
  c.rgb=mix(c.rgb,vec3(1.),clamp(edge,0.,1.)*sin(s*3.14159));
  gl_FragColor=c;
  #include <colorspace_fragment>
}`;

export default function HeroCard({ tex }) {
  const g = useRef(), cur = useRef(0), tw = useRef();
  const uniforms = useMemo(() => ({ uA: { value: tex[0] }, uB: { value: tex[0] }, uP: { value: 0 } }), [tex]);
  useFrame(() => {
    const p = store.smooth, idx = lookIndex(p);
    if (idx !== cur.current) {
      tw.current?.kill();
      if (uniforms.uP.value > 0.5) uniforms.uA.value = uniforms.uB.value;
      uniforms.uB.value = tex[idx]; uniforms.uP.value = 0; cur.current = idx;
      tw.current = gsap.to(uniforms.uP, {
        value: 1, duration: store.reduced ? 0.01 : 1.2, ease: "power2.inOut",
        onComplete: () => { uniforms.uA.value = tex[idx]; uniforms.uP.value = 0; },
      });
    }
    const lift = liftAmount(p);
    g.current.visible = lift > 0.001;
    g.current.scale.setScalar(Math.max(lift, 0.001));
    g.current.position.set(0, 4.2 + (1 - lift) * -2, charZ(p) - 3 - (1 - lift) * 2);
  });
  return (
    <group ref={g}>
      <mesh><planeGeometry args={[3.6, 4.5]} /><shaderMaterial vertexShader={vs} fragmentShader={fs} uniforms={uniforms} /></mesh>
    </group>
  );
}
