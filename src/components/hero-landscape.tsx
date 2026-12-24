"use client";

import { Pause, Play } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { preload } from "react-dom";
import { Button } from "@/components/ui/button";
import { mountDither } from "@/lib/hero-dither";

const photo = "/images/gothic-town-hero.webp";
const footerPhoto = "/images/gothic-foundation-roots-v2.webp";

export function HeroLandscape() {
  preload(photo, { as: "image" });

  const landscapeRef = useRef<HTMLDivElement>(null);
  const sceneRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const renderer = useRef<ReturnType<typeof mountDither>>(null);
  const [ready, setReady] = useState(false);
  const [paused, setPaused] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const canvas = canvasRef.current;
    const landscape = landscapeRef.current;
    const scene = sceneRef.current;
    const hero = landscape?.parentElement;
    if (!canvas || !landscape || !scene || !hero) return;

    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const syncPreference = () => setReducedMotion(motion.matches);
    syncPreference();
    motion.addEventListener("change", syncPreference);
    renderer.current = mountDither(canvas, photo, () => setReady(true), motion);
    const stopTrackingScroll = trackHeroScroll(hero, landscape, scene, motion);
    const followPointer = (event: PointerEvent) => {
      if (event.pointerType === "mouse" && !motion.matches) {
        renderer.current?.highlight(event.clientX, event.clientY);
      }
    };
    const clearHighlight = () => renderer.current?.clearHighlight();
    hero.addEventListener("pointermove", followPointer);
    hero.addEventListener("pointerleave", clearHighlight);
    window.addEventListener("scroll", clearHighlight, { passive: true });

    return () => {
      motion.removeEventListener("change", syncPreference);
      hero.removeEventListener("pointermove", followPointer);
      hero.removeEventListener("pointerleave", clearHighlight);
      window.removeEventListener("scroll", clearHighlight);
      stopTrackingScroll();
      renderer.current?.dispose();
      renderer.current = null;
    };
  }, []);

  function toggleAnimation() {
    const nextPaused = !paused;
    renderer.current?.setPaused(nextPaused);
    setPaused(nextPaused);
  }

  return (
    <>
      <div ref={landscapeRef} className="hero-landscape" data-ready={ready} aria-hidden="true">
        <div ref={sceneRef} className="hero-landscape-scene">
          <canvas ref={canvasRef} className="hero-landscape-canvas" />
        </div>
      </div>
      {ready && !reducedMotion && (
        <Button
          type="button"
          variant="outline"
          size="icon"
          className="hero-motion-control"
          onClick={toggleAnimation}
          aria-label={paused ? "Resume background animation" : "Pause background animation"}
          title={paused ? "Resume background animation" : "Pause background animation"}
        >
          {paused ? <Play aria-hidden="true" /> : <Pause aria-hidden="true" />}
        </Button>
      )}
    </>
  );
}

export function FooterLandscape() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    let renderer: ReturnType<typeof mountDither> = null;
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      observer.disconnect();
      renderer = mountDither(canvas, footerPhoto, () => {
        canvas.dataset.ready = "true";
      }, window.matchMedia("(prefers-reduced-motion: reduce)"), false);
    }, { rootMargin: "200px" });
    observer.observe(canvas);

    return () => {
      observer.disconnect();
      renderer?.dispose();
    };
  }, []);

  return (
    <div className="footer-landscape pointer-events-none absolute inset-0" aria-hidden="true">
      <canvas ref={canvasRef} className="footer-landscape-canvas absolute" />
    </div>
  );
}

function trackHeroScroll(hero: HTMLElement, landscape: HTMLElement, scene: HTMLElement, motion: MediaQueryList) {
  const main = hero.closest("main");
  const styles = getComputedStyle(scene);
  const fadeDistance = Number(styles.getPropertyValue("--hero-scroll-range-px"));
  const backgroundRate = Number(styles.getPropertyValue("--hero-background-scroll-rate"));
  const titleRate = Number(styles.getPropertyValue("--hero-title-scroll-rate"));
  const titleLimit = Number(styles.getPropertyValue("--hero-title-scroll-limit-px"));
  let frame = 0;

  function update() {
    frame = 0;
    const scroll = Math.min(fadeDistance, Math.max(0, window.scrollY));
    const top = landscape.getBoundingClientRect().top;
    const dpr = window.devicePixelRatio || 1;
    const alignedTop = Math.round((top + scroll * backgroundRate) * dpr) / dpr;

    scene.style.setProperty("--hero-scroll-y", `${alignedTop - top}px`);
    scene.style.setProperty("--hero-scroll-visibility", String(1 - scroll / fadeDistance));
    hero.style.setProperty("--hero-title-scroll-y", `${-Math.min(titleLimit, scroll * titleRate)}px`);
    main?.style.setProperty("--hero-scrolled", `${scroll}px`);
  }

  function scheduleUpdate() {
    if (!motion.matches && !frame) frame = requestAnimationFrame(update);
  }

  function clearUpdate() {
    cancelAnimationFrame(frame);
    frame = 0;
    scene.style.removeProperty("--hero-scroll-y");
    scene.style.removeProperty("--hero-scroll-visibility");
    hero.style.removeProperty("--hero-title-scroll-y");
    main?.style.removeProperty("--hero-scrolled");
  }

  function syncMotion() {
    if (motion.matches) clearUpdate();
    else scheduleUpdate();
  }

  window.addEventListener("scroll", scheduleUpdate, { passive: true });
  window.addEventListener("resize", scheduleUpdate);
  motion.addEventListener("change", syncMotion);
  syncMotion();

  return () => {
    window.removeEventListener("scroll", scheduleUpdate);
    window.removeEventListener("resize", scheduleUpdate);
    motion.removeEventListener("change", syncMotion);
    clearUpdate();
  };
}
