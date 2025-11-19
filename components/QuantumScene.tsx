
/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
*/

import React, { useRef, useMemo } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, Cloud, Stars, Environment, Fog } from '@react-three/drei';
import * as THREE from 'three';

// Augment JSX namespace for React Three Fiber elements
// We augment both global JSX and React.JSX to ensure compatibility with different TS/React versions
declare global {
  namespace JSX {
    interface IntrinsicElements {
      ambientLight: any;
      pointLight: any;
      directionalLight: any;
      color: any;
      fog: any;
      group: any;
      mesh: any;
      points: any;
      bufferGeometry: any;
      bufferAttribute: any;
      pointsMaterial: any;
      boxGeometry: any;
      planeGeometry: any;
      meshStandardMaterial: any;
    }
  }
}

declare module 'react' {
  namespace JSX {
    interface IntrinsicElements {
      ambientLight: any;
      pointLight: any;
      directionalLight: any;
      color: any;
      fog: any;
      group: any;
      mesh: any;
      points: any;
      bufferGeometry: any;
      bufferAttribute: any;
      pointsMaterial: any;
      boxGeometry: any;
      planeGeometry: any;
      meshStandardMaterial: any;
    }
  }
}

const DustParticles = ({ count = 1000, color = "#888" }) => {
  const mesh = useRef<THREE.Points>(null);
  
  const particles = useMemo(() => {
    const temp = [];
    for (let i = 0; i < count; i++) {
      const x = (Math.random() - 0.5) * 25;
      const y = (Math.random() - 0.5) * 25;
      const z = (Math.random() - 0.5) * 15;
      temp.push(x, y, z);
    }
    return new Float32Array(temp);
  }, [count]);

  useFrame((state) => {
    if (mesh.current) {
       mesh.current.rotation.y = state.clock.getElapsedTime() * 0.02;
       // Gentle drifting vertical motion
       mesh.current.position.y = Math.sin(state.clock.getElapsedTime() * 0.2) * 0.5;
    }
  });

  return (
    <points ref={mesh}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          count={particles.length / 3}
          array={particles}
          itemSize={3}
        />
      </bufferGeometry>
      <pointsMaterial
        size={0.08}
        color={color}
        transparent
        opacity={0.4}
        sizeAttenuation={true}
        depthWrite={false}
        blending={THREE.AdditiveBlending}
      />
    </points>
  );
};

export const AtmosphereScene: React.FC = () => {
  return (
    <div className="absolute inset-0 z-0 opacity-100 pointer-events-none">
      <Canvas camera={{ position: [0, 0, 6], fov: 50 }}>
        {/* Dark, oppressive lighting */}
        <ambientLight intensity={0.4} color="#4a4a4a" />
        {/* Toxic orange point light to simulate sun through smog */}
        <pointLight position={[10, 5, 5]} intensity={2} color="#ea580c" distance={20} decay={2} />
        <pointLight position={[-10, -5, 2]} intensity={1} color="#581c87" distance={20} decay={2} />
        
        {/* Background Color */}
        <color attach="background" args={['#0c0a09']} />
        
        {/* Heavy Fog */}
        <fog attach="fog" args={['#1c1917', 2, 12]} />
        
        <Float speed={0.5} rotationIntensity={0.2} floatIntensity={0.5}>
           {/* More particles for dense pollution */}
           <DustParticles count={3000} color="#a8a29e" /> 
           <DustParticles count={1000} color="#fdba74" /> 
           
           <Cloud opacity={0.3} speed={0.1} width={15} depth={2} segments={10} position={[0, 0, -8]} color="#292524" />
           <Cloud opacity={0.2} speed={0.2} width={10} depth={1} segments={10} position={[4, 2, -5]} color="#44403c" />
        </Float>

      </Canvas>
    </div>
  );
};

const Building = ({ position, args }: { position: [number, number, number], args: [number, number, number] }) => {
    return (
        <mesh position={position}>
            <boxGeometry args={args} />
            <meshStandardMaterial color="#292524" roughness={0.9} metalness={0.2} />
            {/* Windows simulation */}
            <mesh position={[0, 0, args[2]/2 + 0.01]}>
                 <planeGeometry args={[args[0]*0.8, args[1]*0.8]} />
                 <meshStandardMaterial color="#000" emissive="#451a03" emissiveIntensity={2} />
            </mesh>
        </mesh>
    )
}

export const CityScene: React.FC = () => {
  return (
    <div className="w-full h-full absolute inset-0 bg-stone-900">
      <Canvas camera={{ position: [6, 3, 6], fov: 35 }}>
        <ambientLight intensity={0.2} color="#44403c" />
        <directionalLight position={[-5, 10, 5]} intensity={1.5} color="#c2410c" /> {/* Orange sun */}
        
        {/* Dense, close fog for visibility reduction simulation */}
        <fog attach="fog" args={['#292524', 4, 14]} />
        
        <group position={[0, -2, 0]}>
           {/* City Grid - Dark Silhouettes */}
           <Building position={[0, 1, 0]} args={[1, 2, 1]} />
           <Building position={[1.5, 1.5, -1]} args={[1, 3, 1]} />
           <Building position={[-1.2, 0.8, 0.5]} args={[0.8, 1.6, 0.8]} />
           <Building position={[-2, 2, -2]} args={[1.2, 4, 1.2]} />
           <Building position={[2, 0.5, 1.5]} args={[0.8, 1, 0.8]} />
           <Building position={[0.5, 0.6, 2]} args={[0.6, 1.2, 0.6]} />
           
           {/* Floor */}
           <mesh rotation={[-Math.PI/2, 0, 0]} position={[0, 0, 0]}>
               <planeGeometry args={[30, 30]} />
               <meshStandardMaterial color="#1c1917" roughness={1} />
           </mesh>
        </group>

        <Float speed={0.2} rotationIntensity={0.05} floatIntensity={0.1}>
            <DustParticles count={800} color="#fb923c" />
        </Float>
      </Canvas>
    </div>
  );
}
