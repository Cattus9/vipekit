"use client";

import { ArrowUp, Check, MousePointer2, RotateCcw, Terminal } from "lucide-react";
import { animate, motion, useInView, useMotionValue, useMotionValueEvent, useTransform, type MotionValue } from "motion/react";
import Image from "next/image";
import { preload } from "react-dom";
import { useEffect, useRef, useState } from "react";
import { IconMorph } from "@/components/arc/icon-morph/icon-morph";
import { Loader } from "@/components/motion/loader";
import { Safari } from "@/components/ui/safari";
import { spireSkillId } from "@/lib/vipekit-repo";
import { CafePreview } from "./cafe-preview";

const prompt = `Use ${spireSkillId} to build a café landing page with a menu and opening hours.`;
const cues = {
  start: 0, copied: 1500, terminal: 2400, pasted: 3250, installed: 4350,
  typing: 4850, typed: 7290, sent: 7960, styling: 9050, result: 10400,
};
const chapters = [
  { name: "Install", start: cues.start, still: cues.pasted },
  { name: "Prompt", start: cues.installed, still: cues.typed },
  { name: "Build", start: cues.sent, still: cues.styling },
  { name: "Result", start: cues.result, still: cues.result },
];

// One playback clock keeps the clicks, keystrokes and progress in sync when paused or seeking.
function cueAt(ms: number) {
  return Object.values(cues).findLast((at) => ms >= at) ?? 0;
}

export function SkillPreview({ command }: { command: string }) {
  const frame = useRef<HTMLDivElement>(null);
  const visible = useInView(frame, { amount: 0.48 });
  if (visible) preload("/images/lento-pour.webp", { as: "image" });
  const time = useMotionValue(0);
  const [cue, setCue] = useState(0);
  const [paused, setPaused] = useState(false);
  const [reduced, setReduced] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [seekId, setSeekId] = useState(0);
  const finished = cue === cues.result;
  const running = visible && !paused && !hidden && !finished && !reduced;
  const chapter = chapters.findLastIndex(({ start }) => cue >= start);
  const progress = useTransform(time, [0, cues.result], [0, 1]);
  useMotionValueEvent(time, "change", (ms) => {
    const next = cueAt(ms);
    if (next !== cue) setCue(next);
  });

  useEffect(() => {
    const preference = matchMedia("(prefers-reduced-motion: reduce)");
    function sync() {
      setReduced(preference.matches);
      if (preference.matches) time.set(cues.result);
    }
    const visibility = () => setHidden(document.hidden);
    sync();
    visibility();
    preference.addEventListener("change", sync);
    document.addEventListener("visibilitychange", visibility);
    return () => {
      preference.removeEventListener("change", sync);
      document.removeEventListener("visibilitychange", visibility);
    };
  }, [time]);

  useEffect(() => {
    if (!running) return;
    const playback = animate(time, cues.result, {
      duration: (cues.result - time.get()) / 1000,
      ease: "linear",
    });
    return () => playback.stop();
  }, [running, time, seekId]);

  function seek(index: number) {
    const target = chapters[index];
    time.stop();
    setPaused(false);
    setSeekId((id) => id + 1);
    time.set(reduced ? target.still : target.start);
  }

  const action = finished ? "Replay walkthrough" : paused ? "Play walkthrough" : "Pause walkthrough";
  return (
    <div ref={frame} className="walkthrough" data-running={running}>
      <p className="sr-only">
        Simulated agent session. Copy the Vipekit command, run it in your project terminal, then ask your agent to build a café landing page with a menu and opening hours. Select Result to try the example.
      </p>
      <h2 className="sr-only">Building a café website with Vipekit</h2>
      <Safari controls={!reduced && (
        <button type="button" className="film-toggle" aria-label={action} title={action}
          onClick={() => finished ? seek(0) : setPaused(!paused)}>
          {finished ? <RotateCcw className="size-4" /> : <IconMorph name="play" state={!paused} size={17} />}
        </button>
      )}>
        <div className="film-stage">
          {finished ? <CafePreview /> : (
            <div aria-hidden="true" className="film-screen">
              <Engraving />
              {cue < cues.terminal ? (
                <div className="install-scene">
                  <div className="mb-6 flex items-center justify-center gap-2 font-display text-3xl font-medium tracking-tight">
                    <Image src="/images/falconIc.png" alt="" width={44} height={44} /> Vipekit
                  </div>
                  <div className="demo-command">
                    <span className="home-highlight">$</span>
                    <code className="min-w-0 wrap-anywhere">{command}</code>
                    <span className="copy-target" data-done={cue >= cues.copied}>
                      <IconMorph name="copy" state={cue >= cues.copied} size={20} />
                      <DemoCursor time={time} click={cues.copied} />
                    </span>
                  </div>
                </div>
              ) : <AgentScene time={time} command={command} cue={cue} running={running} />}
            </div>
          )}
        </div>
        <div className="film-controls">
          <motion.div className="film-progress" style={{ scaleX: progress }} />
          <div role="group" aria-label="Walkthrough chapters" className="flex">
            {chapters.map(({ name }, index) => (
              <button key={name} type="button" aria-pressed={index === chapter} onClick={() => seek(index)}>
                {name}
              </button>
            ))}
          </div>
        </div>
      </Safari>
    </div>
  );
}

