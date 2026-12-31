
import { useEffect, useRef } from "react";
import * as THREE from "three";
import { useAccessibility } from "../../context/AccessibilityContext";

export default function KoiFish() {
  const containerRef = useRef(null);

  const {
    preferences,
    effectiveReducedMotion,
  } = useAccessibility();

  const disabled =
    effectiveReducedMotion ||
    preferences.distractionFree ||
    preferences.highContrast;

  useEffect(() => {
    const container = containerRef.current;

    if (!container || disabled) return;

    const hero = container.closest(".garden-hero");

    if (!hero) return;

    let disposed = false;
    let animationFrame;
    let width = 1;
    let height = 1;

    let renderer;

    try {
      renderer = new THREE.WebGLRenderer({
        alpha: true,
        antialias: true,
      });
    } catch {
      return;
    }

    renderer.setPixelRatio(
      Math.min(window.devicePixelRatio, 1.5)
    );

    renderer.setClearColor(0x000000, 0);

    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();

    const camera = new THREE.OrthographicCamera(
      0, 1, 1, 0, 0.1, 100
    );

    camera.position.z = 10;

    const loader = new THREE.TextureLoader();

    const fishList = [];

    const configurations = [
      {
        name: "kohaku",
        size: 155,
        speed: 0.17,
        phase: 0,
        depth: 0.88,
      },
      {
        name: "ogon",
        size: 125,
        speed: 0.14,
        phase: 1.8,
        depth: 0.75,
      },
      {
        name: "showa",
        size: 145,
        speed: 0.12,
        phase: 3.5,
        depth: 0.80,
      },
      {
        name: "sanke",
        size: 110,
        speed: 0.19,
        phase: 5.2,
        depth: 0.72,
        vertical: true,
      },
    ];

    // Resize the scene with the homepage

    function resize() {
      width = Math.max(container.clientWidth, 1);
      height = Math.max(container.clientHeight, 1);

      renderer.setSize(width, height);

      camera.left = 0;
      camera.right = width;
      camera.top = height;
      camera.bottom = 0;

      camera.updateProjectionMatrix();
    }

    const observer = new ResizeObserver(resize);

    observer.observe(container);
    resize();

    // Create each textured koi mesh

    configurations.forEach((config) => {
      loader.load(
        `/images/koi/${config.name}.png`,

        (texture) => {
          if (disposed) {
            texture.dispose();
            return;
          }

          texture.colorSpace = THREE.SRGBColorSpace;

          // Correct the vertical Sanke texture

          if (config.vertical) {
            texture.center.set(0.5, 0.5);
            texture.rotation = -Math.PI / 2;
          }

          const imageRatio = config.vertical
            ? texture.image.height / texture.image.width
            : texture.image.width / texture.image.height;

          const geometry = new THREE.PlaneGeometry(
            config.size,
            config.size / imageRatio,
            48,
            12
          );

          const originalPositions =
            geometry.attributes.position.array.slice();

          const material = new THREE.MeshBasicMaterial({
            map: texture,
            transparent: true,
            opacity: config.depth,
            depthWrite: false,
            color:
              preferences.theme === "dark"
                ? "#718E88"
                : "#D4E7DF",
          });

          const mesh = new THREE.Mesh(
            geometry,
            material
          );

          mesh.visible = false;

          scene.add(mesh);

          fishList.push({
            ...config,
            mesh,
            geometry,
            material,
            texture,
            originalPositions,
            angle: config.phase,
            reaction: 0,
            lastRipple: 0,
            initialized: false,
          });
        },

        undefined,

        () => {
          console.warn(
            `Could not load ${config.name}.png`
          );
        }
      );
    });

    // Natural swimming paths

    function getPosition(fish, angle) {
      const centerX = width * 0.60;
      const centerY = height * 0.25;

      const radiusX = width * 0.23;
      const radiusY = height * 0.10;

      return {
        x:
          centerX +
          Math.cos(angle) * radiusX,

        y:
          centerY +
          Math.sin(angle) * radiusY +
          Math.sin(angle * 2 + fish.phase)
            * height * 0.025,
      };
    }

    // Bend the fish body and tail

    function deformFish(fish, time) {
      const positions =
        fish.geometry.attributes.position;

      const original = fish.originalPositions;

      for (let i = 0; i < positions.count; i++) {
        const x = original[i * 3];
        const y = original[i * 3 + 1];

        // Head is on the left, tail on the right

        const progress =
          (x + fish.size / 2) / fish.size;

        const amplitude =
          Math.pow(progress, 2.5) *
          fish.size * 0.065;

        const wave = Math.sin(
          time * (5 + fish.reaction * 4) -
          progress * 5 +
          fish.phase
        );

        positions.setXYZ(
          i,
          x,
          y + wave * amplitude,
          0
        );
      }

      positions.needsUpdate = true;
    }

    // React to nearby visitor interactions

    function handlePointer(event) {
      if (
        event.target.closest(
          "a, button, input, label, select, textarea, dialog"
        )
      ) {
        return;
      }

      const rect = container.getBoundingClientRect();

      const x = event.clientX - rect.left;

      const y =
        height - (event.clientY - rect.top);

      for (const fish of fishList) {
        if (!fish.initialized) continue;

        const distance = Math.hypot(
          fish.mesh.position.x - x,
          fish.mesh.position.y - y
        );

        if (distance < 150) {
          fish.reaction = 1;
        }
      }
    }

    hero.addEventListener(
      "pointerdown",
      handlePointer
    );

    let lastTime = performance.now();

    function animate(now) {
      if (disposed) return;

      const dt = Math.min(
        (now - lastTime) / 1000,
        0.05
      );

      lastTime = now;

      const time = now / 1000;

      for (const fish of fishList) {
        // Increase speed temporarily when disturbed

        fish.reaction = Math.max(
          0,
          fish.reaction - dt * 0.35
        );

        fish.angle +=
          fish.speed *
          (1 + fish.reaction * 2.5) *
          dt;

        const position = getPosition(
          fish,
          fish.angle
        );

        const nextPosition = getPosition(
          fish,
          fish.angle + 0.01
        );

        const direction = Math.atan2(
          nextPosition.y - position.y,
          nextPosition.x - position.x
        );

        // Fish textures face left

        const targetRotation =
          direction + Math.PI;

        if (!fish.initialized) {
          fish.mesh.rotation.z = targetRotation;
          fish.initialized = true;
          fish.mesh.visible = true;
        }

        // Smooth turning

        const difference = Math.atan2(
          Math.sin(
            targetRotation - fish.mesh.rotation.z
          ),
          Math.cos(
            targetRotation - fish.mesh.rotation.z
          )
        );

        fish.mesh.rotation.z +=
          difference * Math.min(dt * 4, 1);

        fish.mesh.position.set(
          position.x,
          position.y,
          0
        );

        // Perspective and depth

        const scale =
          Math.min(1.2, width / 1200) *
          (1.12 - position.y / height);

        fish.mesh.scale.set(
          scale,
          scale * 0.75,
          1
        );

        deformFish(fish, time);

        // Occasional water disturbances

        if (
          time - fish.lastRipple >
          7 + fish.phase
        ) {
          fish.lastRipple = time;

          hero.dispatchEvent(
            new CustomEvent("petal-landed", {
              detail: {
                x: position.x / width,
                y: 1 - position.y / height,
              },
            })
          );
        }
      }

      renderer.render(scene, camera);

      animationFrame =
        requestAnimationFrame(animate);
    }

    animationFrame =
      requestAnimationFrame(animate);

    // Release animation and GPU resources

    return () => {
      disposed = true;

      cancelAnimationFrame(animationFrame);

      observer.disconnect();

      hero.removeEventListener(
        "pointerdown",
        handlePointer
      );

      for (const fish of fishList) {
        fish.geometry.dispose();
        fish.material.dispose();
        fish.texture.dispose();
      }

      renderer.dispose();
      renderer.domElement.remove();
    };
  }, [disabled, preferences.theme]);

  if (disabled) return null;

  return (
    <div
      ref={containerRef}
      className="koi-animation"
      aria-hidden="true"
    />
  );
}
