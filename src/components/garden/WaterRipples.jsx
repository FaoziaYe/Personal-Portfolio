
import { useEffect, useRef } from "react";
import * as THREE from "three";
import { useAccessibility } from "../../context/AccessibilityContext";

export default function WaterRipples({ transition }) {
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
    let animationFrame = null;
    let texture = null;
    let nightTexture = null;
    let renderer;

    // Initialize WebGL with a transparent background

    try {
      renderer = new THREE.WebGLRenderer({
        alpha: true,
        antialias: false,
      });
    } catch {
      // Keep the static garden if WebGL is unavailable
      return;
    }

    renderer.setPixelRatio(
      Math.min(window.devicePixelRatio, 1.5)
    );

    renderer.setClearColor(0x000000, 0);

    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();

    const camera = new THREE.OrthographicCamera(
      -1, 1, 1, -1, 0, 10
    );

    camera.position.z = 1;

    const maxRipples = 6;

    const ripplePositions = Array.from(
      { length: maxRipples },
      () => new THREE.Vector2(-10, -10)
    );

    const rippleTimes = new Float32Array(maxRipples);
    rippleTimes.fill(-100);

    let rippleIndex = 0;

    function addRipple(x, y) {
    ripplePositions[rippleIndex].set(x, y);

    rippleTimes[rippleIndex] =
        (performance.now() - startTime) / 1000;

    rippleIndex =
        (rippleIndex + 1) % maxRipples;
    }

    function handlePetalLanding(event) {
    if (!texture) return;

    const { x, y } = event.detail;

    addRipple(x, 1 - y);
    }

    const startTime = performance.now();

    const uniforms = {
      uTexture: { value: null },
      uNightTexture: { value: null },
      uNightImageSize: {
      value: new THREE.Vector2(1, 1),
      },
      uTime: { value: 0 },
      uResolution: {
        value: new THREE.Vector2(1, 1),
      },
      uImageSize: {
        value: new THREE.Vector2(1, 1),
      },
      uRipplePositions: {
        value: ripplePositions,
      },
      uRippleTimes: {
        value: rippleTimes,
      },
      uNight: {
        value: transition.current.value,
      },
    };

    const geometry = new THREE.PlaneGeometry(2, 2);

    const material = new THREE.ShaderMaterial({
      uniforms,
      transparent: true,
      depthWrite: false,

      vertexShader: `
        varying vec2 vUv;

        void main() {
          vUv = uv;

          gl_Position =
            projectionMatrix *
            modelViewMatrix *
            vec4(position, 1.0);
        }
      `,

      fragmentShader: `
        uniform sampler2D uTexture;
        uniform sampler2D uNightTexture;
        uniform vec2 uNightImageSize;
        uniform float uTime;
        uniform vec2 uResolution;
        uniform vec2 uImageSize;
        uniform vec2 uRipplePositions[6];
        uniform float uRippleTimes[6];
        uniform float uNight;

        varying vec2 vUv;

        vec2 coverUV(vec2 uv, vec2 imageSize) {
          float screenRatio =
            uResolution.x / uResolution.y;

          float imageRatio =
            imageSize.x / imageSize.y;

          vec2 scale = vec2(1.0);

          if (screenRatio > imageRatio) {
            scale.y = imageRatio / screenRatio;
          } else {
            scale.x = screenRatio / imageRatio;
          }

          return (uv - 0.5) * scale + 0.5;
        }

        void main() {
          vec2 uv = vUv;
          // Gradually restrict movement to the pond
            
          float pondMask =
            1.0 - smoothstep(0.40, 0.53, uv.y);
            
          // Gentle natural water currents
          float flowX =
            sin(uv.y * 45.0 + uTime * 0.8) * 0.0025 +
            cos(uv.x * 32.0 - uTime * 0.6) * 0.0015;

          float flowY =
            cos(uv.x * 38.0 + uTime * 0.7) * 0.002 +
            sin(uv.y * 28.0 - uTime * 0.5) * 0.001;

          // Continuous surface distortion
          vec2 distortion =
            vec2(flowX, flowY) * pondMask;

          float visibility = 1.0;

          float aspect =
            uResolution.x / uResolution.y;

          for (int i = 0; i < 6; i++) {
            float age = uTime - uRippleTimes[i];

            if (age >= 0.0 && age < 2.8) {
              vec2 delta =
                uv - uRipplePositions[i];

              delta.x *= aspect;

              float distanceFromCenter =
                length(delta);

              float radius = age * 0.20;

              float wave = sin(
                (distanceFromCenter - radius) * 100.0
              );

              float envelope = exp(
                -pow(
                  (distanceFromCenter - radius) / 0.035,
                  2.0
                )
              );

              float fade =
                1.0 - smoothstep(0.0, 2.8, age);

              vec2 direction =
                delta / max(distanceFromCenter, 0.001);

              direction.x /= aspect;

              distortion +=
                direction *
                wave *
                envelope *
                fade *
                0.012;

              visibility = max(
                visibility,
                envelope * fade
              );
            }
          }

          vec2 dayUV =
            coverUV(uv + distortion, uImageSize);

          vec2 nightUV =
            coverUV(uv + distortion, uNightImageSize);

          vec4 dayColor = texture2D(
            uTexture,
            clamp(dayUV, 0.0, 1.0)
            );

          vec4 nightColor = texture2D(
            uNightTexture,
            clamp(nightUV, 0.0, 1.0)
            );

          vec4 color = mix(
            dayColor,
            nightColor,
            uNight
            );

          // Gentle moving sunlight reflections
            float shimmer = sin(
            uv.x * 65.0 +
            sin(uv.y * 40.0 + uTime * 0.5) * 2.0 +
            uTime * 0.8
            );

            float reflection =
            pow(max(shimmer, 0.0), 8.0);

            vec3 reflectionColor = mix(
                vec3(1.0, 0.88, 0.65),
                vec3(0.65, 0.82, 1.0),
                uNight
            );

                color.rgb +=
                reflectionColor *
                reflection *
                pondMask *
                0.025;

          // Fade effects near the upper pond boundary

          float waterMask =
            1.0 - smoothstep(0.43, 0.55, uv.y);

          gl_FragColor = vec4(
            color.rgb,
            visibility * waterMask
          );
        }
      `,
    });

    const mesh = new THREE.Mesh(geometry, material);
    scene.add(mesh);

    // Match the dimensions of the garden

    function resize() {
      const width = container.clientWidth;
      const height = container.clientHeight;

      if (!width || !height) return;

      renderer.setSize(width, height);

      uniforms.uResolution.value.set(width, height);
    }

    const resizeObserver = new ResizeObserver(resize);
    resizeObserver.observe(container);

    hero.removeEventListener(
    "petal-landed",
    handlePetalLanding
    );
    hero.addEventListener(
    "petal-landed",
    handlePetalLanding
    );

    resize();

    // Render only while ripples are active

    function animate() {
        if (disposed) return;

        uniforms.uTime.value =
            (performance.now() - startTime) / 1000;

        uniforms.uNight.value =
            transition.current.value;

        renderer.render(scene, camera);

        animationFrame = requestAnimationFrame(animate);
        }
    // Create a ripple at the pointer position

    function createRipple(event) {
      if (!texture) return;

      // Do not interfere with portfolio controls

      if (
        event.target.closest(
          "a, button, input, label, select, textarea, dialog"
        )
      ) {
        return;
      }

      const rect = container.getBoundingClientRect();

      const x =
        (event.clientX - rect.left) / rect.width;

      const y =
        1 - (event.clientY - rect.top) / rect.height;

      // Restrict interaction to the approximate pond area

      if (x < 0 || x > 1 || y < 0 || y > 0.48) {
        return;
      }

      ripplePositions[rippleIndex].set(x, y);

      rippleTimes[rippleIndex] =
        (performance.now() - startTime) / 1000;

      rippleIndex =
        (rippleIndex + 1) % maxRipples;

      if (animationFrame === null) {
        animationFrame =
          requestAnimationFrame(animate);
      }
    }

    // Load the same image used by the garden background

    
    const loader = new THREE.TextureLoader();

    function startWhenReady() {
    if (disposed || !texture || !nightTexture) {
        return;
    }

    uniforms.uTexture.value = texture;
    uniforms.uNightTexture.value = nightTexture;

    uniforms.uImageSize.value.set(
        texture.image.width,
        texture.image.height
    );

    uniforms.uNightImageSize.value.set(
        nightTexture.image.width,
        nightTexture.image.height
    );

    hero.addEventListener(
        "pointerdown",
        createRipple
    );

    if (animationFrame === null) {
        animationFrame =
        requestAnimationFrame(animate);
    }
    }

    loader.load(
    "/images/garden-day-clean.png",
    (loadedTexture) => {
        if (disposed) {
        loadedTexture.dispose();
        return;
        }

        texture = loadedTexture;

        startWhenReady();
    },
    undefined,
    () => console.warn("Day texture unavailable.")
    );

    loader.load(
    "/images/garden-night.png",
    (loadedTexture) => {
        if (disposed) {
        loadedTexture.dispose();
        return;
        }

        nightTexture = loadedTexture;

        startWhenReady();
    },
    undefined,
    () => console.warn("Night texture unavailable.")
    );


    // Release resources when the component is removed

    return () => {
      disposed = true;

      if (animationFrame !== null) {
        cancelAnimationFrame(animationFrame);
      }

      hero.removeEventListener(
        "pointerdown",
        createRipple
      );

      resizeObserver.disconnect();

      geometry.dispose();
      material.dispose();
      texture?.dispose();
      nightTexture?.dispose();
      hero.removeEventListener(
        "petal-landed",
        handlePetalLanding
     );
      renderer.dispose();

      renderer.domElement.remove();
    };
  }, [disabled, transition]);

  if (disabled) return null;

  return (
    <div
      ref={containerRef}
      className="water-ripple-canvas"
      aria-hidden="true"
    />
  );
}