function DemoCursor({ time, click, paste = false }: { time: MotionValue<number>; click: number; paste?: boolean }) {
  const path = [click - 1050, click - 300, click - 100, click, click + 150, click + 550];
  const x = useTransform(time, path, [paste ? 110 : -130, paste ? 14 : -7, 0, 0, 0, 12]);
  const y = useTransform(time, path, [85, 8, 0, 0, 0, 10]);
  const scale = useTransform(time, path, [1, 1, 1, 0.76, 1, 1]);
  const opacity = useTransform(time, [click - 1100, click - 850, click + 200, click + 530], [0, 1, 1, 0]);
  return (
    <motion.span className="film-pointer" data-paste={paste} style={{ x, y, scale, opacity }}>
      <MousePointer2 className="size-8" strokeWidth={1.25} />
    </motion.span>
  );
}

function AgentScene({ time, command, cue, running }: {
  time: MotionValue<number>; command: string; cue: number; running: boolean;
}) {
  const text = useTransform(time, (ms) =>
    prompt.slice(0, Math.max(0, Math.floor(prompt.length * (ms - cues.typing) / (cues.typed - cues.typing))))
  );
  const sent = cue >= cues.sent;
  return (
    <div className="agent-scene">
      <div className="flex items-center gap-2 text-sm font-medium">
        <Terminal className="size-4" /> cafe-site
        <span className="ml-auto text-xs text-muted-foreground">Coding agent</span>
      </div>
      <div className="agent-terminal">
        <div className="relative flex gap-2">
          <span className="home-highlight">$</span>
          {cue >= cues.pasted ? <code className="min-w-0 wrap-anywhere">{command}</code> : <span className="typing-caret" />}
          <DemoCursor time={time} click={cues.pasted} paste />
        </div>
        <div className="mt-3 flex h-5 items-center gap-2">
          {cue >= cues.installed && <><Check className="size-4" /> {spireSkillId} installed</>}
        </div>
      </div>
      <div className="agent-composer">
        <p><motion.span>{text}</motion.span>{!sent && cue >= cues.installed && <span className="typing-caret" />}</p>
        <div className="mt-3 flex items-center gap-2 text-xs text-muted-foreground">
          {sent && (running ? <Loader variant="dither" size={16} speed={1.1} className="home-highlight" /> : <span>◇</span>)}
          {sent ? (cue >= cues.styling ? "Building the menu…" : "Reading SKILL.md…") : "Agent"}
          <span className="send-target" data-ready={cue >= cues.typing && !sent}>
            <ArrowUp className="size-4" />
            <DemoCursor time={time} click={cues.sent} />
          </span>
        </div>
      </div>
    </div>
  );
}

// Static engraved lines keep the command legible while the simulated pointer moves.
function Engraving() {
  return (
    <svg className="film-engraving" viewBox="0 0 1100 500" preserveAspectRatio="none" fill="none">
      {Array.from({ length: 38 }, (_, i) => (
        <path key={i} stroke="currentColor" strokeWidth=".85" opacity={0.65 - i * 0.014}
          d={`M-10 ${52 + i * 7} C${235 - i * 4} ${96 + i * 8}, ${110 + i * 6} ${580 - i * 5}, 620 ${531 + i * 5}
              M1110 ${456 - i * 8} C${865 + i * 4} ${400 - i * 9}, ${970 - i * 7} ${-96 + i * 6}, 450 ${-42 - i * 5}`} />
      ))}
    </svg>
  );
}
