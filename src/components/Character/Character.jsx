import { Canvas, useFrame } from "@react-three/fiber";
import { useGLTF, useAnimations } from "@react-three/drei";
import { Suspense, useRef, useEffect, useState } from "react";
import ErrorBoundary from "../ErrorBoundary/ErrorBoundary";
import "./Character.css";

/* ================= PRESETS ================= */

// HALF BODY (IDLE)
const HALF_VIEW = {
  x: 0,
  y: -24.01,
  scale: 0.2,
  cameraZ: 26.3,
};

// FULL BODY (ACTION)
const FULL_VIEW = {
  x: 0,
  y: -15.71,
  scale: 0.2,
  cameraZ: 54.9,
};

/* ================= MODEL ================= */

function Model({ target, isPlaying }) {
  const group = useRef();
  const { scene, animations } = useGLTF("/models/Hello.glb");
  const { actions, names, mixer } = useAnimations(animations, group);

  useEffect(() => {
    if (!actions) return;
    names.forEach((n) => actions[n]?.play());
  }, [actions, names]);

  useEffect(() => {
    if (mixer) mixer.timeScale = isPlaying ? 1 : 0;
  }, [isPlaying, mixer]);

  // Smooth movement
  useFrame(() => {
    if (!group.current) return;

    group.current.position.x += (target.x - group.current.position.x) * 0.08;
    group.current.position.y += (target.y - group.current.position.y) * 0.08;

    const s = group.current.scale.x;
    const ns = s + (target.scale - s) * 0.08;
    group.current.scale.set(ns, ns, ns);
  });

  return <primitive ref={group} object={scene} />;
}

/* ================= CAMERA ================= */

function CameraRig({ targetZ }) {
  useFrame(({ camera }) => {
    camera.position.z += (targetZ - camera.position.z) * 0.08;
    camera.lookAt(0, 0, 0);
  });
  return null;
}

/* ================= MAIN ================= */

export default function Character() {
 
  const [isAction, setIsAction] = useState(false);

  const target = isAction ? FULL_VIEW : HALF_VIEW;

  /*
    
    setIsAction(true)  → zoom out (standing)
    setIsAction(false) → zoom in (half body)
  */

  return (
    <div className="character">
      <Canvas camera={{ position: [0, 0, HALF_VIEW.cameraZ], fov: 35 }}>
        <ambientLight intensity={1.1} />
        <directionalLight position={[3, 4, 3]} intensity={1.5} />

        <ErrorBoundary>
          <Suspense fallback={null}>
            <Model target={target} isPlaying={true} />
          </Suspense>
        </ErrorBoundary>

        <CameraRig targetZ={target.cameraZ} />
      </Canvas>
    </div>
  );
}
