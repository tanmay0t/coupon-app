'use client';

import { Canvas, useFrame } from '@react-three/fiber';
import { Float, MeshDistortMaterial, Points, PointMaterial } from '@react-three/drei';
import { motion, useScroll, useTransform } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useEffect, useMemo, useRef, useState } from 'react';

gsap.registerPlugin(ScrollTrigger);

const products = [
  { name: 'Neo Sherpa Coat', palette: 'from-royal/60 to-royal/20' },
  { name: 'Auric Drape Blazer', palette: 'from-saffron/60 to-saffron/20' },
  { name: 'Circuit Angrakha Jacket', palette: 'from-purple-500/60 to-blue-500/20' },
];

function SilkParticles() {
  const points = useMemo(() => {
    const p = new Float32Array(2200 * 3);
    for (let i = 0; i < p.length; i += 3) {
      p[i] = (Math.random() - 0.5) * 18;
      p[i + 1] = (Math.random() - 0.5) * 14;
      p[i + 2] = (Math.random() - 0.5) * 12;
    }
    return p;
  }, []);

  return (
    <Points positions={points} stride={3} frustumCulled>
      <PointMaterial transparent color="#b9d2ff" size={0.03} sizeAttenuation depthWrite={false} />
    </Points>
  );
}

function FeatherCore({ pointer }) {
  const ref = useRef(null);

  useFrame(({ clock }) => {
    if (!ref.current) return;
    ref.current.rotation.y = clock.elapsedTime * 0.5 + pointer.current.x * 0.35;
    ref.current.rotation.x = pointer.current.y * 0.2;
  });

  return (
    <Float speed={1.8} rotationIntensity={1.2} floatIntensity={1.5}>
      <group ref={ref}>
        <mesh position={[0, 0.1, 0]}>
          <coneGeometry args={[0.42, 2.8, 64, 1, true]} />
          <MeshDistortMaterial color="#2f5cff" distort={0.45} speed={1.4} roughness={0.1} metalness={0.9} />
        </mesh>
        <mesh position={[0, 0.3, 0.1]}>
          <sphereGeometry args={[0.35, 64, 64]} />
          <meshPhysicalMaterial color="#ff8f1f" transmission={0.6} thickness={0.5} iridescence={1} />
        </mesh>
      </group>
    </Float>
  );
}

function Scene() {
  const pointer = useRef({ x: 0, y: 0 });
  const lightRef = useRef(null);

  useFrame(() => {
    if (lightRef.current) {
      lightRef.current.position.x = pointer.current.x * 4;
      lightRef.current.position.y = pointer.current.y * 3;
    }
  });

  return (
    <div className="fixed inset-0 -z-10">
      <Canvas
        dpr={[1, 1.5]}
        camera={{ position: [0, 0, 4.5], fov: 45 }}
        onPointerMove={(event) => {
          pointer.current = { x: event.pointer.x, y: event.pointer.y };
        }}
      >
        <ambientLight intensity={0.6} />
        <directionalLight ref={lightRef} position={[2, 2, 2]} intensity={1.8} color="#1b48ff" />
        <pointLight position={[-2, -1, 2]} intensity={2} color="#ff8f1f" />
        <SilkParticles />
        <FeatherCore pointer={pointer} />
      </Canvas>
    </div>
  );
}

function CustomCursor() {
  const [hovered, setHovered] = useState(false);
  const [position, setPosition] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const onMove = (event) => setPosition({ x: event.clientX, y: event.clientY });
    const onEnter = () => setHovered(true);
    const onLeave = () => setHovered(false);
    const interactive = document.querySelectorAll('button, a, [data-hover]');

    window.addEventListener('mousemove', onMove);
    interactive.forEach((el) => {
      el.addEventListener('mouseenter', onEnter);
      el.addEventListener('mouseleave', onLeave);
    });

    return () => {
      window.removeEventListener('mousemove', onMove);
      interactive.forEach((el) => {
        el.removeEventListener('mouseenter', onEnter);
        el.removeEventListener('mouseleave', onLeave);
      });
    };
  }, []);

  return <div className={`cursor-ring ${hovered ? 'eye' : ''}`} style={{ left: position.x, top: position.y }} aria-hidden />;
}

