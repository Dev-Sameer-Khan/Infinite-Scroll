import { Canvas } from "@react-three/fiber";
import React from "react";
import Scene from "./Scene";
import {
  Environment,
  Loader,
  OrbitControls,
  ScrollControls,
  Sky,
} from "@react-three/drei";
import { Suspense } from "react";

const Experience = () => {
  return (
    <Canvas>
      {/* <OrbitControls enableDamping/> */}
      <Environment preset="sunset" />
      <ScrollControls pages={2} infinite>
        <Suspense>
          <Sky sunPosition={10} />
          <fog attach="fog" color="#fff" near={5} far={20} />
          <Scene />
        </Suspense>
      </ScrollControls>
    </Canvas>
  );
};

export default Experience;
