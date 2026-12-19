
(function () {
    "use strict";

    function initSnow() {
        if (document.getElementById("hedon-snow-effect")) return;

        const CONFIG = {
            mobileParticles: 40,
            desktopParticles: 90,
            minSize: 1,
            maxSize: 3.5,
            speed: 0.8,
            wind: 0.3,
            opacity: 0.8,
            zIndex: 9999,
            fps: 30
        };

        if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

        const canvas = document.createElement("canvas");
        canvas.id = "hedon-snow-effect";
        canvas.setAttribute("aria-hidden", "true");

        Object.assign(canvas.style, {
            position: "fixed",
            inset: "0",
            width: "100%",
            height: "100%",
            pointerEvents: "none",
            zIndex: String(CONFIG.zIndex)
        });

        document.body.appendChild(canvas);

        const ctx = canvas.getContext("2d");

        if (!ctx) {
            canvas.remove();
            return;
        }

        let width, height;
        let flakes = [];
        let animationId = null;
        let lastFrame = 0;

        function random(min, max) {
            return Math.random() * (max - min) + min;
        }

        function createFlake(initial) {
            return {
                x: random(0, width),
                y: initial ? random(0, height) : -10,
                size: random(CONFIG.minSize, CONFIG.maxSize),
                speed: random(0.6, 1.8) * CONFIG.speed,
                drift: random(-0.4, 0.4),
                opacity: random(0.25, CONFIG.opacity),
                phase: random(0, Math.PI * 2)
            };
        }

        function resize() {
            width = window.innerWidth;
            height = window.innerHeight;

            const dpr = Math.min(window.devicePixelRatio || 1, 2);

            canvas.width = Math.round(width * dpr);
            canvas.height = Math.round(height * dpr);

            ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

            const count = width <= 768
                ? CONFIG.mobileParticles
                : CONFIG.desktopParticles;

            flakes = Array.from(
                { length: count },
                () => createFlake(true)
            );
        }

        function animate(time) {
            animationId = null;

            if (document.hidden) return;

            if (time - lastFrame >= 1000 / CONFIG.fps - 1) {
                lastFrame = time;

                ctx.clearRect(0, 0, width, height);

                flakes.forEach((flake, index) => {
                    flake.phase += 0.015;
                    flake.y += flake.speed;

                    flake.x += Math.sin(flake.phase) * CONFIG.wind
                        + flake.drift;

                    ctx.beginPath();
                    ctx.fillStyle = `rgba(255,255,255,${flake.opacity})`;

                    ctx.arc(
                        flake.x,
                        flake.y,
                        flake.size,
                        0,
                        Math.PI * 2
                    );

                    ctx.fill();

                    if (flake.y > height + 10) {
                        flakes[index] = createFlake(false);
                    }

                    if (flake.x > width + 10) flake.x = -10;
                    if (flake.x < -10) flake.x = width + 10;
                });
            }

            animationId = requestAnimationFrame(animate);
        }

        function start() {
            if (animationId === null && !document.hidden) {
                animationId = requestAnimationFrame(animate);
            }
        }

        document.addEventListener("visibilitychange", function () {
            if (document.hidden) {
                if (animationId !== null) {
                    cancelAnimationFrame(animationId);
                    animationId = null;
                }
            } else {
                start();
            }
        });

        window.addEventListener("resize", resize, { passive: true });

        resize();
        start();
    }

    if (document.readyState === "loading") {
        document.addEventListener("DOMContentLoaded", initSnow, {
            once: true
        });
    } else {
        initSnow();
    }
})();
