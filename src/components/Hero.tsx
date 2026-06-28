import { useEffect, useState, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { OrbitControls, Float } from "@react-three/drei";
import { motion } from "framer-motion";
import * as THREE from "three";
import { useTheme } from "@/contexts/ThemeContext";

function detectWebGL(): boolean {
  try {
    const canvas = document.createElement("canvas");
    const ctx =
      canvas.getContext("webgl2") ||
      canvas.getContext("webgl") ||
      canvas.getContext("experimental-webgl");
    return !!ctx;
  } catch {
    return false;
  }
}

function IcosahedronShape() {
  const meshRef = useRef<THREE.Mesh>(null);
  const { theme } = useTheme();

  const primaryColor = theme === "dark" ? "#00ffff" : "#009999";
  const emissiveColor = theme === "dark" ? "#00aaaa" : "#005555";

  useFrame((_state, delta) => {
    if (meshRef.current) {
      meshRef.current.rotation.x += delta * 0.2;
      meshRef.current.rotation.y += delta * 0.3;
    }
  });

  return (
    <Float speed={2} rotationIntensity={0.5} floatIntensity={1}>
      <mesh ref={meshRef} castShadow receiveShadow>
        <icosahedronGeometry args={[2, 0]} />
        <meshPhysicalMaterial
          color={primaryColor}
          emissive={emissiveColor}
          emissiveIntensity={0.5}
          metalness={0.8}
          roughness={0.2}
          wireframe={true}
        />
      </mesh>
    </Float>
  );
}

function CSSFallbackOrb() {
  return (
    <div className="absolute inset-0 flex items-center justify-end pr-8 md:pr-24 pointer-events-none">
      <div className="relative w-64 h-64 md:w-96 md:h-96 opacity-60">
        <div className="absolute inset-0 rounded-full border border-primary/50 animate-[spin_14s_linear_infinite]" />
        <div className="absolute inset-6 rounded-full border border-primary/35 animate-[spin_9s_linear_infinite_reverse]" />
        <div className="absolute inset-12 rounded-full border border-primary/20 animate-[spin_6s_linear_infinite]" />
        <div className="absolute inset-0 rounded-full bg-primary/5 blur-2xl animate-pulse" />
        <div className="absolute inset-16 rounded-full bg-primary/15 blur-lg animate-[pulse_3s_ease-in-out_infinite]" />
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="w-8 h-8 rounded-full bg-primary/40 blur-sm animate-pulse" />
        </div>
      </div>
    </div>
  );
}

export function Hero() {
  const [taglineIndex, setTaglineIndex] = useState(0);
  const [webglSupported, setWebglSupported] = useState<boolean | null>(null);
  const taglines = ["Building the web", "Crafting experiences", "Shipping products"];

  useEffect(() => {
    setWebglSupported(detectWebGL());
  }, []);

  useEffect(() => {
    const interval = setInterval(() => {
      setTaglineIndex((prev) => (prev + 1) % taglines.length);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section className="relative min-h-screen flex items-center pt-20 overflow-hidden" id="home">
      <div className="absolute inset-0 z-0">
        {webglSupported === true ? (
          <Canvas camera={{ position: [0, 0, 8], fov: 45 }}>
            <ambientLight intensity={0.5} />
            <pointLight position={[10, 10, 10]} intensity={1} />
            <IcosahedronShape />
            <OrbitControls enableZoom={false} autoRotate autoRotateSpeed={1} />
          </Canvas>
        ) : webglSupported === false ? (
          <CSSFallbackOrb />
        ) : null}
      </div>

      <div className="container mx-auto px-6 md:px-12 relative z-10 pointer-events-none">
        <div className="max-w-3xl">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <h2 className="text-primary font-mono font-medium mb-4 text-lg md:text-xl tracking-wider">
              Hi, my name is
            </h2>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
          >
            <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold text-foreground mb-4 tracking-tight leading-none">
              Tarek Abdelkarim.
            </h1>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4, ease: "easeOut" }}
          >
            <h3 className="text-3xl md:text-5xl lg:text-6xl font-bold text-muted-foreground mb-6">
             Full-Stack Developer &<br />Building Scalable Web Apps
            </h3>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6, ease: "easeOut" }}
            className="h-12 mb-8"
          >
            <p className="text-xl md:text-2xl text-foreground font-light">
              <span className="text-accent">{"> "}</span>
              <motion.span
                key={taglineIndex}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.5 }}
                className="inline-block"
              >
                {taglines[taglineIndex]}
              </motion.span>
              <span className="animate-pulse ml-1 opacity-50">_</span>
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.8, ease: "easeOut" }}
            className="flex flex-wrap gap-4 pointer-events-auto"
          >
            <a
              href="#projects"
              data-testid="button-view-projects"
              className="px-8 py-4 bg-primary text-primary-foreground font-medium rounded-sm hover:bg-primary/90 transition-colors shadow-[0_0_20px_rgba(0,255,255,0.3)] hover:shadow-[0_0_30px_rgba(0,255,255,0.5)]"
            >
              View Projects
            </a>
            <a
              href="#contact"
              data-testid="button-contact"
              className="px-8 py-4 border border-border text-foreground font-medium rounded-sm hover:bg-secondary transition-colors"
            >
              Contact Me
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
