"use client";

import { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import type { ReelClip } from "@/data/reel";

const MONITOR_VERT = `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

const MONITOR_FRAG = `
  precision highp float;
  varying vec2 vUv;
  uniform sampler2D uTexture;
  uniform vec2 uMouse;
  uniform float uCutImpulse;
  uniform float uPlaneAspect;
  uniform float uTexAspect;

  vec2 coverUv(vec2 uv, float planeAspect, float texAspect) {
    vec2 ratio = vec2(
      min(planeAspect / texAspect, 1.0),
      min(texAspect / planeAspect, 1.0)
    );
    return vec2(
      uv.x * ratio.x + (1.0 - ratio.x) * 0.5,
      uv.y * ratio.y + (1.0 - ratio.y) * 0.5
    );
  }

  void main() {
    // Subtle anamorphic optical shift tied to cursor & hard-cut gate snap
    vec2 parallax = (uMouse - 0.5) * 0.012;
    vec2 baseUv = coverUv(vUv, uPlaneAspect, uTexAspect);
    vec2 shiftedUv = clamp(baseUv + parallax, 0.002, 0.998);

    // Brief optical dispersion edge impulse on hard cut
    float chroma = uCutImpulse * 0.0045;
    vec2 dir = (vUv - 0.5) * chroma;

    float r = texture2D(uTexture, clamp(shiftedUv + dir, 0.001, 0.999)).r;
    float g = texture2D(uTexture, shiftedUv).g;
    float b = texture2D(uTexture, clamp(shiftedUv - dir, 0.001, 0.999)).b;
    vec3 col = vec3(r, g, b);

    // Subtle edge optical vignette like an anamorphic cinema gate
    float dist = distance(vUv, vec2(0.5));
    col *= smoothstep(0.95, 0.35, dist) * 0.14 + 0.86;

    // Gentle warm lens sheen following pointer
    float sheen = exp(-distance(vUv, uMouse) * 3.2) * 0.035;
    col += vec3(0.941, 0.710, 0.290) * sheen;

    gl_FragColor = vec4(col, 1.0);
  }
`;

interface WebGLProgramMonitorProps {
  clips: ReelClip[];
  activeClipIndex: number;
}

export function WebGLProgramMonitor({
  clips,
  activeClipIndex,
}: WebGLProgramMonitorProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const materialRef = useRef<THREE.ShaderMaterial | null>(null);
  const texturesRef = useRef<(THREE.Texture | null)[]>([]);
  const cutImpulseRef = useRef(0);
  const activeIndexRef = useRef(activeClipIndex);
  const [webglReady, setWebglReady] = useState(false);

  // Instant hard-cut texture swap on activeClipIndex change
  useEffect(() => {
    activeIndexRef.current = activeClipIndex;
    const mat = materialRef.current;
    const tex = texturesRef.current[activeClipIndex];
    if (mat && tex) {
      mat.uniforms.uTexture.value = tex;
      cutImpulseRef.current = 1.0;
    }
  }, [activeClipIndex]);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReducedMotion) return;

    const container = containerRef.current;
    if (!container) return;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: false,
        powerPreference: "high-performance",
      });
    } catch {
      return;
    }

    const rect = container.getBoundingClientRect();
    const width = Math.max(rect.width, 320);
    const height = Math.max(rect.height, 134);

    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(width, height);
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.domElement.style.display = "block";
    renderer.domElement.style.width = "100%";
    renderer.domElement.style.height = "100%";
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);

    const uniforms = {
      uTexture: { value: null as THREE.Texture | null },
      uMouse: { value: new THREE.Vector2(0.5, 0.5) },
      uCutImpulse: { value: 0 },
      uPlaneAspect: { value: width / height },
      uTexAspect: { value: 16 / 9 },
    };

    const geometry = new THREE.PlaneGeometry(2, 2);
    const material = new THREE.ShaderMaterial({
      vertexShader: MONITOR_VERT,
      fragmentShader: MONITOR_FRAG,
      uniforms,
    });
    materialRef.current = material;

    const mesh = new THREE.Mesh(geometry, material);
    scene.add(mesh);

    // Preload all reel clip stills into GPU textures for 0ms hard cuts
    const loader = new THREE.TextureLoader();
    texturesRef.current = new Array(clips.length).fill(null);

    clips.forEach((clip, idx) => {
      loader.load(clip.stillPrimary, (texture) => {
        texture.colorSpace = THREE.SRGBColorSpace;
        texture.minFilter = THREE.LinearFilter;
        texture.magFilter = THREE.LinearFilter;
        texture.generateMipmaps = false;
        texturesRef.current[idx] = texture;

        if (idx === activeIndexRef.current || !uniforms.uTexture.value) {
          uniforms.uTexture.value = texture;
          setWebglReady(true);
        }
      });
    });

    const targetMouse = new THREE.Vector2(0.5, 0.5);
    let isVisible = true;

    const onPointerMove = (e: PointerEvent) => {
      const r = container.getBoundingClientRect();
      if (r.width <= 0 || r.height <= 0) return;
      const nx = Math.max(0, Math.min(1, (e.clientX - r.left) / r.width));
      const ny = Math.max(0, Math.min(1, 1 - (e.clientY - r.top) / r.height));
      targetMouse.set(nx, ny);
    };

    const onPointerLeave = () => {
      targetMouse.set(0.5, 0.5);
    };

    const observer = new ResizeObserver((entries) => {
      const entry = entries[0];
      if (!entry) return;
      const w = Math.max(entry.contentRect.width, 1);
      const h = Math.max(entry.contentRect.height, 1);
      renderer.setSize(w, h);
      uniforms.uPlaneAspect.value = w / h;
    });
    observer.observe(container);

    const visibilityObserver = new IntersectionObserver(
      (entries) => {
        isVisible = entries[0]?.isIntersecting ?? true;
      },
      { threshold: 0.05 }
    );
    visibilityObserver.observe(container);

    container.addEventListener("pointermove", onPointerMove, { passive: true });
    container.addEventListener("pointerleave", onPointerLeave, { passive: true });

    let rafId = 0;
    const animate = () => {
      if (isVisible && document.visibilityState === "visible" && uniforms.uTexture.value) {
        uniforms.uMouse.value.lerp(targetMouse, 0.08);
        cutImpulseRef.current *= 0.84;
        if (cutImpulseRef.current < 0.005) cutImpulseRef.current = 0;
        uniforms.uCutImpulse.value = cutImpulseRef.current;
        renderer.render(scene, camera);
      }
      rafId = window.requestAnimationFrame(animate);
    };
    rafId = window.requestAnimationFrame(animate);

    return () => {
      window.cancelAnimationFrame(rafId);
      observer.disconnect();
      visibilityObserver.disconnect();
      container.removeEventListener("pointermove", onPointerMove);
      container.removeEventListener("pointerleave", onPointerLeave);
      texturesRef.current.forEach((tex) => tex?.dispose());
      geometry.dispose();
      material.dispose();
      renderer.dispose();
      materialRef.current = null;
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, [clips]);

  return (
    <div
      ref={containerRef}
      aria-hidden={!webglReady}
      className={`absolute inset-0 z-10 pointer-events-auto transition-none ${
        webglReady ? "opacity-100" : "opacity-0 pointer-events-none"
      }`}
    />
  );
}
