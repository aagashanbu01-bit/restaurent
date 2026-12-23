"use client";

import React, { Component, Suspense, useEffect, useMemo, useRef, useState } from "react";
import { Canvas, useFrame, useLoader } from "@react-three/fiber";
import { ContactShadows, Environment, Lightformer } from "@react-three/drei";
import * as THREE from "three";
import Image from "next/image";

/** Error boundary so WebGL errors never crash the page */
class CanvasErrorBoundary extends Component<
  { fallback: React.ReactNode; children: React.ReactNode },
  { hasError: boolean }
> {
  constructor(props: { fallback: React.ReactNode; children: React.ReactNode }) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  componentDidCatch() {
    // Fallback rendered cleanly
  }

  render() {
    if (this.state.hasError) return this.props.fallback;
    return this.props.children;
  }
}

/** Generate subtle procedural radial grain normal/bump texture for matte stoneware */
function createStonewareBumpTexture(): THREE.CanvasTexture | null {
  if (typeof document === "undefined") return null;
  const size = 256;
  const canvas = document.createElement("canvas");
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext("2d");
  if (!ctx) return null;

  ctx.fillStyle = "#808080";
  ctx.fillRect(0, 0, size, size);
  const imgData = ctx.getImageData(0, 0, size, size);
  const data = imgData.data;

  // Deterministic pseudo-random ceramic grain speckles + slight horizontal wheel rings
  let seed = 42;
  const rand = () => {
    seed = (seed * 16807) % 2147483647;
    return (seed - 1) / 2147483646;
  };

  for (let y = 0; y < size; y++) {
    const ring = Math.sin(y * 0.42) * 8;
    for (let x = 0; x < size; x++) {
      const idx = (y * size + x) * 4;
      const noise = (rand() - 0.5) * 32;
      const v = Math.max(0, Math.min(255, 128 + ring + noise));
      data[idx] = v;
      data[idx + 1] = v;
      data[idx + 2] = v;
      data[idx + 3] = 255;
    }
  }
  ctx.putImageData(imgData, 0, 0);
  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(3, 1.5);
  return tex;
}

/** Generate soft circular sprite texture for floating spice/ember dust */
function createGlowSpriteTexture(): THREE.CanvasTexture | null {
  if (typeof document === "undefined") return null;
  const size = 64;
  const canvas = document.createElement("canvas");
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext("2d");
  if (!ctx) return null;

  const grad = ctx.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2);
  grad.addColorStop(0, "rgba(255, 224, 168, 1)");
  grad.addColorStop(0.35, "rgba(217, 145, 58, 0.7)");
  grad.addColorStop(0.75, "rgba(217, 119, 36, 0.14)");
  grad.addColorStop(1, "rgba(0, 0, 0, 0)");
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, size, size);
  return new THREE.CanvasTexture(canvas);
}

/** Derive a bump map from the biriyani photograph luminance so grains catch 3D light */
function createBiryaniBumpFromImage(image: HTMLImageElement): THREE.CanvasTexture | null {
  if (typeof document === "undefined" || !image) return null;
  const size = 512;
  const canvas = document.createElement("canvas");
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext("2d");
  if (!ctx) return null;
  ctx.drawImage(image, 0, 0, size, size);
  const img = ctx.getImageData(0, 0, size, size);
  const d = img.data;
  for (let i = 0; i < d.length; i += 4) {
    const lum = 0.299 * d[i] + 0.587 * d[i + 1] + 0.114 * d[i + 2];
    const contrast = Math.max(0, Math.min(255, (lum - 90) * 1.45 + 120));
    d[i] = contrast;
    d[i + 1] = contrast;
    d[i + 2] = contrast;
  }
  ctx.putImageData(img, 0, 0);
  const tex = new THREE.CanvasTexture(canvas);
  tex.anisotropy = 4;
  return tex;
}

/** Create organic steam wisp texture */
function createSteamTexture(): THREE.CanvasTexture | null {
  if (typeof document === "undefined") return null;
  const size = 256;
  const canvas = document.createElement("canvas");
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext("2d");
  if (!ctx) return null;

  ctx.clearRect(0, 0, size, size);
  const g1 = ctx.createRadialGradient(size * 0.5, size * 0.58, 8, size * 0.5, size * 0.52, size * 0.44);
  g1.addColorStop(0, "rgba(248, 232, 210, 0.22)");
  g1.addColorStop(0.5, "rgba(214, 163, 77, 0.08)");
  g1.addColorStop(1, "rgba(255, 255, 255, 0)");
  ctx.fillStyle = g1;
  ctx.fillRect(0, 0, size, size);
  return new THREE.CanvasTexture(canvas);
}

