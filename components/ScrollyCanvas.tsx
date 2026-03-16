'use client';
import { useEffect, useRef } from 'react';
import { useScroll, useTransform, motion } from 'framer-motion';

const TOTAL_FRAMES = 119;
const FRAME_PATH = (i: number) =>
  `/sequence/frame_${String(i + 1).padStart(3, '0')}.webp`;

export default function ScrollyCanvas() {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const imagesRef = useRef<HTMLImageElement[]>([]);
  const frameRef = useRef(0);

  const { scrollYProgress } = useScroll({ target: containerRef });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
      drawFrame(frameRef.current);
    };

    const drawFrame = (index: number) => {
      const img = imagesRef.current[index];
      if (!img || !img.complete) return;
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
      const scale = Math.max(
        canvas.width / img.naturalWidth,
        canvas.height / img.naturalHeight
      );
      const x = (canvas.width - img.naturalWidth * scale) / 2;
      const y = (canvas.height - img.naturalHeight * scale) / 2;
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.drawImage(img, x, y, img.naturalWidth * scale, img.naturalHeight * scale);
    };

    const unsubscribe = scrollYProgress.on('change', (v) => {
      const index = Math.min(
        TOTAL_FRAMES - 1,
        Math.floor(v * TOTAL_FRAMES)
      );
      frameRef.current = index;
      drawFrame(index);
    });

    // Preload all frames
    imagesRef.current = Array.from({ length: TOTAL_FRAMES }, (_, i) => {
      const img = new Image();
      img.src = FRAME_PATH(i);
      img.onload = () => { if (i === 0) drawFrame(0); };
      return img;
    });

    window.addEventListener('resize', resize);
    resize();

    return () => {
      unsubscribe();
      window.removeEventListener('resize', resize);
    };
  }, [scrollYProgress]);

  return (
    <div ref={containerRef} style={{ height: '500vh' }} className="relative">
      <div className="sticky top-0 h-screen w-full">
        <canvas ref={canvasRef} className="absolute inset-0 w-full h-full" />
      </div>
    </div>
  );
}