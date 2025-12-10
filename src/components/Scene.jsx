import { useGLTF, useScroll } from "@react-three/drei";
import { useFrame } from "@react-three/fiber";
import React from "react";

const Scene = () => {
  const data = useScroll();

  const model = useGLTF("/city.glb");
  const model1 = useGLTF("/city1.glb");
  const model2 = useGLTF("/city2.glb");

  useFrame((state) => {
    const radius = 22;

    let Zposition = (state.camera.position.z = -data.offset * radius);

    state.camera.lookAt(0, 0, Zposition);
  });

  return (
    <>
      <group scale={0.009} position-x={4.2} position-z={-4.5}>
        <primitive object={model.scene} />
      </group>
      <group scale={0.009} position-x={4.2} position-z={-26.5}>
        <primitive object={model1.scene} />
      </group>
      <group scale={0.009} position-x={4.2} position-z={-46.5}>
        <primitive object={model2.scene} />
      </group>
    </>
  );
};

export default Scene;
useGLTF.preload("/city.glb");
useGLTF.preload("/city1.glb");
useGLTF.preload("/city2.glb");
