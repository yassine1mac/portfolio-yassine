import React, { useMemo, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { OrbitControls } from "@react-three/drei/core/OrbitControls.js";
import { RoundedBox } from "@react-three/drei/core/RoundedBox.js";
import { Vector3, Object3D } from "three";
const ice = "#cddfff",
  carbon = "#192d48",
  cyan = "#47dfff";
function Joint({ size = 1 }) {
  return (
    <group scale={size} rotation={[Math.PI / 2, 0, 0]}>
      {[
        [0.34, 0.66, carbon],
        [0.29, 0.7, ice],
        [0.218, 0.72, carbon],
        [0.164, 0.74, cyan],
        [0.13, 0.76, carbon],
      ].map(([r, l, c]) => (
        <mesh key={r}>
          <cylinderGeometry args={[r, r, l, 48]} />
          <meshStandardMaterial
            color={c}
            metalness={0.44}
            roughness={0.28}
            emissive={c === cyan ? c : "#000"}
          />
        </mesh>
      ))}
    </group>
  );
}
function Link({ length }) {
  return (
    <group position-y={length / 2}>
      <RoundedBox args={[0.45, length, 0.45]} radius={0.13} smoothness={3}>
        <meshStandardMaterial color={ice} metalness={0.36} roughness={0.26} />
      </RoundedBox>
      {[-1, 1].map((s) => (
        <group key={s}>
          <mesh position-x={s * 0.255}>
            <cylinderGeometry args={[0.044, 0.044, length, 18]} />
            <meshStandardMaterial color={carbon} />
          </mesh>
          <mesh position-z={s * 0.225}>
            <capsuleGeometry args={[0.031, length * 0.44, 6, 12]} />
            <meshBasicMaterial color="#008aff" />
          </mesh>
        </group>
      ))}
    </group>
  );
}
function Arm({ amount }) {
  const root = useRef(),
    elbow = useRef(),
    wrist = useRef();
  useFrame(({ clock }) => {
    const t = clock.elapsedTime;
    root.current.rotation.z = 0.21 * Math.cos(t * 0.75) + 0.25;
    elbow.current.rotation.z = -1.91 + amount * 0.006 + 0.14 * Math.sin(t);
    wrist.current.rotation.z =
      -Math.PI + 0.25 - root.current.rotation.z - elbow.current.rotation.z;
  });
  return (
    <group position={[-0.48, -0.98, 0]} rotation-y={-0.36}>
      {[0, 1, 2].map((i) => (
        <mesh key={i} position-y={-0.26 + i * 0.13}>
          <cylinderGeometry args={[0.57 - i * 0.1, 0.59 - i * 0.1, 0.13, 60]} />
          <meshStandardMaterial color={[carbon, cyan, ice][i]} />
        </mesh>
      ))}
      <group ref={root}>
        <Joint />
        <Link length={1.75} />
        <group ref={elbow} position-y={1.75}>
          <Joint size={0.89} />
          <Link length={1.45} />
          <group ref={wrist} position-y={1.45}>
            <Joint size={0.68} />
            {[-1, 1].map((s) => (
              <group
                key={s}
                position={[s * 0.14, 0.33, 0]}
                rotation-z={-s * 0.4}
              >
                <RoundedBox args={[0.1, 0.38, 0.16]} radius={0.035}>
                  <meshStandardMaterial color={ice} />
                </RoundedBox>
                <RoundedBox
                  position={[s * 0.02, 0.25, 0]}
                  rotation-z={s * 0.75}
                  args={[0.09, 0.27, 0.15]}
                  radius={0.025}
                >
                  <meshStandardMaterial color={carbon} />
                </RoundedBox>
              </group>
            ))}
          </group>
        </group>
      </group>
    </group>
  );
}
function Network({ amount }) {
  const pulses = useRef(),
    nodes = useRef(),
    time = useRef(0);
  const { points, edges, positions, dummy } = useMemo(() => {
    const layers = [5, 9, 9, 5, 3].map((n, l) =>
      Array.from(
        { length: n },
        (_, i) =>
          new Vector3(
            (l - 2) * 1.13,
            Math.cos((i * 6.283) / n) * n * 0.145,
            Math.sin((i * 6.283) / n) * n * 0.145,
          ),
      ),
    );
    const edges = layers
      .slice(1)
      .flatMap((layer, l) =>
        layer.flatMap((b) => layers[l].map((a) => [a, b, l])),
      );
    return {
      points: layers.flat(),
      edges,
      positions: new Float32Array(edges.flatMap(([a, b]) => [...a, ...b])),
      dummy: new Object3D(),
    };
  }, []);
  useFrame((_, dt) => {
    time.current += Math.min(0.06, dt) * (0.35 + amount * 0.025);
    points.forEach((v, i) => {
      dummy.position.copy(v);
      dummy.scale.setScalar(
        1 + 0.36 * Math.cos(time.current * 1.57 - v.x * 1.39),
      );
      dummy.updateMatrix();
      nodes.current.setMatrixAt(i, dummy.matrix);
    });
    edges.forEach(([a, b, l], i) => {
      const progress = (time.current + 4 - l) % 4;
      dummy.position.lerpVectors(a, b, progress);
      dummy.scale.setScalar(progress < 1 ? 1 : 0);
      dummy.updateMatrix();
      pulses.current.setMatrixAt(i, dummy.matrix);
    });
    nodes.current.instanceMatrix.needsUpdate =
      pulses.current.instanceMatrix.needsUpdate = true;
  });
  return (
    <group rotation={[0.22, -0.43, 0.09]}>
      <lineSegments>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[positions, 3]} />
        </bufferGeometry>
        <lineBasicMaterial transparent opacity={0.24} color="#438fff" />
      </lineSegments>
      <instancedMesh ref={nodes} args={[null, null, points.length]}>
        <sphereGeometry args={[0.092, 16, 12]} />
        <meshStandardMaterial color="#a6eaff" emissive="#135fff" />
      </instancedMesh>
      <instancedMesh
        ref={pulses}
        args={[null, null, edges.length]}
        frustumCulled={false}
      >
        <sphereGeometry args={[0.034, 8, 6]} />
        <meshBasicMaterial color="#66ffff" />
      </instancedMesh>
    </group>
  );
}
export default function Scenes({ mode, visible, amount }) {
  return (
    <Canvas
      dpr={[1, 1.45]}
      camera={{ position: [0, 0.55, 7], fov: 38 }}
      frameloop={visible ? "always" : "never"}
    >
      <ambientLight intensity={1.25} />
      <directionalLight position={[3, 6, 5]} intensity={3} />
      <pointLight position={[-3, 1, 1]} intensity={18} color="#2299ff" />
      {mode === 2 ? <Arm amount={amount} /> : <Network amount={amount} />}
      <OrbitControls
        enableZoom={false}
        enablePan={false}
        minPolarAngle={0.45}
        maxPolarAngle={2.55}
      />
    </Canvas>
  );
}
