import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const FRAME_COUNT = 118;
const frameUrl = (index: number) =>
  `/frames/ezgif-frame-${String(index + 1).padStart(3, "0")}.jpg`;

export function ScrollSequenceBg() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d", { alpha: false });
    if (!ctx) return;

    let mounted = true;
    const frames: Array<HTMLImageElement | undefined> = new Array(FRAME_COUNT);
    const loaded: boolean[] = new Array(FRAME_COUNT).fill(false);

    let canvasW = 0;
    let canvasH = 0;
    let dpr = 1;
    let lastDrawnKey = "";
    let currentProgress = 0;

    const findNearestLoaded = (index: number) => {
      if (loaded[index]) return index;
      for (let offset = 1; offset < FRAME_COUNT; offset++) {
        if (index - offset >= 0 && loaded[index - offset]) return index - offset;
        if (index + offset < FRAME_COUNT && loaded[index + offset]) return index + offset;
      }
      return -1;
    };

    const drawImageCover = (img: HTMLImageElement, alpha: number) => {
      const iw = img.naturalWidth || 1280;
      const ih = img.naturalHeight || 720;
      const scale = Math.max(canvasW / iw, canvasH / ih);
      const dw = iw * scale;
      const dh = ih * scale;
      const dx = (canvasW - dw) * 0.5;
      const dy = (canvasH - dh) * 0.12;
      ctx.globalAlpha = alpha;
      ctx.drawImage(img, dx, dy, dw, dh);
    };

    const drawSequenceFrame = (progress: number) => {
      if (!mounted || canvasW === 0 || canvasH === 0) return;

      const clamped = Math.min(1, Math.max(0, progress));
      const exact = clamped * (FRAME_COUNT - 1);
      const idxA = Math.floor(exact);
      const idxB = Math.min(FRAME_COUNT - 1, idxA + 1);
      const frac = exact - idxA;

      const drawA = findNearestLoaded(idxA);
      if (drawA === -1) return;

      const key = `${drawA}:${idxB}:${frac.toFixed(3)}:${loaded[idxB] ? 1 : 0}`;
      if (key === lastDrawnKey) return;
      lastDrawnKey = key;

      ctx.globalAlpha = 1;
      ctx.fillStyle = "#080505";
      ctx.fillRect(0, 0, canvasW, canvasH);

      const imgA = frames[drawA];
      if (imgA) drawImageCover(imgA, 1);

      const imgB = frames[idxB];
      if (drawA === idxA && idxB !== idxA && loaded[idxB] && imgB && frac > 0.01) {
        drawImageCover(imgB, frac);
      }
      ctx.globalAlpha = 1;
    };

    const resizeCanvas = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvasW = Math.max(1, window.innerWidth);
      canvasH = Math.max(1, window.innerHeight);
      canvas.width = Math.round(canvasW * dpr);
      canvas.height = Math.round(canvasH * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.imageSmoothingEnabled = true;
      ctx.imageSmoothingQuality = "high";
      lastDrawnKey = "";
      drawSequenceFrame(currentProgress);
    };

    // Load frame 0 first for immediate first paint, then preload remaining frames
    const loadFrame = (index: number) => {
      const img = new Image();
      img.decoding = "async";
      img.onload = () => {
        if (!mounted) return;
        loaded[index] = true;
        if (index === 0) {
          lastDrawnKey = "";
          drawSequenceFrame(currentProgress);
        }
      };
      img.src = frameUrl(index);
      frames[index] = img;
    };

    resizeCanvas();
    loadFrame(0);
    for (let i = 1; i < FRAME_COUNT; i++) {
      loadFrame(i);
    }

    const handleResize = () => {
      resizeCanvas();
      ScrollTrigger.refresh();
    };
    window.addEventListener("resize", handleResize, { passive: true });

    const mm = gsap.matchMedia();
    const proxy = { progress: 0 };

    mm.add("(prefers-reduced-motion: no-preference)", () => {
      gsap.to(proxy, {
        progress: 1,
        ease: "none",
        scrollTrigger: {
          trigger: document.body,
          start: "top top",
          end: "bottom bottom",
          scrub: 0.55,
          invalidateOnRefresh: true,
          onUpdate: (self) => {
            currentProgress = self.progress;
            drawSequenceFrame(proxy.progress);
          }
        },
        onUpdate: () => {
          currentProgress = proxy.progress;
          drawSequenceFrame(proxy.progress);
        }
      });
    });

    mm.add("(prefers-reduced-motion: reduce)", () => {
      currentProgress = 0;
      lastDrawnKey = "";
      drawSequenceFrame(0);
    });

    return () => {
      mounted = false;
      window.removeEventListener("resize", handleResize);
      mm.revert();
    };
  }, []);

  return (
    <div className="sequence-bg" aria-hidden="true">
      <canvas ref={canvasRef} />
      <div className="sequence-bg__ember" />
    </div>
  );
}
