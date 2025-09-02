import React, { useRef, useEffect } from "react";
import * as THREE from "three";
import { useFrame, useThree } from "@react-three/fiber";
import { shaderMaterial } from "@react-three/drei";
import { extend } from "@react-three/fiber";

/* Simple shader material for the animated background */
const BGMaterial = shaderMaterial(
  { uTime: 0.0, uResolution: new THREE.Vector2(1, 1), uProgress: 0.0 },
  // vertex
  `
  varying vec2 vUv;
  void main(){
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
  `,
  // fragment
  `
  varying vec2 vUv;
  uniform float uTime;
  uniform vec2 uResolution;
  uniform float uProgress;

  // simple noise (hash)
  float hash(vec2 p){ return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453123);}
  float noise(vec2 p){
    vec2 i = floor(p);
    vec2 f = fract(p);
    float a = hash(i);
    float b = hash(i+vec2(1.0,0.0));
    float c = hash(i+vec2(0.0,1.0));
    float d = hash(i+vec2(1.0,1.0));
    vec2 u = f*f*(3.0-2.0*f);
    return mix(a,b,u.x) + (c - a)*u.y*(1.0 - u.x) + (d - b)*u.x*u.y;
  }

  void main(){
    vec2 uv = vUv;
    vec2 p = uv * vec2(uResolution.x/uResolution.y, 1.0);
    float n = noise(p * 6.0 + uTime*0.15);
    vec3 base = mix(vec3(0.02,0.06,0.12), vec3(0.02,0.2,0.28), uv.y + 0.5*n);
    // highlight strip that shifts with progress
    float strip = smoothstep(0.0, 0.4, 1.0 - abs(uv.x - (0.5 + (uProgress-0.5)*0.4)));
    base += 0.18 * vec3(0.9,0.4,0.7) * strip;
    gl_FragColor = vec4(base, 1.0);
  }
`
);

extend({ BGMaterial });

/* Procedural helix: create a curve and build tube geometry around it */
function createHelixCurve(turns = 6, radius = 1.1, height = 6) {
  class HelixCurve extends THREE.Curve {
    constructor(scale = 1) {
      super();
      this.scale = scale;
    }
    getPoint(t, optionalTarget = new THREE.Vector3()) {
      const twoPi = Math.PI * 2;
      const theta = twoPi * turns * t;
      const x = radius * Math.cos(theta);
      const y = (t - 0.5) * height;
      const z = radius * Math.sin(theta);
      return optionalTarget.set(x, y, z).multiplyScalar(this.scale);
    }
  }
  return new HelixCurve();
}

export default function Scene({ quality = "high" }) {
  const bgRef = useRef();
  const helixRef = useRef();
  const { size, camera } = useThree();

  useEffect(() => {
    if (bgRef.current) bgRef.current.uResolution.set(size.width, size.height);
  }, [size]);

  useFrame((state) => {
    const t = state.clock.getElapsedTime();
    if (bgRef.current) bgRef.current.uTime = t;
    const progress = parseFloat(getComputedStyle(document.documentElement).getPropertyValue("--scroll-progress")) || 0;
    if (helixRef.current) {
      // orbit the helix slightly based on progress
      helixRef.current.rotation.y = progress * Math.PI * 1.25 + t * 0.08;
      helixRef.current.rotation.x = Math.sin(t * 0.2) * 0.08;
      helixRef.current.position.x = Math.sin(progress * Math.PI * 2) * 0.6;
      helixRef.current.scale.setScalar(1 + progress * 0.35);
    }

    // move camera a bit based on progress (parallax)
    camera.position.z = 6 - progress * 2.2;
    camera.position.x = Math.sin(progress * Math.PI * 1.0) * 0.6;
    camera.lookAt(0, 0, 0);
  });

  // create tube geometry for helix
  const turns = 6;
  const curve = createHelixCurve(turns, 1.05, 6);
  const tubularSegments = quality === "high" ? 512 : 128;
  const radialSegments = quality === "high" ? 14 : 6;

  return (
    <>
      {/* background full-plane */}
      <mesh position={[0, 0, -8]}>
        <planeGeometry args={[40, 24]} />
        <bgMaterial ref={bgRef} toneMapped={false} />
      </mesh>

      {/* helix tube */}
      <group ref={helixRef}>
        <mesh position={[0, 0, 0]}>
          <tubeGeometry args={[curve, tubularSegments, 0.14, radialSegments, false]} />
          <meshStandardMaterial metalness={0.4} roughness={0.45} color={"#76f0ff"} />
        </mesh>

        {/* decorative backbone spheres along the path */}
        {Array.from({ length: 14 }).map((_, i) => {
          const t = i / 13;
          const p = curve.getPoint(t);
          return (
            <mesh key={i} position={[p.x * 1.01, p.y, p.z * 1.01]} >
              <sphereGeometry args={[0.12, quality === "high" ? 24 : 8, quality === "high" ? 24 : 8]} />
              <meshStandardMaterial emissive={"#ffd9f0"} emissiveIntensity={0.9} color={"#f1f8ff"} />
            </mesh>
          );
        })}
      </group>
    </>
  );
}
