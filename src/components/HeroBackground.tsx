import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { EffectComposer } from 'three/examples/jsm/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/examples/jsm/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/examples/jsm/postprocessing/UnrealBloomPass.js';
import { OutputPass } from 'three/examples/jsm/postprocessing/OutputPass.js';
import { LightInteractiveHeroCanvas } from './LightInteractiveHeroCanvas';

interface HeroBackgroundProps {
  variant?: 'dark' | 'light';
}

function createRoundedRectShape(size: number, radius: number): THREE.Shape {
  const s = size / 2;
  const r = Math.min(radius, s);
  const shape = new THREE.Shape();
  shape.moveTo(-s + r, -s);
  shape.lineTo(s - r, -s);
  shape.quadraticCurveTo(s, -s, s, -s + r);
  shape.lineTo(s, s - r);
  shape.quadraticCurveTo(s, s, s - r, s);
  shape.lineTo(-s + r, s);
  shape.quadraticCurveTo(-s, s, -s, s - r);
  shape.lineTo(-s, -s + r);
  shape.quadraticCurveTo(-s, -s, -s + r, -s);
  return shape;
}

function makeRadialTexture(innerHex: string, midHex: string): THREE.CanvasTexture {
  const c = document.createElement('canvas');
  c.width = 256;
  c.height = 256;
  const ctx = c.getContext('2d')!;
  const g = ctx.createRadialGradient(128, 128, 4, 128, 128, 128);
  g.addColorStop(0, innerHex);
  g.addColorStop(0.42, midHex);
  g.addColorStop(1, 'rgba(0,0,0,0)');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 256, 256);
  const tex = new THREE.CanvasTexture(c);
  tex.needsUpdate = true;
  return tex;
}

function makeBeamTexture(alphaPeak: number): THREE.CanvasTexture {
  const c = document.createElement('canvas');
  c.width = 256;
  c.height = 64;
  const ctx = c.getContext('2d')!;
  const img = ctx.createImageData(256, 64);
  for (let y = 0; y < 64; y++) {
    const ny = (y / 63) * 2 - 1;
    const cross = Math.exp(-ny * ny * 5.2);
    for (let x = 0; x < 256; x++) {
      const nx = x / 255;
      const along = Math.sin(nx * Math.PI);
      const a = Math.min(1, cross * along * alphaPeak);
      const idx = (y * 256 + x) * 4;
      img.data[idx] = 255;
      img.data[idx + 1] = Math.round(42 + 140 * cross);
      img.data[idx + 2] = Math.round(119 + 95 * cross);
      img.data[idx + 3] = Math.round(a * 255);
    }
  }
  ctx.putImageData(img, 0, 0);
  const tex = new THREE.CanvasTexture(c);
  tex.needsUpdate = true;
  return tex;
}

/**
 * 浅色版专属纯净建筑图纸点阵 + 极淡弥散光晕 + 鼠标跟随聚光显影网格（Vercel / Linear Light 风格）
 */
