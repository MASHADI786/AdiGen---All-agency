
import React, { useRef, useMemo } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { Float, Instance, Instances, PerspectiveCamera } from '@react-three/drei';
import * as THREE from 'three';

interface GlobalSceneProps {
  sectionIndex: number;
}

// CameraRig Component to handle the Cinematic Script
const CameraRig: React.FC<{ sectionIndex: number }> = ({ sectionIndex }) => {
  const { camera } = useThree();
  const vec = new THREE.Vector3();

  useFrame((state) => {
    // Sequence 1: Hero (Index 0) - Side Face / Oblique
    // Position: High right angle
    // Target: Center
    if (sectionIndex === 0) {
      state.camera.position.lerp(vec.set(5, 2, 8), 0.02);
      state.camera.lookAt(0, 0, 0);
    }
    
    // Sequence 2: Work (Index 1) - Frontal / Flat
    // Triggered when scrolling to Work
    // Dolly Pan to direct view
    else if (sectionIndex === 1) {
      state.camera.position.lerp(vec.set(0, 0, 7), 0.03);
      state.camera.lookAt(0, 0, 0);
    }
    
    // Sequence 3: Configurator (Index 2) - Push In / Zoom
    // Focus on data
    else if (sectionIndex === 2) {
      state.camera.position.lerp(vec.set(2, 0, 3.5), 0.04); // Close up, slightly offset
      state.camera.lookAt(1, 0, 0);
    }
    
    // Sequence 5: Process/About (Index 3) - Pull Back / Wide
    // "God Mode" view
    else if (sectionIndex >= 3) {
      state.camera.position.lerp(vec.set(0, 5, 12), 0.02);
      state.camera.lookAt(0, 0, 0);
    }
  });

  return null;
};

