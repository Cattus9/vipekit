"use client";

import { useEffect, useRef, useState } from "react";
import { useInView } from "motion/react";
import { ArrowUpRight } from "lucide-react";
import { IconMorph, type IconMorphName } from "@/components/arc/icon-morph/icon-morph";
import { ImageCompare } from "@/components/arc/image-compare/image-compare";
import { Sparkline } from "@/components/charts/sparkline";
import { mountDither } from "@/lib/hero-dither";

function Source({ title, href, library }: { title: string; href: string; library: string }) {
  return (
    <h3>
      <a href={href} target="_blank" rel="noopener noreferrer"
        className="flex min-h-12 items-center justify-between gap-2 rounded-sm text-base font-medium tracking-tight hover:underline">
        {title}
        <span className="flex items-center gap-1 font-sans text-xs tracking-normal text-muted-foreground">
          {library} <ArrowUpRight aria-hidden="true" className="size-4" />
        </span>
      </a>
    </h3>
  );
}

function LandscapeCompare() {
  const canvas = useRef<HTMLCanvasElement>(null);
  const visible = useInView(canvas, { once: true, margin: "240px" });
  useEffect(() => {
    if (!visible || !canvas.current) return;
    const renderer = mountDither(canvas.current, "/images/tetons.jpg", () => {},
      matchMedia("(prefers-reduced-motion: reduce)"), false);
    return () => renderer?.dispose();
  }, [visible]);

  return (
    <ImageCompare
      className="landscape-compare"
      label="Original landscape and blue dither"
      before={<img src="/images/tetons.jpg" loading="lazy" decoding="async" alt="Mountain skyline" />}
      after={<canvas ref={canvas} className="size-full" aria-hidden="true" />}
      labels={["Original", "Dither"]}
      aspectRatio="auto"
    />
  );
}

const visits = [385, 308, 474, 390, 530, 494, 348, 367, 420, 419, 582, 519, 621, 678,
  504, 517, 730, 681, 585, 640, 664, 810, 595, 633, 720, 665, 901, 828, 812, 985];

function TrafficSample() {
  const [days, setDays] = useState(30);
  const data = visits.slice(-days);
  return (
    <div className="traffic-sample">
      <div className="mb-4 flex items-center justify-between gap-1 text-xs text-muted-foreground">
        <span>Daily visits · Sample</span>
        <div className="flex" role="group" aria-label="Sample period">
          {[7, 30].map((count) => (
            <button key={count} type="button" aria-pressed={days === count}
              onClick={() => setDays(count)}>{count}D</button>
          ))}
        </div>
      </div>
      <Sparkline interactive variant="area" data={data} height={84} strokeWidth={2}
        label={`Daily visits, last ${days} days`} labels={data.map((_, i) => `Jun ${31 - days + i}`)}
        color="var(--home-blue)" />
    </div>
  );
}

function ToggleIcon({ name }: { name: IconMorphName }) {
  const [on, setOn] = useState(false);
  return (
    <button type="button" aria-pressed={on} aria-label={`Animate ${name} icon`} onClick={() => setOn(!on)}>
      <IconMorph name={name} state={on} size={26} strokeWidth={1.6} />
    </button>
  );
}

export function CatalogShowcase() {
  return (
    <div className="catalog-grid">
      <article className="landscape-sample">
        <LandscapeCompare />
        <Source title="Image compare" library="Arc UI" href="https://uiarc.dev/components/image-compare" />
      </article>
      <article className="min-w-0">
        <TrafficSample />
        <Source title="Sparkline" library="beUI" href="https://beui.dev/charts/sparkline" />
      </article>
      <article className="min-w-0">
        <div className="icon-sample">
          {(["theme", "heart", "bell", "play", "menu"] as const).map((name) => <ToggleIcon key={name} name={name} />)}
        </div>
        <Source title="Icon morph" library="Arc UI" href="https://uiarc.dev/components/icon-morph" />
      </article>
    </div>
  );
}
