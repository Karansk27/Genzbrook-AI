"use client";

import { useFrame } from "@react-three/fiber";
import { useEffect, useMemo, useRef } from "react";
import * as THREE from "three";

/** Pointer position in -1..1. The canvas ignores pointer events so it never blocks text or buttons. */
export function useWindowPointer() {
  const pointer = useRef(new THREE.Vector2(0, 0));
  useEffect(() => {
    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      pointer.current.set((e.clientX / window.innerWidth) * 2 - 1, -((e.clientY / window.innerHeight) * 2 - 1));
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => window.removeEventListener("pointermove", onMove);
  }, []);
  return pointer;
}

const glassVertex = /* glsl */ `
  varying vec3 vNormal;
  varying vec3 vView;
  void main() {
    vec4 mv = modelViewMatrix * vec4(position, 1.0);
    vNormal = normalize(normalMatrix * normal);
    vView = -mv.xyz;
    gl_Position = projectionMatrix * mv;
  }
`;

const glassFragment = /* glsl */ `
  uniform vec3 uColor;
  uniform float uStrength;
  varying vec3 vNormal;
  varying vec3 vView;
  void main() {
    vec3 n = normalize(vNormal);
    float rim = pow(1.0 - abs(dot(n, normalize(vView))), 2.2);
    float glint = pow(max(dot(n, normalize(vec3(-0.5, 0.7, 0.6))), 0.0), 40.0);
    vec3 color = mix(uColor, vec3(1.0), glint);
    gl_FragColor = vec4(color, (rim * 0.75 + glint * 0.8 + 0.04) * uStrength);
  }
`;

/** Cheap glass: a transparent shell with a bright rim and one highlight. */
export function GlassSphere({
  position,
  radius,
  color = "#1F7FBF",
  strength = 1,
}: {
  position: [number, number, number];
  radius: number;
  color?: string;
  strength?: number;
}) {
  const uniforms = useMemo(
    () => ({ uColor: { value: new THREE.Color().setStyle(color, THREE.LinearSRGBColorSpace) }, uStrength: { value: strength } }),
    [color, strength],
  );
  return (
    <mesh position={position}>
      <sphereGeometry args={[radius, 40, 40]} />
      <shaderMaterial vertexShader={glassVertex} fragmentShader={glassFragment} uniforms={uniforms} transparent depthWrite={false} />
    </mesh>
  );
}

/** Small dots travelling along network edges, showing data moving between nodes. */
export function EdgePulses({
  positions,
  edges,
  count = 14,
  size = 0.07,
}: {
  positions: React.RefObject<THREE.Vector3[]>;
  edges: [number, number][];
  count?: number;
  size?: number;
}) {
  const mesh = useRef<THREE.InstancedMesh>(null);
  const dummy = useMemo(() => new THREE.Object3D(), []);

  useFrame(({ clock }) => {
    const points = positions.current;
    if (!mesh.current || !points || !edges.length) return;
    for (let i = 0; i < count; i++) {
      const travel = clock.elapsedTime * 0.55 + i * 0.73;
      const [a, b] = edges[(i * 7 + Math.floor(travel)) % edges.length];
      const t = travel % 1;
      dummy.position.lerpVectors(points[a], points[b], t);
      dummy.scale.setScalar(Math.sin(t * Math.PI) * size);
      dummy.updateMatrix();
      mesh.current.setMatrixAt(i, dummy.matrix);
    }
    mesh.current.instanceMatrix.needsUpdate = true;
  });

  return (
    <instancedMesh ref={mesh} args={[undefined, undefined, count]} frustumCulled={false}>
      <sphereGeometry args={[0.5, 10, 10]} />
      <meshBasicMaterial color="#2BC4B4" />
    </instancedMesh>
  );
}
