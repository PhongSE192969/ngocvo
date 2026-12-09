import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';

interface HeroKineticFieldCanvasProps {
  mode?: 'blue-hero' | 'black-manifesto';
  className?: string;
}

/**
 * Clean, silky Three.js GLSL ambient lighting shader.
 * Removed noisy contour grid lines so typography and product imagery remain crystal-clear.
 */
export const HeroKineticFieldCanvas: React.FC<HeroKineticFieldCanvasProps> = ({
  mode = 'blue-hero',
  className = '',
}) => {
  const mountRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const scene = new THREE.Scene();
    const camera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: false,
        powerPreference: 'high-performance',
      });
    } catch {
      return;
    }

    const width = container.clientWidth || window.innerWidth;
    const height = container.clientHeight || window.innerHeight;
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5));
    container.innerHTML = '';
    container.appendChild(renderer.domElement);

    const styles = getComputedStyle(container);
    const shaderColour = (token: string) => new THREE.Color()
      .setStyle(styles.getPropertyValue(token).trim(), THREE.LinearSRGBColorSpace);
    const uniforms = {
      uTime: { value: 0 },
      uResolution: { value: new THREE.Vector2(width, height) },
      uMouse: { value: new THREE.Vector2(0.5, 0.5) },
      uMode: { value: mode === 'blue-hero' ? 0.0 : 1.0 },
      uBlue: { value: shaderColour('--brand-blue') },
      uDeepBlue: { value: shaderColour('--brand-blue-deep') },
      uBrightBlue: { value: shaderColour('--brand-blue-bright') },
      uBlack: { value: shaderColour('--brand-black') },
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
      uniform float uTime;
      uniform vec2 uResolution;
      uniform vec2 uMouse;
      uniform float uMode;
      uniform vec3 uBlue;
      uniform vec3 uDeepBlue;
      uniform vec3 uBrightBlue;
      uniform vec3 uBlack;

      void main() {
        vec2 uv = vUv;
        float aspect = uResolution.x / max(uResolution.y, 1.0);
        vec2 p = vec2(uv.x * aspect, uv.y);
        vec2 mouseP = vec2(uMouse.x * aspect, uMouse.y);

        float distToMouse = length(p - mouseP);
        float slowWave = sin(p.x * 2.2 + uTime * 0.35) * cos(p.y * 1.8 - uTime * 0.25) * 0.5 + 0.5;

        vec3 col;
        if (uMode < 0.5) {
          float glow = (1.0 - smoothstep(0.0, 1.3, distToMouse)) * 0.26;
          col = mix(mix(uDeepBlue, uBlue, 0.45 + 0.55 * slowWave), uBrightBlue, glow);
        } else {
          float aura = exp(-distToMouse * 1.8) * 0.45 + slowWave * 0.22;
          col = mix(uBlack, uBlue, clamp(aura, 0.0, 0.55));
        }

        gl_FragColor = vec4(col, 1.0);
      }
    `;

    const geometry = new THREE.PlaneGeometry(2, 2);
    const material = new THREE.ShaderMaterial({
      uniforms,
      vertexShader,
      fragmentShader,
    });

    const mesh = new THREE.Mesh(geometry, material);
    scene.add(mesh);

    const targetMouse = new THREE.Vector2(0.5, 0.5);
    const onPointerMove = (e: PointerEvent) => {
      const rect = container.getBoundingClientRect();
      targetMouse.x = (e.clientX - rect.left) / Math.max(rect.width, 1);
      targetMouse.y = 1.0 - (e.clientY - rect.top) / Math.max(rect.height, 1);
    };

    window.addEventListener('pointermove', onPointerMove, { passive: true });

    const onResize = () => {
      if (!container) return;
      const w = container.clientWidth || window.innerWidth;
      const h = container.clientHeight || window.innerHeight;
      renderer.setSize(w, h);
      uniforms.uResolution.value.set(w, h);
    };
    window.addEventListener('resize', onResize);

    let reqId = 0;
    const clock = new THREE.Clock();

    const animate = () => {
      if (!prefersReducedMotion) {
        uniforms.uTime.value = clock.getElapsedTime();
        uniforms.uMouse.value.lerp(targetMouse, 0.05);
      }
      renderer.render(scene, camera);
      reqId = requestAnimationFrame(animate);
    };
    animate();

    return () => {
      cancelAnimationFrame(reqId);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('resize', onResize);
      geometry.dispose();
      material.dispose();
      renderer.dispose();
    };
  }, [mode]);

  return (
    <div
      ref={mountRef}
      className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`}
      aria-hidden="true"
    />
  );
};
