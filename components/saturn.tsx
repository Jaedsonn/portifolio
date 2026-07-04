"use client";

import { useEffect, useRef } from "react";

/**
 * The hero's 3D focal point (spec §4A): Saturn built with three.js. Body + rings
 * use procedural grayscale <canvas> textures (no external assets), tinted with
 * the brand palette (v3) — blue body, green rings — and lit from the side for a
 * terminator, with a soft green rim. Auto-rotates and is drag-to-spin.
 *
 * three.js is imported lazily inside the effect so it never touches SSR and
 * stays out of the initial bundle (spec §9). If WebGL fails, the dark card is
 * left untouched — no crash. Honours prefers-reduced-motion (no auto-rotation).
 */
export function Saturn() {
  const mountRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const mount = mountRef.current;
    if (!mount) return;

    let disposed = false;
    let raf = 0;
    const cleanups: Array<() => void> = [];

    // Saturn body: latitudinal grayscale bands + faint turbulence + one storm.
    function makeBodyTexture() {
      const c = document.createElement("canvas");
      c.width = 1024;
      c.height = 512;
      const g = c.getContext("2d")!;
      for (let y = 0; y < 512; y++) {
        const t = y / 512;
        let v =
          158 +
          Math.sin(t * Math.PI * 16) * 24 +
          Math.sin(t * Math.PI * 41 + 1.3) * 13 +
          Math.sin(t * Math.PI * 6.5 + 0.4) * 12;
        v -= Math.pow(Math.abs(t - 0.5) * 2, 2.2) * 46; // darker toward poles
        v = Math.max(40, Math.min(232, v));
        g.fillStyle = `rgb(${v},${v},${v})`;
        g.fillRect(0, y, 1024, 1);
      }
      for (let i = 0; i < 5200; i++) {
        const x = Math.random() * 1024;
        const y = Math.random() * 512;
        const w = 6 + Math.random() * 26;
        const h = 0.6 + Math.random() * 1.4;
        const v = 150 + (Math.random() * 60 - 30);
        g.fillStyle = `rgba(${v},${v},${v},0.18)`;
        g.fillRect(x, y, w, h);
      }
      const sx = 300;
      const sy = 300;
      const rw = 62;
      const rh = 26;
      const grd = g.createRadialGradient(sx, sy, 0, sx, sy, rw);
      grd.addColorStop(0, "rgba(228,228,228,0.65)");
      grd.addColorStop(0.7, "rgba(190,190,190,0.25)");
      grd.addColorStop(1, "rgba(190,190,190,0)");
      g.save();
      g.translate(sx, sy);
      g.scale(1, rh / rw);
      g.translate(-sx, -sy);
      g.fillStyle = grd;
      g.beginPath();
      g.arc(sx, sy, rw, 0, 6.28);
      g.fill();
      g.restore();
      return c;
    }

    // Ring plane: u across width maps to radius (bands + Cassini/Encke gaps).
    function makeRingTexture() {
      const c = document.createElement("canvas");
      c.width = 1024;
      c.height = 4;
      const g = c.getContext("2d")!;
      for (let x = 0; x < 1024; x++) {
        const t = x / 1024;
        let v =
          150 +
          Math.sin(t * 90) * 34 +
          Math.sin(t * 210 + 1) * 16 +
          (Math.random() * 16 - 8);
        let a = 0.5 + 0.42 * Math.sin(t * 60 + 0.5) + 0.1 * Math.sin(t * 160);
        if (t < 0.04 || t > 0.99) a = 0;
        if (t > 0.44 && t < 0.5) a *= 0.08;
        if (t > 0.7 && t < 0.735) a *= 0.35;
        if (t < 0.14) a *= 0.4;
        a = Math.max(0, Math.min(0.96, a));
        v = Math.max(60, Math.min(235, v));
        g.fillStyle = `rgba(${v},${v},${v},${a})`;
        g.fillRect(x, 0, 1, 4);
      }
      return c;
    }

    (async () => {
      const THREE = await import("three");
      if (disposed) return;
      const el = mountRef.current;
      if (!el || el.clientWidth === 0 || el.clientHeight === 0) return;

      const reduce = window.matchMedia(
        "(prefers-reduced-motion: reduce)",
      ).matches;

      let renderer: import("three").WebGLRenderer;
      try {
        renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
      } catch {
        return; // WebGL unavailable — leave the dark card as-is.
      }

      const w = el.clientWidth;
      const h = el.clientHeight;
      const scene = new THREE.Scene();
      const camera = new THREE.PerspectiveCamera(34, w / h, 0.1, 100);
      camera.position.z = 5.4;
      renderer.setSize(w, h, false);
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
      el.appendChild(renderer.domElement);
      renderer.domElement.style.cssText =
        "width:100%;height:100%;display:block;cursor:grab";

      const R = 0.92;
      const bodyTex = new THREE.CanvasTexture(makeBodyTexture());
      bodyTex.anisotropy = renderer.capabilities.getMaxAnisotropy();
      const body = new THREE.Mesh(
        new THREE.SphereGeometry(R, 96, 96),
        new THREE.MeshStandardMaterial({
          map: bodyTex,
          color: new THREE.Color(0x2f8fd0), // brand blue tint over grayscale bands (v3)
          bumpMap: bodyTex,
          bumpScale: 0.012,
          roughness: 1,
          metalness: 0,
        }),
      );

      const ringTex = new THREE.CanvasTexture(makeRingTexture());
      ringTex.anisotropy = renderer.capabilities.getMaxAnisotropy();
      const inner = R * 1.35;
      const outer = R * 2.3;
      const ringGeo = new THREE.RingGeometry(inner, outer, 180, 2);
      const rpos = ringGeo.attributes.position;
      const ruv = ringGeo.attributes.uv;
      const rv = new THREE.Vector3();
      for (let i = 0; i < rpos.count; i++) {
        rv.fromBufferAttribute(rpos, i);
        ruv.setXY(i, (rv.length() - inner) / (outer - inner), 0.5);
      }
      const rings = new THREE.Mesh(
        ringGeo,
        new THREE.MeshBasicMaterial({
          map: ringTex,
          color: new THREE.Color(0x3ecf92), // brand green tint on the rings (v3)
          transparent: true,
          side: THREE.DoubleSide,
          depthWrite: false,
          opacity: 0.95,
        }),
      );
      rings.rotation.x = -Math.PI / 2;

      const group = new THREE.Group();
      group.add(body);
      group.add(rings);
      group.rotation.z = 0.22; // axial tilt
      group.rotation.x = -0.52; // open rings toward viewer
      scene.add(group);

      const key = new THREE.DirectionalLight(0xffffff, 2.9);
      key.position.set(-2.2, 1.0, 1.7);
      scene.add(key);
      scene.add(new THREE.AmbientLight(0xffffff, 0.17));
      const rim = new THREE.DirectionalLight(0x35c88a, 0.4); // green rim (v3)
      rim.position.set(2.2, -0.6, -1.2);
      scene.add(rim);

      // drag to rotate
      let dragging = false;
      let px = 0;
      let py = 0;
      const dom = renderer.domElement;
      const down = (x: number, y: number) => {
        dragging = true;
        px = x;
        py = y;
        dom.style.cursor = "grabbing";
      };
      const move = (x: number, y: number) => {
        if (!dragging) return;
        const dx = x - px;
        const dy = y - py;
        body.rotation.y += dx * 0.006;
        group.rotation.x = Math.max(
          -1.35,
          Math.min(-0.02, group.rotation.x + dy * 0.005),
        );
        px = x;
        py = y;
      };
      const up = () => {
        dragging = false;
        dom.style.cursor = "grab";
      };
      const onMouseDown = (e: MouseEvent) => down(e.clientX, e.clientY);
      const onMouseMove = (e: MouseEvent) => move(e.clientX, e.clientY);
      const onTouchStart = (e: TouchEvent) =>
        down(e.touches[0].clientX, e.touches[0].clientY);
      const onTouchMove = (e: TouchEvent) => {
        if (dragging && e.touches[0]) move(e.touches[0].clientX, e.touches[0].clientY);
      };
      dom.addEventListener("mousedown", onMouseDown);
      window.addEventListener("mousemove", onMouseMove);
      window.addEventListener("mouseup", up);
      dom.addEventListener("touchstart", onTouchStart, { passive: true });
      window.addEventListener("touchmove", onTouchMove, { passive: true });
      window.addEventListener("touchend", up);
      cleanups.push(() => {
        dom.removeEventListener("mousedown", onMouseDown);
        window.removeEventListener("mousemove", onMouseMove);
        window.removeEventListener("mouseup", up);
        dom.removeEventListener("touchstart", onTouchStart);
        window.removeEventListener("touchmove", onTouchMove);
        window.removeEventListener("touchend", up);
      });

      const ro = new ResizeObserver(() => {
        if (!mountRef.current) return;
        const cw = mountRef.current.clientWidth;
        const ch = mountRef.current.clientHeight;
        if (cw === 0 || ch === 0) return;
        renderer.setSize(cw, ch, false);
        camera.aspect = cw / ch;
        camera.updateProjectionMatrix();
      });
      ro.observe(el);
      cleanups.push(() => ro.disconnect());

      const animate = () => {
        raf = requestAnimationFrame(animate);
        if (!dragging && !reduce) {
          body.rotation.y += 0.0016;
          body.rotation.x += (0 - body.rotation.x) * 0.01;
        }
        renderer.render(scene, camera);
      };
      animate();

      cleanups.push(() => {
        cancelAnimationFrame(raf);
        renderer.dispose();
        bodyTex.dispose();
        ringTex.dispose();
        ringGeo.dispose();
        if (dom.parentNode) dom.parentNode.removeChild(dom);
      });
    })();

    return () => {
      disposed = true;
      cleanups.forEach((fn) => fn());
    };
  }, []);

  return <div ref={mountRef} className="absolute inset-0 h-full w-full" />;
}
