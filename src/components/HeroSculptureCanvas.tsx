import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';

interface HeroSculptureCanvasProps {
  motionPaused: boolean;
}

function detectSoftwareGl(): boolean {
  try {
    const probeCanvas = document.createElement('canvas');
    const gl = probeCanvas.getContext('webgl2') || probeCanvas.getContext('webgl');
    if (!gl) return true;
    const ext = gl.getExtension('WEBGL_debug_renderer_info');
    const param = ext ? ext.UNMASKED_RENDERER_WEBGL : gl.RENDERER;
    const gpu = String(gl.getParameter(param));
    gl.getExtension('WEBGL_lose_context')?.loseContext();
    return /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(gpu);
  } catch {
    return true;
  }
}

export function HeroSculptureCanvas({ motionPaused }: HeroSculptureCanvasProps) {
  const mountRef = useRef<HTMLDivElement>(null);
  const wrapperRef = useRef<HTMLDivElement>(null);
  const motionPausedRef = useRef(motionPaused);
  const resumeLoopRef = useRef<(() => void) | null>(null);
  const [webglUnavailable, setWebglUnavailable] = useState(false);

  motionPausedRef.current = motionPaused;

  useEffect(() => {
    if (!motionPaused) {
      resumeLoopRef.current?.();
    }
  }, [motionPaused]);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const isSoftwareGl = detectSoftwareGl();

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: !isSoftwareGl,
        alpha: true,
        powerPreference: 'high-performance',
      });
    } catch {
      setWebglUnavailable(true);
      return;
    }

    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.05;
    renderer.setPixelRatio(isSoftwareGl ? 1 : Math.min(window.devicePixelRatio || 1, 2));
    renderer.setClearColor(0x000000, 0);

    const width = container.clientWidth || 520;
    const height = container.clientHeight || 520;
    renderer.setSize(width, height);
    renderer.domElement.className = 'w-full h-full block';
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const pmrem = new THREE.PMREMGenerator(renderer);
    const roomEnv = new RoomEnvironment();
    const envTarget = pmrem.fromScene(roomEnv, 0.04);
    scene.environment = envTarget.texture;
    roomEnv.dispose();
    pmrem.dispose();

    const camera = new THREE.PerspectiveCamera(40, width / height, 0.1, 60);
    camera.position.set(0, 0.15, 7.2);

    // Light, airy studio lighting matching white + light blue aesthetic
    const hemiLight = new THREE.HemisphereLight(0xffffff, 0xe0f2fe, 0.95);
    scene.add(hemiLight);

    const keyLight = new THREE.DirectionalLight(0xffffff, 1.35);
    keyLight.position.set(5, 7, 6);
    scene.add(keyLight);

    const skyRim = new THREE.DirectionalLight(0x7dd3fc, 1.05);
    skyRim.position.set(-6, -2, 4);
    scene.add(skyRim);

    // Single fluid sculptural centerpiece in porcelain white + light blue
    const sculpture = new THREE.Group();
    const geometries: THREE.BufferGeometry[] = [];
    const trackGeo = <T extends THREE.BufferGeometry>(g: T): T => {
      geometries.push(g);
      return g;
    };

    const porcelainWhiteMat = new THREE.MeshPhysicalMaterial({
      color: 0xffffff,
      roughness: 0.22,
      metalness: 0.06,
      clearcoat: 0.85,
      clearcoatRoughness: 0.16,
    });

    const lightBlueAccentMat = new THREE.MeshStandardMaterial({
      color: 0x38bdf8,
      roughness: 0.28,
      metalness: 0.22,
    });

    const skyWireMat = new THREE.MeshBasicMaterial({
      color: 0x7dd3fc,
      wireframe: true,
      transparent: true,
      opacity: 0.28,
    });

    const ribbonCore = new THREE.Mesh(
      trackGeo(new THREE.TorusKnotGeometry(1.08, 0.26, 140, 24, 2, 3)),
      porcelainWhiteMat,
    );
    const orbitalRing = new THREE.Mesh(
      trackGeo(new THREE.TorusGeometry(2.05, 0.024, 16, 96)),
      lightBlueAccentMat,
    );
    orbitalRing.rotation.x = Math.PI * 0.36;
    orbitalRing.rotation.y = -Math.PI * 0.14;

    const latticeHalo = new THREE.Mesh(
      trackGeo(new THREE.IcosahedronGeometry(1.78, 1)),
      skyWireMat,
    );

    const nodeGeo = trackGeo(new THREE.SphereGeometry(0.085, 20, 20));
    const nodeA = new THREE.Mesh(nodeGeo, lightBlueAccentMat);
    nodeA.position.set(2.05, 0, 0);
    const nodeB = new THREE.Mesh(nodeGeo, lightBlueAccentMat);
    nodeB.position.set(-2.05, 0, 0);
    orbitalRing.add(nodeA, nodeB);

    sculpture.add(ribbonCore, orbitalRing, latticeHalo);
    scene.add(sculpture);

    if (!isSoftwareGl) {
      renderer.compile(scene, camera);
    }

    const pointer = { x: 0, y: 0 };
    let scrollExit = 0; // 0 = hero front, 1 = scrolled out

    const updateScrollState = () => {
      const heroThreshold = Math.max(window.innerHeight * 0.85, 560);
      scrollExit = Math.min(1, Math.max(0, window.scrollY / heroThreshold));
      if (wrapperRef.current) {
        const opacity = Math.max(0, 1 - scrollExit * 1.15);
        wrapperRef.current.style.opacity = opacity.toFixed(3);
      }
    };

    const handlePointerMove = (e: PointerEvent) => {
      pointer.x = (e.clientX / window.innerWidth - 0.5) * 0.9;
      pointer.y = -(e.clientY / window.innerHeight - 0.5) * 0.7;
    };

    const handleResize = () => {
      const w = container.clientWidth || 520;
      const h = container.clientHeight || 520;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
      drawOnce();
    };

    const handleContextLost = (e: Event) => {
      e.preventDefault();
      setWebglUnavailable(true);
    };

    const handleContextRestored = () => {
      setWebglUnavailable(false);
      drawOnce();
    };

    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    window.addEventListener('resize', handleResize);
    window.addEventListener('scroll', updateScrollState, { passive: true });
    renderer.domElement.addEventListener('webglcontextlost', handleContextLost);
    renderer.domElement.addEventListener('webglcontextrestored', handleContextRestored);

    const clock = new THREE.Clock();
    let frameId = 0;
    let disposed = false;

    function applyTransforms(delta: number) {
      const paused = motionPausedRef.current;

      // Smoothly exit upward and scale back as the visitor scrolls past the Hero
      const goalY = scrollExit * 2.2;
      const goalScale = 1 - scrollExit * 0.28;

      if (paused) {
        sculpture.position.y = goalY;
        sculpture.scale.setScalar(goalScale);
        sculpture.rotation.set(0.18, 0.45, 0);
      } else {
        sculpture.position.y = THREE.MathUtils.damp(sculpture.position.y, goalY, 4.5, delta);
        const nextScale = THREE.MathUtils.damp(sculpture.scale.x, goalScale, 4.5, delta);
        sculpture.scale.setScalar(nextScale);

        ribbonCore.rotation.y += delta * 0.24;
        ribbonCore.rotation.x += delta * 0.08;
        orbitalRing.rotation.z += delta * 0.18;
        latticeHalo.rotation.y -= delta * 0.1;

        sculpture.rotation.y = THREE.MathUtils.damp(sculpture.rotation.y, pointer.x * 0.45, 3.2, delta);
        sculpture.rotation.x = THREE.MathUtils.damp(sculpture.rotation.x, pointer.y * 0.35, 3.2, delta);
      }
    }

    function drawOnce() {
      if (disposed) return;
      applyTransforms(0.016);
      renderer.render(scene, camera);
    }

    function afterDraw(cb: () => void) {
      try {
        const gl = renderer.getContext() as WebGL2RenderingContext;
        if (typeof gl.fenceSync === 'function') {
          const sync = gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0);
          gl.flush();
          const poll = () => {
            if (disposed) return;
            const state = sync && gl.getSyncParameter(sync, gl.SYNC_STATUS);
            if (state === gl.UNSIGNALED) {
              frameId = window.setTimeout(poll, 5);
            } else {
              if (sync) gl.deleteSync(sync);
              frameId = window.setTimeout(cb, 80);
            }
          };
          frameId = window.setTimeout(poll, 5);
          return;
        }
      } catch {
        // Fallback when fenceSync unavailable
      }
      frameId = window.setTimeout(cb, 80);
    }

    let loopRunning = false;

    function tick() {
      if (disposed || motionPausedRef.current || scrollExit >= 0.98) {
        loopRunning = false;
        return;
      }
      loopRunning = true;
      const delta = Math.min(clock.getDelta(), 0.05);
      applyTransforms(delta);
      renderer.render(scene, camera);
      if (isSoftwareGl) afterDraw(tick);
      else frameId = requestAnimationFrame(tick);
    }

    const handleScrollResume = () => {
      updateScrollState();
      if (motionPausedRef.current) {
        drawOnce();
      } else if (!loopRunning && scrollExit < 0.98) {
        clock.getDelta();
        tick();
      }
    };

    window.addEventListener('scroll', handleScrollResume, { passive: true });
    resumeLoopRef.current = () => {
      if (!loopRunning && !motionPausedRef.current && scrollExit < 0.98) {
        clock.getDelta();
        tick();
      }
    };

    updateScrollState();
    if (motionPausedRef.current) {
      drawOnce();
    } else {
      tick();
    }

    return () => {
      disposed = true;
      cancelAnimationFrame(frameId);
      clearTimeout(frameId);
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('scroll', updateScrollState);
      window.removeEventListener('scroll', handleScrollResume);
      renderer.domElement.removeEventListener('webglcontextlost', handleContextLost);
      renderer.domElement.removeEventListener('webglcontextrestored', handleContextRestored);

      geometries.forEach((g) => g.dispose());
      porcelainWhiteMat.dispose();
      lightBlueAccentMat.dispose();
      skyWireMat.dispose();
      envTarget.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <div
      ref={wrapperRef}
      className="relative w-full h-[360px] sm:h-[420px] lg:h-[520px] flex items-center justify-center transition-opacity duration-200"
      aria-hidden="true"
    >
      <div ref={mountRef} className="w-full h-full" />
      {webglUnavailable && (
        <div className="absolute inset-0 flex items-center justify-center">
          <svg
            viewBox="0 0 240 240"
            className="w-64 h-64 text-sky-300"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
          >
            <circle cx="120" cy="120" r="88" strokeOpacity="0.45" />
            <ellipse cx="120" cy="120" rx="88" ry="34" transform="rotate(-24 120 120)" />
            <circle cx="120" cy="120" r="42" fill="#E0F2FE" stroke="#38BDF8" />
          </svg>
        </div>
      )}
    </div>
  );
}