/** Subtle rising aroma/steam wisps above the platter */
function SteamWisps() {
  const refs = useRef<(THREE.Mesh | null)[]>([]);
  const steamTex = useMemo(() => createSteamTexture(), []);

  useEffect(() => {
    return () => {
      steamTex?.dispose();
    };
  }, [steamTex]);

  const wisps = useMemo(
    () => [
      { x: -0.42, z: -0.15, speed: 0.24, phase: 0.0, scale: 1.55 },
      { x: 0.28, z: 0.1, speed: 0.2, phase: 1.7, scale: 1.85 },
      { x: 0.02, z: -0.35, speed: 0.27, phase: 3.1, scale: 1.4 },
      { x: -0.18, z: 0.35, speed: 0.22, phase: 4.5, scale: 1.65 },
    ],
    []
  );

  useFrame(({ clock }) => {
    const t = clock.getElapsedTime();
    wisps.forEach((w, i) => {
      const mesh = refs.current[i];
      if (!mesh) return;
      const cycle = ((t * w.speed + w.phase) % 1);
      mesh.position.set(
        w.x + Math.sin(t * 0.45 + w.phase) * 0.18,
        0.55 + cycle * 1.9,
        w.z + Math.cos(t * 0.35 + w.phase) * 0.12
      );
      const s = w.scale * (0.65 + cycle * 0.65);
      mesh.scale.set(s, s * 1.25, 1);
      const mat = mesh.material as THREE.MeshBasicMaterial;
      mat.opacity = Math.sin(cycle * Math.PI) * 0.22;
    });
  });

  if (!steamTex) return null;

  return (
    <group>
      {wisps.map((_, idx) => (
        <mesh
          key={idx}
          ref={(el) => {
            refs.current[idx] = el;
          }}
        >
          <planeGeometry args={[1, 1]} />
          <meshBasicMaterial
            map={steamTex}
            transparent
            opacity={0.18}
            depthWrite={false}
            blending={THREE.AdditiveBlending}
            side={THREE.DoubleSide}
          />
        </mesh>
      ))}
    </group>
  );
}

/** Floating spice & golden saffron particles orbiting softly around the platter */
function FloatingSpiceParticles({ count = 64 }: { count?: number }) {
  const pointsRef = useRef<THREE.Points>(null);
  const sprite = useMemo(() => createGlowSpriteTexture(), []);

  const { positions, speeds, phases, baseRadii, baseHeights } = useMemo(() => {
    const pos = new Float32Array(count * 3);
    const spd = new Float32Array(count);
    const ph = new Float32Array(count);
    const rad = new Float32Array(count);
    const h = new Float32Array(count);

    let s = 1337;
    const rand = () => {
      s = (s * 48271) % 2147483647;
      return (s - 1) / 2147483646;
    };

    for (let i = 0; i < count; i++) {
      const angle = rand() * Math.PI * 2;
      const r = 1.65 + rand() * 1.95;
      const y = -0.3 + rand() * 2.55;
      pos[i * 3] = Math.cos(angle) * r;
      pos[i * 3 + 1] = y;
      pos[i * 3 + 2] = Math.sin(angle) * r;
      spd[i] = 0.08 + rand() * 0.14;
      ph[i] = angle;
      rad[i] = r;
      h[i] = y;
    }
    return {
      positions: pos,
      speeds: spd,
      phases: ph,
      baseRadii: rad,
      baseHeights: h,
    };
  }, [count]);

  useEffect(() => {
    return () => {
      sprite?.dispose();
    };
  }, [sprite]);

  useFrame(({ clock }) => {
    const pts = pointsRef.current;
    if (!pts) return;
    const attr = pts.geometry.attributes.position as THREE.BufferAttribute;
    const t = clock.getElapsedTime();

    for (let i = 0; i < count; i++) {
      const angle = phases[i] + t * speeds[i] * 0.55;
      const r = baseRadii[i] + Math.sin(t * 0.6 + phases[i]) * 0.12;
      const y = baseHeights[i] + Math.sin(t * speeds[i] * 4 + phases[i]) * 0.16;
      attr.setXYZ(i, Math.cos(angle) * r, y, Math.sin(angle) * r);
    }
    attr.needsUpdate = true;
  });

  if (!sprite) return null;

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          args={[positions, 3]}
        />
      </bufferGeometry>
      <pointsMaterial
        map={sprite}
        size={0.11}
        transparent
        opacity={0.78}
        depthWrite={false}
        blending={THREE.AdditiveBlending}
        sizeAttenuation
        color="#f6c478"
      />
    </points>
  );
}