const LightArchitecturalBackdrop: React.FC = () => {
  const wrapRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const el = wrapRef.current;
    if (!el) return;
    const onMove = (e: PointerEvent) => {
      const rect = el.getBoundingClientRect();
      el.style.setProperty('--mx', `${e.clientX - rect.left}px`);
      el.style.setProperty('--my', `${e.clientY - rect.top}px`);
    };
    window.addEventListener('pointermove', onMove, { passive: true });
    return () => window.removeEventListener('pointermove', onMove);
  }, []);

  return (
    <div
      ref={wrapRef}
      aria-hidden="true"
      className="pointer-events-none absolute left-1/2 -z-10 w-screen -translate-x-1/2 overflow-hidden"
      style={
        {
          top: '-88px',
          height: '560px',
          '--mx': '50%',
          '--my': '38%',
          maskImage: 'linear-gradient(to bottom, black 0%, black 62%, transparent 100%)',
          WebkitMaskImage: 'linear-gradient(to bottom, black 0%, black 62%, transparent 100%)',
        } as React.CSSProperties
      }
    >
      {/* 极淡高调空气感棱镜柔光（不发灰、不脏底色） */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(42% 55% at 72% 28%, rgba(59, 130, 246, 0.08), transparent 70%), radial-gradient(38% 50% at 26% 22%, rgba(99, 102, 241, 0.06), transparent 70%)',
        }}
      />

      {/* 基础精密 24px 细微工程网格线 */}
      <div
        className="absolute inset-0 opacity-65"
        style={{
          backgroundImage:
            'linear-gradient(to right, rgba(15, 23, 42, 0.042) 1px, transparent 1px), linear-gradient(to bottom, rgba(15, 23, 42, 0.042) 1px, transparent 1px)',
          backgroundSize: '32px 32px',
        }}
      />

      {/* 鼠标跟随聚光显影层：指针经过处网格线折射出清透冰蓝光泽 */}
      <div
        className="absolute inset-0"
        style={{
          backgroundImage:
            'linear-gradient(to right, rgba(37, 99, 235, 0.16) 1px, transparent 1px), linear-gradient(to bottom, rgba(37, 99, 235, 0.16) 1px, transparent 1px)',
          backgroundSize: '32px 32px',
          maskImage: 'radial-gradient(320px circle at var(--mx) var(--my), black 0%, transparent 100%)',
          WebkitMaskImage:
            'radial-gradient(320px circle at var(--mx) var(--my), black 0%, transparent 100%)',
        }}
      />
    </div>
  );
};