// The Rig is a collection of geometries that changes shape based on section
const TheRig: React.FC<{ sectionIndex: number }> = ({ sectionIndex }) => {
  const meshRef = useRef<THREE.Group>(null);
  
  // Generate random positions for the exploded state
  const count = 40;
  const explodePositions = useMemo(() => {
    const pos = [];
    for (let i = 0; i < count; i++) {
      pos.push(new THREE.Vector3(
        (Math.random() - 0.5) * 15,
        (Math.random() - 0.5) * 10,
        (Math.random() - 0.5) * 5
      ));
    }
    return pos;
  }, []);

  // Base positions (Sphere shape)
  const spherePositions = useMemo(() => {
    const pos = [];
    const phi = Math.PI * (3 - Math.sqrt(5)); 
    for (let i = 0; i < count; i++) {
        const y = 1 - (i / (count - 1)) * 2;
        const radius = Math.sqrt(1 - y * y);
        const theta = phi * i;
        const x = Math.cos(theta) * radius;
        const z = Math.sin(theta) * radius;
        pos.push(new THREE.Vector3(x * 2, y * 2, z * 2));
    }
    return pos;
  }, []);

  useFrame((state) => {
    if (!meshRef.current) return;

    const t = state.clock.getElapsedTime();
    const group = meshRef.current;

    // Rotation Logic
    // Hero: Slow idle
    if (sectionIndex === 0) {
        group.rotation.x = THREE.MathUtils.lerp(group.rotation.x, Math.sin(t * 0.1) * 0.2, 0.05);
        group.rotation.y = THREE.MathUtils.lerp(group.rotation.y, t * 0.1, 0.05);
    } 
    // Work: Controlled rotation
    else if (sectionIndex === 1) {
        group.rotation.x = THREE.MathUtils.lerp(group.rotation.x, t * 0.2, 0.05);
        group.rotation.y = THREE.MathUtils.lerp(group.rotation.y, t * 0.5, 0.05);
    } 
    // Services: Disassembled
    else if (sectionIndex === 2) {
         // Slow float
         group.rotation.x = THREE.MathUtils.lerp(group.rotation.x, 0.2, 0.05);
         group.rotation.y = THREE.MathUtils.lerp(group.rotation.y, t * 0.05, 0.05);
    }
    // Process: Stabilized
    else {
        group.rotation.x = THREE.MathUtils.lerp(group.rotation.x, 0, 0.05);
        group.rotation.y = THREE.MathUtils.lerp(group.rotation.y, t * 0.05, 0.05);
    }

    // Morphing Logic for Children
    group.children.forEach((child, i) => {
        let targetPos = new THREE.Vector3();
        let targetScale = 1;

        if (sectionIndex === 0) {
            // Sphere
            targetPos.copy(spherePositions[i]);
            targetScale = 1 + Math.sin(t * 2 + i) * 0.1;
        } else if (sectionIndex === 1) {
            // Ring/Flow
            const angle = (i / count) * Math.PI * 2;
            targetPos.set(
                Math.cos(angle + t) * 4,
                Math.sin(angle * 2 + t) * 1,
                Math.sin(angle + t) * 4
            );
            targetScale = 0.5;
        } else if (sectionIndex === 2) {
             // Configurator: EXPLODED
            targetPos.copy(explodePositions[i]);
            targetScale = 1.5;
        } else {
             // Process: Breathing Network
            targetPos.copy(spherePositions[i]).multiplyScalar(1.5 + Math.sin(t) * 0.2);
            targetScale = 1;
        }

        child.position.lerp(targetPos, 0.05);
        child.scale.setScalar(THREE.MathUtils.lerp(child.scale.x, targetScale, 0.1));
        
        const mesh = child as THREE.Mesh;
        const material = mesh.material as THREE.MeshStandardMaterial;
        
        if (material) {
             const targetColor = new THREE.Color();
             if (sectionIndex === 0) targetColor.set('#ff00ff'); // Magenta
             if (sectionIndex === 1) targetColor.set('#00f0ff'); // Cyan
             if (sectionIndex === 2) {
                 // Multi color for exploded parts
                if (i % 3 === 0) targetColor.set('#ff00ff');
                else if (i % 3 === 1) targetColor.set('#00f0ff');
                else targetColor.set('#ccff00');
             }
             if (sectionIndex === 3) targetColor.set('#ccff00'); // Green
             
             material.color.lerp(targetColor, 0.05);
             material.emissive.lerp(targetColor, 0.05);
        }
    });
  });

  return (
    <group ref={meshRef}>
      {spherePositions.map((_, i) => (
        <mesh key={i}>
           <boxGeometry args={[0.4, 0.4, 0.4]} />
           <meshStandardMaterial 
             transparent 
             opacity={0.9} 
             roughness={0.2} 
             metalness={0.8} 
             emissiveIntensity={0.5}
           />
        </mesh>
      ))}
    </group>
  );
};

export const Hero3D: React.FC<GlobalSceneProps> = ({ sectionIndex }) => {
  return (
    <div className="fixed top-0 left-0 w-full h-full z-0 pointer-events-none">
      <Canvas>
        <CameraRig sectionIndex={sectionIndex} />
        <ambientLight intensity={0.2} />
        <pointLight position={[10, 10, 10]} intensity={1} />
        <pointLight position={[-10, -10, -5]} intensity={0.5} color="blue" />
        
        {/* Fog for depth */}
        <fog attach="fog" args={['#050505', 5, 25]} />

        <Float speed={2} rotationIntensity={0.5} floatIntensity={0.5}>
            <TheRig sectionIndex={sectionIndex} />
        </Float>
        
        {/* Particle Dust */}
        <Instances range={150}>
            <boxGeometry args={[0.02, 0.02, 0.02]} />
            <meshBasicMaterial color="#666" />
            {Array.from({ length: 150 }).map((_, i) => (
                <Instance 
                    key={i} 
                    position={[
                        (Math.random() - 0.5) * 25, 
                        (Math.random() - 0.5) * 25, 
                        (Math.random() - 0.5) * 15
                    ]} 
                />
            ))}
        </Instances>
      </Canvas>
      
      {/* Vignette Overlay */}
      <div className="absolute inset-0 bg-radial-gradient pointer-events-none opacity-50" />
    </div>
  );
};