/** Main photorealistic 3D Biryani Handi / Artisan Ceramic Platter */
function BiryaniPlatterModel() {
  const rootRef = useRef<THREE.Group>(null);
  const spinRef = useRef<THREE.Group>(null);
  const entrance = useRef(0);

  const colorMap = useLoader(THREE.TextureLoader, "/textures/biriyani-topdown.jpg");
  const bumpMap = useMemo(
    () => createBiryaniBumpFromImage(colorMap.image as HTMLImageElement),
    [colorMap]
  );
  const stonewareBump = useMemo(() => createStonewareBumpTexture(), []);

  useEffect(() => {
    colorMap.colorSpace = THREE.SRGBColorSpace;
    colorMap.anisotropy = 8;
    colorMap.needsUpdate = true;
    return () => {
      bumpMap?.dispose();
      stonewareBump?.dispose();
    };
  }, [colorMap, bumpMap, stonewareBump]);

  // Hand-turned matte black stoneware platter profile via LatheGeometry
  const platterGeometry = useMemo(() => {
    const pts = [
      new THREE.Vector2(0.0, -0.44),
      new THREE.Vector2(1.22, -0.44),
      new THREE.Vector2(1.3, -0.37),
      new THREE.Vector2(1.42, -0.35),
      new THREE.Vector2(1.88, -0.18),
      new THREE.Vector2(2.26, 0.14),
      new THREE.Vector2(2.38, 0.34),
      new THREE.Vector2(2.33, 0.41),
      new THREE.Vector2(2.21, 0.38),
      new THREE.Vector2(2.08, 0.2),
      new THREE.Vector2(1.76, -0.05),
      new THREE.Vector2(0.0, -0.1),
    ];
    return new THREE.LatheGeometry(pts, 72);
  }, []);

  // Subtle rounded biriyani mound mapped strictly overhead to the circular top-down photo
  const foodMoundGeometry = useMemo(() => {
    const geo = new THREE.PlaneGeometry(4.12, 4.12, 72, 72);
    geo.rotateX(-Math.PI / 2);

    const pos = geo.attributes.position as THREE.BufferAttribute;
    const uv = geo.attributes.uv as THREE.BufferAttribute;
    const maxR = 2.04;

    for (let i = 0; i < pos.count; i++) {
      const x = pos.getX(i);
      const z = pos.getZ(i);
      const r = Math.sqrt(x * x + z * z);

      // Clamp vertices cleanly to a circle
      let cx = x;
      let cz = z;
      let nr = r / maxR;
      if (r > maxR) {
        cx = (x / r) * maxR;
        cz = (z / r) * maxR;
        nr = 1;
      }

      // Organic heaped dome curve + subtle gentle wave for realistic rice mounding
      const dome = Math.cos(Math.min(nr, 1) * (Math.PI / 2)) ** 0.72 * 0.46;
      const undulation =
        (Math.sin(cx * 3.1) * Math.cos(cz * 2.8) * 0.032 +
          Math.sin(cx * 6.4 + cz * 4.5) * 0.015) *
        (1 - nr * 0.7);
      pos.setXYZ(i, cx, dome + undulation + 0.02, cz);

      // Map UVs cleanly inside the centered circular food portion of the 1:1 image (~87% diameter)
      const u = 0.5 + (cx / maxR) * 0.422;
      const v = 0.5 - (cz / maxR) * 0.422;
      uv.setXY(i, u, v);
    }

    geo.computeVertexNormals();
    return geo;
  }, []);

  useEffect(() => {
    return () => {
      platterGeometry.dispose();
      foodMoundGeometry.dispose();
    };
  }, [platterGeometry, foodMoundGeometry]);

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05);
    if (entrance.current < 1) {
      entrance.current = Math.min(1, entrance.current + dt * 0.95);
    }
    const eased = 1 - Math.pow(1 - entrance.current, 3);

    if (rootRef.current) {
      // Elegant subtle mouse-based parallax tilt
      const targetRotX = 0.36 + state.pointer.y * 0.11;
      const targetRotZ = -state.pointer.x * 0.09;
      rootRef.current.rotation.x = THREE.MathUtils.lerp(
        rootRef.current.rotation.x,
        targetRotX,
        0.045
      );
      rootRef.current.rotation.z = THREE.MathUtils.lerp(
        rootRef.current.rotation.z,
        targetRotZ,
        0.045
      );
      const bob = Math.sin(state.clock.elapsedTime * 0.65) * 0.055;
      rootRef.current.position.y = bob - (1 - eased) * 0.55;
      const scale = 0.86 + eased * 0.14;
      rootRef.current.scale.setScalar(scale);
    }

    if (spinRef.current) {
      spinRef.current.rotation.y += dt * 0.13;
    }
  });

  return (
    <group ref={rootRef} position={[0, 0, 0]} rotation={[0.36, 0, 0]}>
      <group ref={spinRef}>
        {/* Artisan matte black ceramic platter */}
        <mesh geometry={platterGeometry} castShadow receiveShadow>
          <meshStandardMaterial
            color="#1c1a18"
            roughness={0.78}
            metalness={0.16}
            bumpMap={stonewareBump ?? undefined}
            bumpScale={0.018}
          />
        </mesh>

        {/* Warm hammered brass/copper rim ring accent */}
        <mesh position={[0, 0.36, 0]} rotation={[Math.PI / 2, 0, 0]}>
          <torusGeometry args={[2.32, 0.036, 18, 96]} />
          <meshStandardMaterial
            color="#d6a34d"
            metalness={0.92}
            roughness={0.24}
          />
        </mesh>

        {/* Subtle lower brass foot accent */}
        <mesh position={[0, -0.37, 0]} rotation={[Math.PI / 2, 0, 0]}>
          <torusGeometry args={[1.3, 0.022, 12, 64]} />
          <meshStandardMaterial
            color="#9e6d30"
            metalness={0.85}
            roughness={0.34}
          />
        </mesh>

        {/* Photorealistic 3D sculpted biriyani mound — matte rice roughness avoids blown highlights */}
        <mesh geometry={foodMoundGeometry} castShadow receiveShadow>
          <meshStandardMaterial
            map={colorMap}
            bumpMap={bumpMap ?? undefined}
            bumpScale={0.036}
            roughness={0.78}
            metalness={0.02}
          />
        </mesh>
      </group>

      {/* Delicate rising aroma steam wisps */}
      <SteamWisps />

      {/* Warm subtle orbiting golden ember dust */}
      <FloatingSpiceParticles count={48} />
    </group>
  );
}

