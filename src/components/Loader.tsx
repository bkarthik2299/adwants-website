import React, { useState, useEffect, useRef, useCallback } from "react";
import { motion, AnimatePresence } from "motion/react";

// Vite glob import — loads all frames eagerly as URL strings
const frameModules = import.meta.glob(
  "../assets/loader/new-astro/frame_*_delay-0.033s.jpg",
  { eager: true, import: "default" }
) as Record<string, string>;

// Sort by frame number and extract URLs
const framePaths = Object.keys(frameModules)
  .sort((a, b) => {
    const numA = parseInt(a.match(/frame_(\d+)/)?.[1] || "0");
    const numB = parseInt(b.match(/frame_(\d+)/)?.[1] || "0");
    return numA - numB;
  })
  .map((key) => frameModules[key]);

const TOTAL_FRAMES = framePaths.length;
const FPS = 80;
const FRAME_DURATION = 1000 / FPS;
// Trigger the white curtain drop ~15 frames before the end
const CURTAIN_TRIGGER_FRAME = TOTAL_FRAMES - 15;

interface LoaderProps {
  onComplete: () => void;
}

const Loader: React.FC<LoaderProps> = ({ onComplete }) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [allLoaded, setAllLoaded] = useState(false);
  const [showCurtain, setShowCurtain] = useState(false);
  const [curtainDone, setCurtainDone] = useState(false);
  const imagesRef = useRef<HTMLImageElement[]>([]);
  const animFrameRef = useRef<number>(0);
  const lastTimeRef = useRef<number>(0);
  const curtainTriggeredRef = useRef(false);

  // Preload all images
  useEffect(() => {
    const images: HTMLImageElement[] = [];
    let loaded = 0;

    framePaths.forEach((src, index) => {
      const img = new Image();
      img.src = src;
      img.onload = () => {
        loaded++;
        if (loaded === TOTAL_FRAMES) {
          setAllLoaded(true);
        }
      };
      images[index] = img;
    });

    imagesRef.current = images;

    return () => {
      if (animFrameRef.current) {
        cancelAnimationFrame(animFrameRef.current);
      }
    };
  }, []);

  // Draw frame on canvas
  const drawFrame = useCallback((frameIndex: number) => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    const img = imagesRef.current[frameIndex];

    if (!canvas || !ctx || !img) return;

    // Use high DPI for sharper image
    const dpr = window.devicePixelRatio || 1;
    canvas.width = window.innerWidth * dpr;
    canvas.height = window.innerHeight * dpr;
    ctx.scale(dpr, dpr);

    const canvasWidth = window.innerWidth;
    const canvasHeight = window.innerHeight;
    const imgRatio = img.naturalWidth / img.naturalHeight;
    const canvasRatio = canvasWidth / canvasHeight;

    let drawWidth, drawHeight, drawX, drawY;
    const isMobile = canvasWidth < 768;

    // On mobile, we "contain" to see the full text/subject
    // On desktop, we "cover" for a cinematic feel
    if (isMobile) {
      if (canvasRatio > imgRatio) {
        drawHeight = canvasHeight;
        drawWidth = canvasHeight * imgRatio;
      } else {
        drawWidth = canvasWidth;
        drawHeight = canvasWidth / imgRatio;
      }
    } else {
      if (canvasRatio > imgRatio) {
        drawWidth = canvasWidth;
        drawHeight = canvasWidth / imgRatio;
      } else {
        drawHeight = canvasHeight;
        drawWidth = canvasHeight * imgRatio;
      }
    }

    drawX = (canvasWidth - drawWidth) / 2;
    drawY = (canvasHeight - drawHeight) / 2;

    ctx.clearRect(0, 0, canvasWidth, canvasHeight);
    
    // Physically crop 2 pixels from the source image edges to remove the black lines permanently
    const crop = 2; 
    ctx.drawImage(
      img,
      crop, 
      crop, 
      img.naturalWidth - (crop * 2), 
      img.naturalHeight - (crop * 2), 
      drawX, 
      drawY, 
      drawWidth, 
      drawHeight
    );
  }, []);

  // Animate frames
  useEffect(() => {
    if (!allLoaded) return;

    let frame = 0;
    lastTimeRef.current = performance.now();

    const animate = (time: number) => {
      const elapsed = time - lastTimeRef.current;

      if (elapsed >= FRAME_DURATION) {
        lastTimeRef.current = time - (elapsed % FRAME_DURATION);
        frame++;

        // Trigger white curtain before last frames
        if (frame >= CURTAIN_TRIGGER_FRAME && !curtainTriggeredRef.current) {
          curtainTriggeredRef.current = true;
          setShowCurtain(true);
        }

        if (frame >= TOTAL_FRAMES) {
          drawFrame(TOTAL_FRAMES - 1);
          return;
        }

        drawFrame(frame);
      }

      animFrameRef.current = requestAnimationFrame(animate);
    };

    drawFrame(0);
    animFrameRef.current = requestAnimationFrame(animate);

    return () => {
      if (animFrameRef.current) {
        cancelAnimationFrame(animFrameRef.current);
      }
    };
  }, [allLoaded, drawFrame]);

  // After the curtain has fully dropped, remove the entire loader
  useEffect(() => {
    if (curtainDone) {
      // Small delay so the white screen sits for a beat before revealing
      const timer = setTimeout(() => {
        onComplete();
      }, 200);
      return () => clearTimeout(timer);
    }
  }, [curtainDone, onComplete]);

  return (
    <div className="fixed inset-0 z-[9999] overflow-hidden bg-white">
      {/* Canvas for frame playback — slides down when curtain drops */}
      <motion.div
        className="absolute inset-0"
        animate={showCurtain ? { y: "100%" } : { y: "0%" }}
        transition={{
          duration: 0.7,
          ease: [0.76, 0, 0.24, 1],
        }}
      >
        <canvas
          ref={canvasRef}
          className="absolute inset-0 w-full h-full"
        />
      </motion.div>

      {/* White curtain — drops from top to bottom to cover the animation */}
      <AnimatePresence>
        {showCurtain && (
          <motion.div
            key="white-curtain"
            className="absolute inset-0 bg-white z-10"
            initial={{ y: "-100%" }}
            animate={{ y: "0%" }}
            transition={{
              duration: 0.7,
              ease: [0.76, 0, 0.24, 1],
            }}
            onAnimationComplete={() => setCurtainDone(true)}
          />
        )}
      </AnimatePresence>
    </div>
  );
};

export default Loader;