export const HeroBackground: React.FC<HeroBackgroundProps> = ({ variant = 'dark' }) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    if (variant === 'light') return;
    const canvas = canvasRef.current;
    if (!canvas) return;

    const renderer = new THREE.WebGLRenderer({
      canvas,
      antialias: true,
      alpha: true,
      powerPreference: 'high-performance',
    });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.05;

    const scene = new THREE.Scene();
    scene.background = new THREE.Color('#0b0c0d');

    const camera = new THREE.PerspectiveCamera(34, 16 / 9, 0.1, 100);
    camera.position.set(0, 0, 12);

    const shape = createRoundedRectShape(0.99, 0.14);
    const tileGeo = new THREE.ExtrudeGeometry(shape, {
      depth: 0.08,
      bevelEnabled: true,
      bevelThickness: 0.018,
      bevelSize: 0.018,
      bevelSegments: 4,
      curveSegments: 14,
    });
    tileGeo.center();

    const rimColor = new THREE.Color('#ff2a77').lerp(new THREE.Color('#ffdbe8'), 0.3);
    const tileMat = new THREE.MeshPhysicalMaterial({
      color: new THREE.Color('#1a060f'),
      metalness: 0.12,
      roughness: 0.32,
      clearcoat: 0.65,
      clearcoatRoughness: 0.24,
    });

    tileMat.onBeforeCompile = (shader) => {
      shader.uniforms.uLightPos = { value: new THREE.Vector3(0, 0.35, -0.35) };
      shader.uniforms.uRimColor = { value: rimColor };
      shader.vertexShader =
        `varying vec3 vWorldPos;\nvarying vec3 vWorldNormal;\n` +
        shader.vertexShader.replace(
          '#include <worldpos_vertex>',
          `#include <worldpos_vertex>
           vec4 wp = vec4(transformed, 1.0);
           #ifdef USE_INSTANCING
             wp = instanceMatrix * wp;
           #endif
           wp = modelMatrix * wp;
           vWorldPos = wp.xyz;
           mat3 nm = mat3(modelMatrix);
           #ifdef USE_INSTANCING
             nm = nm * mat3(instanceMatrix);
           #endif
           vWorldNormal = normalize(nm * objectNormal);`
        );

      shader.fragmentShader =
        `uniform vec3 uLightPos;\nuniform vec3 uRimColor;\nvarying vec3 vWorldPos;\nvarying vec3 vWorldNormal;\n` +
        shader.fragmentShader.replace(
          '#include <dithering_fragment>',
          `vec3 viewDirW = normalize(cameraPosition - vWorldPos);
           float fresnel = pow(clamp(1.0 - abs(dot(normalize(vWorldNormal), viewDirW)), 0.0, 1.0), 1.55);
           float distToCenter = length((vWorldPos.xy - uLightPos.xy) * vec2(0.22, 0.42));
           float falloff = exp(-distToCenter * 1.15);
           gl_FragColor.rgb += uRimColor * fresnel * falloff * 2.1;
           #include <dithering_fragment>`
        );
    };

    const cols = 27;
    const rows = 11;
    const step = 1.05;
    const total = cols * rows;
    const instanced = new THREE.InstancedMesh(tileGeo, tileMat, total);
    scene.add(instanced);

    const gridCoords: Array<{ gx: number; gy: number }> = [];
    const dummy = new THREE.Object3D();
    let idx = 0;
    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        const gx = (c - (cols - 1) / 2) * step;
        const gy = (r - (rows - 1) / 2) * step;
        gridCoords.push({ gx, gy });
        dummy.position.set(gx, gy, 0);
        dummy.rotation.set(0, 0, 0);
        dummy.updateMatrix();
        instanced.setMatrixAt(idx++, dummy.matrix);
      }
    }
    instanced.instanceMatrix.needsUpdate = true;

    const pointLight = new THREE.PointLight('#ff2a77', 38, 0, 2);
    pointLight.position.set(0, 0.35, 1.6);
    scene.add(pointLight);

    const rimPointLight = new THREE.PointLight('#ffdbe8', 14, 0, 2);
    rimPointLight.position.set(1.8, 1.4, 2.4);
    scene.add(rimPointLight);

    const backGlowTex = makeRadialTexture('rgba(255,42,119,0.72)', 'rgba(156,11,71,0.25)');
    const backPlane = new THREE.Mesh(
      new THREE.PlaneGeometry(18, 12),
      new THREE.MeshBasicMaterial({
        map: backGlowTex,
        transparent: true,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      })
    );
    backPlane.position.set(0, 0.3, -0.45);
    scene.add(backPlane);

    const beamConfigs: Array<[number, number, number, number]> = [
      [33, 12.5, 0.62, 0.62],
      [27, 9.0, 0.16, 0.45],
      [207, 12.5, 0.65, 0.56],
      [199, 9.0, 0.18, 0.38],
      [122, 4.5, 0.38, 0.12],
      [302, 4.0, 0.32, 0.1],
    ];

    const beamGroup = new THREE.Group();
    beamConfigs.forEach(([deg, len, width, alpha]) => {
      const bTex = makeBeamTexture(alpha);
      const mesh = new THREE.Mesh(
        new THREE.PlaneGeometry(len, width),
        new THREE.MeshBasicMaterial({
          map: bTex,
          transparent: true,
          blending: THREE.AdditiveBlending,
          depthWrite: false,
        })
      );
      mesh.rotation.z = (deg * Math.PI) / 180;
      mesh.position.set(0.2, 0.35, 0.22);
      beamGroup.add(mesh);
    });
    scene.add(beamGroup);

    const centerGlowMesh = new THREE.Mesh(
      new THREE.PlaneGeometry(6.4, 3.4),
      new THREE.MeshBasicMaterial({
        map: makeRadialTexture('rgba(255,65,135,0.42)', 'rgba(156,11,71,0.12)'),
        transparent: true,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      })
    );
    centerGlowMesh.position.set(0, 0.35, 0.2);
    scene.add(centerGlowMesh);

    const composer = new EffectComposer(renderer);
    const renderPass = new RenderPass(scene, camera);
    const bloomPass = new UnrealBloomPass(new THREE.Vector2(256, 256), 0.52, 0.36, 0.78);
    const outputPass = new OutputPass();
    composer.addPass(renderPass);
    composer.addPass(bloomPass);
    composer.addPass(outputPass);

    const pointerWorld = new THREE.Vector2(999, 999);
    const smoothPointer = new THREE.Vector2(999, 999);
    let pointerActive = false;
    let rippleStart = performance.now();

    const onPointerMove = (e: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      if (e.clientY < rect.top || e.clientY > rect.bottom) {
        pointerActive = false;
        return;
      }
      const nx = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      const ny = -(((e.clientY - rect.top) / rect.height) * 2 - 1);
      const halfH = Math.tan((camera.fov * Math.PI) / 360) * camera.position.z;
      const halfW = halfH * camera.aspect;
      pointerWorld.set(nx * halfW, ny * halfH);
      pointerActive = true;
    };

    const onClick = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      if (e.clientY >= rect.top && e.clientY <= rect.bottom) {
        rippleStart = performance.now();
      }
    };

    window.addEventListener('pointermove', onPointerMove, { passive: true });
    window.addEventListener('click', onClick, { passive: true });

    const resize = () => {
      const w = Math.max(canvas.clientWidth, 320);
      const h = Math.max(canvas.clientHeight, 240);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h, false);
      composer.setSize(w, h);
    };
    resize();
    window.addEventListener('resize', resize);

    let rafId = 0;
    const animate = (now: number) => {
      if (pointerActive) {
        if (smoothPointer.x > 500) smoothPointer.copy(pointerWorld);
        else smoothPointer.lerp(pointerWorld, 0.14);
      } else {
        smoothPointer.lerp(new THREE.Vector2(999, 999), 0.06);
      }

      const rippleElapsed = (now - rippleStart) * 0.001;
      const rippleActive = rippleElapsed < 2.6;
      const rippleRadius = rippleElapsed * 6.5;

      for (let i = 0; i < total; i++) {
        const { gx, gy } = gridCoords[i];
        let zLift = 0;
        let rx = 0;
        let ry = 0;

        if (smoothPointer.x < 200) {
          const dx = gx - smoothPointer.x;
          const dy = gy - smoothPointer.y;
          const d2 = dx * dx + dy * dy;
          const g = Math.exp(-d2 / (2 * 0.9 * 0.9));
          zLift += g * 0.65;
          rx = -dy * g * 0.24;
          ry = dx * g * 0.24;
        }

        if (rippleActive) {
          const dist = Math.hypot(gx, gy - 0.2);
          const wave =
            Math.exp(-Math.pow(dist - rippleRadius, 2) / 0.55) *
            Math.max(0, 1 - rippleElapsed / 2.6);
          zLift += wave * 0.28;
        }

        dummy.position.set(gx, gy, zLift);
        dummy.rotation.set(rx, ry, 0);
        dummy.updateMatrix();
        instanced.setMatrixAt(i, dummy.matrix);
      }
      instanced.instanceMatrix.needsUpdate = true;

      composer.render();
      rafId = requestAnimationFrame(animate);
    };

    rafId = requestAnimationFrame(animate);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('click', onClick);
      window.removeEventListener('resize', resize);
      tileGeo.dispose();
      tileMat.dispose();
      renderer.dispose();
    };
  }, [variant]);

  if (variant === 'light') {
    return <LightInteractiveHeroCanvas />;
  }

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute left-1/2 -z-10 w-screen -translate-x-1/2 overflow-hidden hero-bg-mask"
      style={{ top: '-80px', height: '460px' }}
    >
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(45% 40% at 50% 40%, rgba(255, 42, 119, 0.45), rgba(156, 11, 71, 0.18) 45%, transparent 75%)',
        }}
      />
      <canvas
        ref={canvasRef}
        data-engine="three.js"
        className="absolute inset-0 h-full w-full transition-opacity duration-700 opacity-100"
      />
    </div>
  );
};