/** Graceful photographic depth fallback for mobile, reduced-motion, or WebGL unavailability */
function HeroPhotoFallback() {
  return (
    <div className="relative w-full h-full flex items-center justify-center">
      {/* Subtle warm radial glow behind the platter */}
      <div
        aria-hidden="true"
        className="absolute w-[82%] aspect-square rounded-full bg-[radial-gradient(circle,rgba(217,119,36,0.28)_0%,rgba(214,163,77,0.08)_45%,transparent_72%)] blur-2xl"
      />
      <div className="relative w-[92%] max-w-[540px] aspect-[4/3] sm:aspect-square rounded-full overflow-hidden border border-[#D6A34D]/25 shadow-[0_32px_90px_rgba(0,0,0,0.85)]">
        <Image
          src="/images/hero-biriyani.jpg"
          alt="Signature saffron dum biriyani platter from Salem VS Biriyani"
          fill
          priority
          sizes="(max-width: 768px) 92vw, 540px"
          className="object-cover scale-[1.08] transition-transform duration-1000"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_45%,rgba(16,16,15,0.58)_100%)]"
        />
      </div>
    </div>
  );
}

export default function Hero3D() {
  const [canRender3D, setCanRender3D] = useState<boolean | null>(null);
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    const mqReduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    const mqMobile = window.matchMedia("(max-width: 767px)");

    const evaluate = () => {
      if (mqReduced.matches || mqMobile.matches) {
        setCanRender3D(false);
        return;
      }
      try {
        const canvas = document.createElement("canvas");
        const gl =
          canvas.getContext("webgl2") ||
          canvas.getContext("webgl") ||
          canvas.getContext("experimental-webgl");
        setCanRender3D(Boolean(gl));
      } catch {
        setCanRender3D(false);
      }
    };

    evaluate();
    mqReduced.addEventListener("change", evaluate);
    mqMobile.addEventListener("change", evaluate);
    return () => {
      mqReduced.removeEventListener("change", evaluate);
      mqMobile.removeEventListener("change", evaluate);
    };
  }, []);

  if (canRender3D === null) {
    return (
      <div className="w-full h-full flex items-center justify-center">
        <div className="w-56 h-56 rounded-full border border-[#D6A34D]/20 animate-pulse bg-[radial-gradient(circle,rgba(217,119,36,0.12)_0%,transparent_70%)]" />
      </div>
    );
  }

  if (!canRender3D) {
    return <HeroPhotoFallback />;
  }

  return (
    <CanvasErrorBoundary fallback={<HeroPhotoFallback />}>
      <div
        className={`relative w-full h-full transition-opacity duration-700 [mask-image:radial-gradient(ellipse_at_center,black_58%,transparent_94%)] [-webkit-mask-image:radial-gradient(ellipse_at_center,black_58%,transparent_94%)] ${
          isLoaded ? "opacity-100" : "opacity-0"
        }`}
      >
        <Canvas
          shadows
          dpr={[1, 1.75]}
          camera={{ position: [0, 3.05, 7.25], fov: 34, near: 0.1, far: 40 }}
          gl={{
            antialias: true,
            alpha: true,
            powerPreference: "high-performance",
            toneMapping: THREE.ACESFilmicToneMapping,
            toneMappingExposure: 0.94,
          }}
          onCreated={() => setIsLoaded(true)}
          aria-label="Interactive 3D biriyani platter presentation"
        >
          {/* Ambient & chiaroscuro warm culinary lighting */}
          <ambientLight intensity={0.22} color="#f5e7d2" />
          <directionalLight
            position={[4.8, 6.2, 3.8]}
            intensity={1.75}
            color="#ffca8a"
            castShadow
            shadow-mapSize={[1024, 1024]}
            shadow-bias={-0.0004}
          />
          <directionalLight
            position={[-4.5, 3.2, -3.5]}
            intensity={1.25}
            color="#d6a34d"
          />
          <pointLight
            position={[0.4, 2.8, 1.8]}
            intensity={0.75}
            distance={8}
            color="#ffa24c"
          />
          <pointLight
            position={[-2.5, -0.5, 2.2]}
            intensity={0.4}
            distance={7}
            color="#8e8275"
          />

          {/* Procedural environment reflections (zero external network fetches) */}
          <Environment resolution={256} frames={1}>
            <Lightformer
              form="ring"
              intensity={2.1}
              color="#ffd299"
              position={[0, 6, 1]}
              rotation={[Math.PI / 2, 0, 0]}
              scale={6}
            />
            <Lightformer
              form="rect"
              intensity={1.4}
              color="#d97724"
              position={[6, 2, -2]}
              rotation={[0, -Math.PI / 2, 0]}
              scale={[8, 4, 1]}
            />
            <Lightformer
              form="rect"
              intensity={0.7}
              color="#f8f2e9"
              position={[-6, 3, 2]}
              rotation={[0, Math.PI / 2, 0]}
              scale={[6, 3, 1]}
            />
          </Environment>

          <Suspense fallback={null}>
            <BiryaniPlatterModel />
            <ContactShadows
              position={[0, -1.25, 0]}
              opacity={0.55}
              scale={8.5}
              blur={2.6}
              far={4}
              color="#050403"
            />
          </Suspense>
        </Canvas>
      </div>
      {!isLoaded && (
        <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
          <div className="w-60 h-60 rounded-full border border-[#D6A34D]/25 animate-pulse bg-[radial-gradient(circle,rgba(217,119,36,0.12)_0%,transparent_70%)]" />
        </div>
      )}
    </CanvasErrorBoundary>
  );
}
