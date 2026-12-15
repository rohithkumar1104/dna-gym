import { useEffect, useRef, useState, useCallback } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowDown } from 'lucide-react';
import { SCROLL_BEATS } from '../data/gymData';

gsap.registerPlugin(ScrollTrigger);

const TOTAL_FRAMES = 96;

function getFrameUrl(index) {
  const num = String(index + 1).padStart(3, '0');
  return `/animations/ezgif-frame-${num}.jpg`;
}

export default function ScrollShowcase({ onCompletionChange }) {
  const trackRef = useRef(null);
  const canvasRef = useRef(null);
  const imagesRef = useRef(new Array(TOTAL_FRAMES).fill(null));
  const targetFrameRef = useRef(0);
  const renderedFrameRef = useRef(-1);
  const completedRef = useRef(false);

  const [activeBeatIndex, setActiveBeatIndex] = useState(0);
  const [hasScrolled, setHasScrolled] = useState(false);

  // Draw frame using strict zero-crop proportional scaling (Math.min)
  const drawFrame = useCallback((frameIndex) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d', { alpha: false });
    if (!ctx) return;

    const images = imagesRef.current;
    let img = images[frameIndex];

    if (!img || !img.complete || img.naturalWidth === 0) {
      let bestOffset = Infinity;
      for (let i = 0; i < TOTAL_FRAMES; i++) {
        const candidate = images[i];
        if (candidate && candidate.complete && candidate.naturalWidth > 0) {
          const offset = Math.abs(i - frameIndex);
          if (offset < bestOffset) {
            bestOffset = offset;
            img = candidate;
          }
        }
      }
    }

    ctx.fillStyle = '#000000';
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    if (!img || !img.complete || img.naturalWidth === 0) return;

    const scale = Math.min(canvas.width / img.width, canvas.height / img.height);
    const drawWidth = img.width * scale;
    const drawHeight = img.height * scale;
    const offsetX = (canvas.width - drawWidth) / 2;
    const offsetY = (canvas.height - drawHeight) / 2;

    ctx.drawImage(img, offsetX, offsetY, drawWidth, drawHeight);
  }, []);

  // Maintain crisp devicePixelRatio canvas sizing across desktop & mobile
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const updateCanvasSize = () => {
      const parent = canvas.parentElement;
      if (!parent) return;
      const rect = parent.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const nextWidth = Math.max(1, Math.floor(rect.width * dpr));
      const nextHeight = Math.max(1, Math.floor(rect.height * dpr));

      if (canvas.width !== nextWidth || canvas.height !== nextHeight) {
        canvas.width = nextWidth;
        canvas.height = nextHeight;
      }
      drawFrame(Math.round(targetFrameRef.current));
    };

    updateCanvasSize();
    const observer = new ResizeObserver(updateCanvasSize);
    if (canvas.parentElement) observer.observe(canvas.parentElement);
    window.addEventListener('resize', updateCanvasSize);

    return () => {
      observer.disconnect();
      window.removeEventListener('resize', updateCanvasSize);
    };
  }, [drawFrame]);

  // Progressive frame preloading
  useEffect(() => {
    let cancelled = false;
    const priorityIndices = [
      0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11,
      23, 35, 47, 59, 71, 83, 95,
    ];
    const prioritySet = new Set(priorityIndices);
    const remainingIndices = [];
    for (let i = 0; i < TOTAL_FRAMES; i++) {
      if (!prioritySet.has(i)) remainingIndices.push(i);
    }

    const loadSingleFrame = (index) =>
      new Promise((resolve) => {
        if (cancelled) return resolve();
        const img = new Image();
        img.decoding = 'async';
        img.src = getFrameUrl(index);
        img.onload = () => {
          if (cancelled) return resolve();
          imagesRef.current[index] = img;
          if (index === 0 || Math.abs(Math.round(targetFrameRef.current) - index) <= 2) {
            drawFrame(Math.round(targetFrameRef.current));
          }
          resolve();
        };
        img.onerror = () => resolve();
      });

    async function preloadAll() {
      await Promise.all(priorityIndices.map(loadSingleFrame));
      if (cancelled) return;

      const BATCH_SIZE = 8;
      for (let i = 0; i < remainingIndices.length; i += BATCH_SIZE) {
        if (cancelled) return;
        const batch = remainingIndices.slice(i, i + BATCH_SIZE);
        await Promise.all(batch.map(loadSingleFrame));
      }
    }

    preloadAll();
    return () => {
      cancelled = true;
    };
  }, [drawFrame]);

  // GSAP ScrollTrigger + 60fps requestAnimationFrame scrubbing + navbar reveal trigger
  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;

    let rafId = null;
    let smoothedFrame = 0;

    const trigger = ScrollTrigger.create({
      trigger: track,
      start: 'top top',
      end: 'bottom bottom',
      scrub: true,
      onUpdate: (self) => {
        const p = Math.min(1, Math.max(0, self.progress));
        targetFrameRef.current = p * (TOTAL_FRAMES - 1);

        if (p > 0.02) {
          setHasScrolled(true);
        } else {
          setHasScrolled(false);
        }

        // Reveal navbar only once the scroll animation completes (>= 95%)
        const isDone = p >= 0.95;
        if (isDone !== completedRef.current) {
          completedRef.current = isDone;
          onCompletionChange?.(isDone);
        }

        const beatIdx = SCROLL_BEATS.findIndex(
          (beat) => p >= beat.range[0] && p < beat.range[1]
        );
        if (beatIdx !== -1) {
          setActiveBeatIndex(beatIdx);
        }
      },
      onLeave: () => {
        if (!completedRef.current) {
          completedRef.current = true;
          onCompletionChange?.(true);
        }
      },
      onEnterBack: () => {
        // Keep gated until user actually scrolls back below 95%
      },
    });

    const renderLoop = () => {
      const target = targetFrameRef.current;
      smoothedFrame += (target - smoothedFrame) * 0.35;
      if (Math.abs(target - smoothedFrame) < 0.05) {
        smoothedFrame = target;
      }

      const frameIdx = Math.min(TOTAL_FRAMES - 1, Math.max(0, Math.round(smoothedFrame)));
      if (frameIdx !== renderedFrameRef.current) {
        renderedFrameRef.current = frameIdx;
        drawFrame(frameIdx);
      }

      rafId = window.requestAnimationFrame(renderLoop);
    };

    rafId = window.requestAnimationFrame(renderLoop);

    return () => {
      trigger.kill();
      if (rafId !== null) window.cancelAnimationFrame(rafId);
    };
  }, [drawFrame, onCompletionChange]);

  const activeBeat = SCROLL_BEATS[activeBeatIndex] || SCROLL_BEATS[0];

  return (
    <section
      id="showcase"
      ref={trackRef}
      aria-label="DNA ProFitness Opening Scroll Experience"
      className="relative h-[340vh] bg-black"
    >
      {/* Sticky Full-Viewport Header Stage */}
      <div className="sticky top-0 h-screen w-full overflow-hidden bg-black">
        {/* Zero-Crop Full-Frame Canvas */}
        <canvas
          ref={canvasRef}
          className="absolute inset-0 w-full h-full block"
        />

        {/* Subtle Brand Mark Top-Left While Navbar is Hidden */}
        <div className="absolute top-6 left-5 sm:top-8 sm:left-10 z-10 flex items-center gap-3 pointer-events-none">
          <div className="w-8 h-8 sm:w-9 sm:h-9 rounded-full bg-black/70 border border-white/15 p-1 flex items-center justify-center overflow-hidden">
            <img
              src="/images/dna-logo-clean.png"
              alt="DNA ProFitness"
              className="w-full h-full object-contain"
            />
          </div>
          <span className="font-display text-lg sm:text-xl tracking-[0.14em] text-white/90">
            DNA <span className="text-[#9EC40A]">PROFITNESS</span>
          </span>
        </div>

        {/* DESKTOP LEFT EDITORIAL CALLOUT (Quiet side margin — never overlaps athlete) */}
        <div className="hidden lg:flex flex-col justify-center absolute left-10 xl:left-16 top-1/2 -translate-y-1/2 z-10 lg:max-w-[240px] xl:max-w-[300px] pointer-events-none">
          <span className="text-[11px] font-medium uppercase tracking-[0.24em] text-[#9EC40A] mb-3">
            {activeBeat.eyebrow}
          </span>
          <h1 className="font-display text-4xl xl:text-5xl text-white leading-[0.98] tracking-wide">
            {activeBeat.title}
          </h1>
          <p className="mt-4 text-sm text-zinc-400 leading-relaxed font-light">
            {activeBeat.description}
          </p>
        </div>

        {/* MOBILE TOP & BOTTOM SAFE-ZONE EDITORIAL COPY (Zero overlap with 16:9 canvas) */}
        <div className="lg:hidden absolute bottom-12 inset-x-5 z-10 pointer-events-none">
          <span className="block text-[10px] font-medium uppercase tracking-[0.22em] text-[#9EC40A] mb-1.5">
            {activeBeat.eyebrow}
          </span>
          <h1 className="font-display text-3xl text-white leading-none tracking-wide">
            {activeBeat.title}
          </h1>
          <p className="mt-2 text-xs text-zinc-400 leading-relaxed max-w-sm">
            {activeBeat.description}
          </p>
        </div>

        {/* Subtle Initial Scroll Whisper (fades out once user starts scrolling) */}
        <div
          className={`absolute bottom-5 left-1/2 -translate-x-1/2 z-10 flex items-center gap-2 text-[11px] uppercase tracking-[0.24em] text-zinc-500 transition-opacity duration-500 pointer-events-none ${
            hasScrolled ? 'opacity-0' : 'opacity-100'
          }`}
        >
          <span>Scroll</span>
          <ArrowDown className="w-3.5 h-3.5 text-[#9EC40A]" />
        </div>
      </div>
    </section>
  );
}
