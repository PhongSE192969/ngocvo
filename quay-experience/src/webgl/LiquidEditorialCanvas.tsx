import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';
import gsap from 'gsap';

interface LiquidEditorialCanvasProps {
  imageUrl: string;
  accentMode?: 'electric-blue' | 'pure-black' | 'pure-white';
  className?: string;
  alt: string;
}

/**
 * Codrops / Lusion-inspired WebGL GLSL Image Displacement Transition Canvas.
 * Smoothly morphs between authentic commercial QUẬY beverage photographs using
 * directional fluid UV displacement and subtle electric-blue (#0000FF) chromatic split.
 */
export const LiquidEditorialCanvas: React.FC<LiquidEditorialCanvasProps> = ({
  imageUrl,
  className = '',
  alt,
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const materialRef = useRef<THREE.ShaderMaterial | null>(null);
  const currentTexRef = useRef<THREE.Texture | null>(null);
  const loaderRef = useRef<THREE.TextureLoader | null>(null);
  const prevUrlRef = useRef<string>(imageUrl);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const scene = new THREE.Scene();
    const camera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: 'high-performance',
      });
    } catch {
      return;
    }

    const width = container.clientWidth || 640;
    const height = container.clientHeight || 800;
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    container.innerHTML = '';
    container.appendChild(renderer.domElement);

    const loader = new THREE.TextureLoader();
    loaderRef.current = loader;

    const initialTexture = loader.load(imageUrl);
    initialTexture.minFilter = THREE.LinearFilter;
    initialTexture.magFilter = THREE.LinearFilter;
    currentTexRef.current = initialTexture;

    const uniforms = {
      uTexture1: { value: initialTexture },
      uTexture2: { value: initialTexture },
      uProgress: { value: 0.0 },
      uHover: { value: 0.0 },
      uMouse: { value: new THREE.Vector2(0.5, 0.5) },
      uTime: { value: 0.0 },
    };

    const vertexShader = `
      varying vec2 vUv;
      void main() {
        vUv = uv;
        gl_Position = vec4(position, 1.0);
      }
    `;

    const fragmentShader = `
      precision highp float;
      varying vec2 vUv;
      uniform sampler2D uTexture1;
      uniform sampler2D uTexture2;
      uniform float uProgress;
      uniform float uHover;
      uniform vec2 uMouse;
      uniform float uTime;

      void main() {
        vec2 uv = vUv;

        // Interactive cursor liquid ripple
        float dist = distance(uv, uMouse);
        float ripple = sin(dist * 24.0 - uTime * 3.5) * exp(-dist * 5.0) * 0.015 * uHover;

        // Transition wave displacement
        float wave = sin(uv.y * 10.0 + uProgress * 6.2831) * 0.06 * sin(uProgress * 3.14159);
        float disp = (uv.x - 0.5) * 0.18 * sin(uProgress * 3.14159) + wave;

        vec2 uv1 = clamp(uv + vec2(disp * uProgress + ripple, ripple), 0.002, 0.998);
        vec2 uv2 = clamp(uv - vec2(disp * (1.0 - uProgress) - ripple, -ripple), 0.002, 0.998);

        // Subtle chromatic electric-blue shift during transition peak
        float chroma = sin(uProgress * 3.14159) * 0.014;
        vec4 tex1 = vec4(
          texture2D(uTexture1, uv1 + vec2(chroma, 0.0)).r,
          texture2D(uTexture1, uv1).g,
          texture2D(uTexture1, uv1 - vec2(chroma, 0.0)).b,
          1.0
        );
        vec4 tex2 = vec4(
          texture2D(uTexture2, uv2 + vec2(chroma, 0.0)).r,
          texture2D(uTexture2, uv2).g,
          texture2D(uTexture2, uv2 - vec2(chroma, 0.0)).b,
          1.0
        );

        vec4 finalColor = mix(tex1, tex2, smoothstep(0.0, 1.0, uProgress));
        gl_FragColor = finalColor;
      }
    `;

    const geometry = new THREE.PlaneGeometry(2, 2);
    const material = new THREE.ShaderMaterial({
      uniforms,
      vertexShader,
      fragmentShader,
    });
    materialRef.current = material;

    const mesh = new THREE.Mesh(geometry, material);
    scene.add(mesh);

    const onPointerMove = (e: PointerEvent) => {
      const rect = container.getBoundingClientRect();
      const x = (e.clientX - rect.left) / Math.max(rect.width, 1);
      const y = 1.0 - (e.clientY - rect.top) / Math.max(rect.height, 1);
      uniforms.uMouse.value.set(x, y);
    };

    const onPointerEnter = () => {
      gsap.to(uniforms.uHover, { value: 1.0, duration: 0.5, ease: 'power2.out' });
    };

    const onPointerLeave = () => {
      gsap.to(uniforms.uHover, { value: 0.0, duration: 0.6, ease: 'power2.out' });
    };

    container.addEventListener('pointermove', onPointerMove);
    container.addEventListener('pointerenter', onPointerEnter);
    container.addEventListener('pointerleave', onPointerLeave);

    const onResize = () => {
      if (!container) return;
      renderer.setSize(container.clientWidth || 640, container.clientHeight || 800);
    };
    window.addEventListener('resize', onResize);

    let reqId = 0;
    const clock = new THREE.Clock();
    const animate = () => {
      uniforms.uTime.value = clock.getElapsedTime();
      renderer.render(scene, camera);
      reqId = requestAnimationFrame(animate);
    };
    animate();

    return () => {
      cancelAnimationFrame(reqId);
      container.removeEventListener('pointermove', onPointerMove);
      container.removeEventListener('pointerenter', onPointerEnter);
      container.removeEventListener('pointerleave', onPointerLeave);
      window.removeEventListener('resize', onResize);
      geometry.dispose();
      material.dispose();
      renderer.dispose();
    };
  }, []);

  // Trigger smooth GLSL transition whenever imageUrl changes
  useEffect(() => {
    if (prevUrlRef.current === imageUrl) return;
    prevUrlRef.current = imageUrl;

    const mat = materialRef.current;
    const loader = loaderRef.current;
    if (!mat || !loader) return;

    loader.load(imageUrl, (nextTex) => {
      nextTex.minFilter = THREE.LinearFilter;
      nextTex.magFilter = THREE.LinearFilter;
      mat.uniforms.uTexture2.value = nextTex;

      gsap.fromTo(
        mat.uniforms.uProgress,
        { value: 0.0 },
        {
          value: 1.0,
          duration: 0.95,
          ease: 'expo.inOut',
          onComplete: () => {
            mat.uniforms.uTexture1.value = nextTex;
            mat.uniforms.uProgress.value = 0.0;
            currentTexRef.current = nextTex;
          },
        }
      );
    });
  }, [imageUrl]);

  return (
    <div className={`relative w-full h-full overflow-hidden ${className}`}>
      <div ref={containerRef} className="w-full h-full" />
      {/* Accessible fallback & SEO image synced beneath WebGL canvas */}
      <img
        src={imageUrl}
        alt={alt}
        className="sr-only"
        loading="lazy"
      />
    </div>
  );
};
