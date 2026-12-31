
import { useEffect, useRef } from "react";
import { useAccessibility } from "../../context/AccessibilityContext";

export default function FloatingPetals() {
  const canvasRef = useRef(null);

  const {
    preferences,
    effectiveReducedMotion,
  } = useAccessibility();

  const disabled =
    effectiveReducedMotion ||
    preferences.distractionFree ||
    preferences.highContrast;

  useEffect(() => {
    const canvas = canvasRef.current;

    if (!canvas || disabled) return;

    const ctx = canvas.getContext("2d");
    const hero = canvas.closest(".garden-hero");

    if (!ctx || !hero) return;

    let width = 0;
    let height = 0;
    let animationFrame;
    let lastTime = performance.now();

    const petals = [];

    function resize() {
      width = canvas.clientWidth;
      height = canvas.clientHeight;

      const ratio = Math.min(
        window.devicePixelRatio || 1,
        2
      );

      canvas.width = width * ratio;
      canvas.height = height * ratio;

      ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
    }

    const observer = new ResizeObserver(resize);

    observer.observe(canvas);
    resize();

    function createPetal(floating = false) {
      const landingX =
        0.55 + Math.random() * 0.35;

      const landingY =
        0.66 + Math.random() * 0.22;

      return {
        x: landingX,
        y: floating ? landingY : -0.04,
        landingY,
        size: 4 + Math.random() * 5,
        speed: 0.035 + Math.random() * 0.025,
        rotation: Math.random() * Math.PI * 2,
        rotationSpeed: 0.3 + Math.random() * 0.4,
        phase: Math.random() * Math.PI * 2,
        floating,
        age: 0,
        lifetime: 25 + Math.random() * 20,
      };
    }

    // Initial petals already floating on the pond

    for (let i = 0; i < 10; i++) {
      petals.push(createPetal(true));
    }

    // Additional petals falling toward the pond

    for (let i = 0; i < 5; i++) {
      const petal = createPetal();

      petal.y = Math.random() * 0.45;

      petals.push(petal);
    }

    function drawPetal(petal) {
      ctx.save();

      ctx.translate(
        petal.x * width,
        petal.y * height
      );

      ctx.rotate(petal.rotation);

      if (petal.floating) {
        ctx.scale(1, 0.55);
      }

      const s = petal.size;

      const gradient = ctx.createLinearGradient(
        -s, -s, s, s
      );

      gradient.addColorStop(0, "#FFF0F5");
      gradient.addColorStop(0.5, "#EAC8D3");
      gradient.addColorStop(1, "#C98CA5");

      ctx.fillStyle = gradient;

      ctx.globalAlpha =
        preferences.theme === "dark" ? 0.65 : 0.9;

      if (petal.floating) {
        ctx.globalAlpha *= Math.min(
          1,
          Math.max(
            0,
            (petal.lifetime - petal.age) / 4
          )
        );
      }

      ctx.beginPath();

      ctx.moveTo(0, s);

      ctx.bezierCurveTo(
        -s * 1.2, 0,
        -s, -s,
        -s * 0.2, -s
      );

      ctx.lineTo(0, -s * 0.7);
      ctx.lineTo(s * 0.3, -s);

      ctx.bezierCurveTo(
        s * 1.1, -s,
        s, 0,
        0, s
      );

      ctx.closePath();
      ctx.fill();

      ctx.restore();
    }

    function animate(now) {
      const dt = Math.min(
        (now - lastTime) / 1000,
        0.05
      );

      lastTime = now;

      ctx.clearRect(0, 0, width, height);

      for (let i = 0; i < petals.length; i++) {
        const petal = petals[i];

        petal.age += dt;

        if (!petal.floating) {
          // Falling through the air

          petal.y += petal.speed * dt;

          petal.x +=
            Math.sin(now * 0.001 + petal.phase)
            * 0.006 * dt;

          petal.rotation +=
            petal.rotationSpeed * dt;

          if (petal.y >= petal.landingY) {
            petal.y = petal.landingY;
            petal.floating = true;
            petal.age = 0;

            // Notify the water shader

            hero.dispatchEvent(
              new CustomEvent("petal-landed", {
                detail: {
                  x: petal.x,
                  y: petal.y,
                },
              })
            );
          }
        } else {
          // Floating with gentle water currents

          petal.x +=
            (0.002 +
              Math.sin(
                now * 0.0004 + petal.phase
              ) * 0.0015) * dt;

          petal.y +=
            Math.cos(
              now * 0.0005 + petal.phase
            ) * 0.001 * dt;

          petal.rotation += 0.12 * dt;

          if (
            petal.x > 0.98 ||
            petal.age > petal.lifetime
          ) {
            petals[i] = createPetal();
            continue;
          }
        }

        drawPetal(petal);
      }

      animationFrame =
        requestAnimationFrame(animate);
    }

    animationFrame =
      requestAnimationFrame(animate);

    return () => {
      cancelAnimationFrame(animationFrame);
      observer.disconnect();
    };
  }, [disabled, preferences.theme]);

  if (disabled) return null;

  return (
    <canvas
      ref={canvasRef}
      className="floating-petals"
      aria-hidden="true"
    />
  );
}
