"use client";

import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { useEffect, useMemo, useRef } from "react";
import * as THREE from "three";
import { getShape } from "@/lib/shapes";
import type { ShapeKey } from "@/types/content";
import { EdgePulses, GlassSphere, useWindowPointer } from "./common";

function Constellation({ shape, pointer }: { shape: ShapeKey; pointer: React.RefObject<THREE.Vector2> }) {
  const { nodes, edges } = useMemo(() => getShape(shape), [shape]);
  const home = useMemo(() => nodes.map(([x, y, z]) => new THREE.Vector3(x, y, z)), [nodes]);
  const current = useRef(
    // Start scattered, then assemble into the industry symbol.
    home.map((v, i) => new THREE.Vector3(v.x + Math.sin(i * 7.1) * 1.8, v.y + Math.cos(i * 3.7) * 1.8, v.z + Math.sin(i * 1.3) * 1.5)),
  );
  const group = useRef<THREE.Group>(null);
  const spheres = useRef<THREE.InstancedMesh>(null);
  const lines = useRef<THREE.BufferGeometry>(null);
  const linePositions = useMemo(() => new Float32Array(edges.length * 6), [edges]);
  const dummy = useMemo(() => new THREE.Object3D(), []);
  const target = useMemo(() => new THREE.Vector3(), []);
  const viewport = useThree((s) => s.viewport);

  // The far face is pale and the front-most detail is teal, so the symbol reads in 3D.
  const colours = useMemo(
    () => home.map((v) => new THREE.Color(v.z > 0.44 ? "#14a697" : v.z < -0.05 ? "#a9d3ee" : "#1F7FBF")),
    [home],
  );
  const lineColours = useMemo(() => {
    const out = new Float32Array(edges.length * 6);
    edges.forEach(([a, b], i) => {
      colours[a].toArray(out, i * 6);
      colours[b].toArray(out, i * 6 + 3);
    });
    return out;
  }, [edges, colours]);

  useEffect(() => {
    const mesh = spheres.current;
    if (!mesh) return;
    colours.forEach((colour, i) => mesh.setColorAt(i, colour));
    if (mesh.instanceColor) mesh.instanceColor.needsUpdate = true;
  }, [colours]);

  useFrame(({ clock }, delta) => {
    const t = clock.elapsedTime;
    const ease = 1 - Math.exp(-delta * 2.6);
    if (group.current) {
      const yaw = -0.45 + Math.sin(t * 0.35) * 0.42 + (pointer.current?.x ?? 0) * 0.3;
      group.current.rotation.y += (yaw - group.current.rotation.y) * ease;
      group.current.rotation.x += (0.14 - (pointer.current?.y ?? 0) * 0.16 - group.current.rotation.x) * ease;
      group.current.scale.setScalar(Math.min(1.15, viewport.width / 3.3, viewport.height / 3));
    }
    home.forEach((h, i) => {
      target.set(h.x, h.y + Math.sin(t * 1.1 + i) * 0.018, h.z);
      current.current[i].lerp(target, ease);
      dummy.position.copy(current.current[i]);
      dummy.scale.setScalar(h.z < -0.05 ? 0.028 : i % 7 === 0 ? 0.062 : 0.04);
      dummy.updateMatrix();
      spheres.current?.setMatrixAt(i, dummy.matrix);
    });
    if (spheres.current) spheres.current.instanceMatrix.needsUpdate = true;

    const attribute = lines.current?.getAttribute("position") as THREE.BufferAttribute | undefined;
    if (attribute) {
      edges.forEach(([a, b], i) => {
        const p = current.current[a];
        const q = current.current[b];
        attribute.setXYZ(i * 2, p.x, p.y, p.z);
        attribute.setXYZ(i * 2 + 1, q.x, q.y, q.z);
      });
      attribute.needsUpdate = true;
    }
  });

  return (
    <group ref={group}>
      <lineSegments frustumCulled={false}>
        <bufferGeometry ref={lines}>
          <bufferAttribute attach="attributes-position" args={[linePositions, 3]} />
          <bufferAttribute attach="attributes-color" args={[lineColours, 3]} />
        </bufferGeometry>
        <lineBasicMaterial vertexColors transparent opacity={0.85} />
      </lineSegments>
      <instancedMesh ref={spheres} args={[undefined, undefined, home.length]} frustumCulled={false}>
        <sphereGeometry args={[1, 16, 16]} />
        <meshBasicMaterial />
      </instancedMesh>
      <EdgePulses positions={current} edges={edges} count={18} size={0.085} />
    </group>
  );
}

export default function ConstellationScene({ shape, active, onReady }: { shape: ShapeKey; active: boolean; onReady: () => void }) {
  const pointer = useWindowPointer();
  return (
    <Canvas
      flat
      dpr={[1, 1.75]}
      camera={{ position: [0, 0, 5.4], fov: 38 }}
      gl={{ antialias: true, alpha: true }}
      frameloop={active ? "always" : "never"}
      onCreated={onReady}
      style={{ pointerEvents: "none" }}
    >
      <Constellation shape={shape} pointer={pointer} />
      <GlassSphere position={[0, 0, -0.9]} radius={1.75} strength={0.32} />
      <GlassSphere position={[1.65, 1.05, 0.2]} radius={0.24} color="#2BC4B4" />
      <GlassSphere position={[-1.7, -0.95, 0.4]} radius={0.16} />
    </Canvas>
  );
}