function ProductTwin({ name, palette }) {
  return (
    <motion.div
      className="glass group relative overflow-hidden rounded-3xl p-6"
      data-hover
      whileInView={{ rotateY: [12, -12, 12] }}
      transition={{ duration: 8, repeat: Number.POSITIVE_INFINITY, ease: 'linear' }}
      viewport={{ once: false, amount: 0.4 }}
    >
      <div className="absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100" style={{ backgroundImage: 'radial-gradient(circle at 50% 50%, rgba(255,255,255,.35), transparent 32%)' }} />
      <motion.div className={`h-56 rounded-2xl bg-gradient-to-br ${palette} shadow-glow`} whileHover={{ scale: 1.04 }} />
      <h3 className="mt-5 font-serifDisplay text-2xl">{name}</h3>
      <p className="mt-2 text-sm text-white/75">Digital twin mannequin • adaptive silk weave zoom on hover</p>
    </motion.div>
  );
}

export function ImmersiveShowcase() {
  const container = useRef(null);
  const { scrollYProgress } = useScroll();
  const layerOne = useTransform(scrollYProgress, [0, 1], ['0%', '-35%']);
  const layerTwo = useTransform(scrollYProgress, [0, 1], ['0%', '-55%']);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.story-panel',
        { opacity: 0, y: 80 },
        {
          opacity: 1,
          y: 0,
          duration: 1,
          stagger: 0.16,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: '.story-root',
            start: 'top 65%',
          },
        },
      );
    }, container);

    return () => ctx.revert();
  }, []);

  return (
    <main ref={container} className="noise relative">
      <Scene />
      <CustomCursor />

      <header className="mx-auto flex w-full max-w-6xl items-center justify-between px-6 py-8">
        <div className="glass rounded-full px-5 py-2 text-sm">MIO • Mini India Origin</div>
        <nav className="glass flex gap-4 rounded-full px-4 py-2 text-xs uppercase tracking-[0.2em]">
          <a href="#story" data-hover>Story</a>
          <a href="#collection" data-hover>Collection</a>
          <a href="#contact" data-hover>Contact</a>
        </nav>
      </header>

      <section className="relative mx-auto flex min-h-[85vh] max-w-6xl flex-col justify-center px-6 py-20">
        <motion.h1 style={{ y: layerOne }} className="font-serifDisplay text-6xl leading-[0.95] md:text-8xl">
          MINI INDIA
        </motion.h1>
        <motion.h1 style={{ y: layerTwo }} className="font-serifDisplay text-6xl leading-[0.95] text-royal md:text-8xl">
          ORIGIN
        </motion.h1>
        <p className="story-panel mt-10 max-w-xl text-lg text-white/80">
          Cyber-ethnic silhouettes for the new couture era — metallic cuts, engineered drapes, and luminous textures inspired by the peacock eye.
        </p>
        <button className="story-panel glass mt-8 w-fit rounded-full px-8 py-3 text-sm uppercase tracking-[0.2em]" data-hover>
          Enter The Runway
        </button>
      </section>

      <section id="story" className="story-root mx-auto max-w-6xl px-6 py-16">
        <div className="grid gap-6 md:grid-cols-3">
          {['Adaptive Drapery', 'Luminous Threadwork', 'Fluid Kinetics'].map((item) => (
            <article key={item} className="story-panel glass rounded-3xl p-6">
              <h2 className="font-serifDisplay text-2xl">{item}</h2>
              <p className="mt-2 text-sm text-white/75">Smooth inertia transitions, responsive depth layers, and high-energy royal/saffron lighting.</p>
            </article>
          ))}
        </div>
      </section>

      <section id="collection" className="mx-auto max-w-6xl px-6 py-16">
        <h2 className="font-serifDisplay text-4xl">3D Fusion Collection</h2>
        <div className="mt-8 grid gap-6 md:grid-cols-3">
          {products.map((product) => (
            <ProductTwin key={product.name} {...product} />
          ))}
        </div>
      </section>

      <footer id="contact" className="mx-auto max-w-6xl px-6 py-20">
        <div className="glass rounded-3xl p-8 text-center">
          <p className="text-sm uppercase tracking-[0.3em] text-white/70">MIO Atelier Interface</p>
          <p className="mt-3 font-serifDisplay text-3xl">Designed for immersive modern Indian fusion wear.</p>
        </div>
      </footer>
    </main>
  );
}
