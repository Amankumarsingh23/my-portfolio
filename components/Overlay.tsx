'use client';
import { useScroll, useTransform, motion } from 'framer-motion';

export default function Overlay() {
  const { scrollYProgress } = useScroll();

  const opacity1 = useTransform(scrollYProgress, [0, 0.20, 0.30], [1, 1, 0]);
  const opacity2 = useTransform(scrollYProgress, [0.32, 0.38, 0.58], [0, 1, 0]);
  const opacity3 = useTransform(scrollYProgress, [0.60, 0.65, 0.88], [0, 1, 0]);

  const y1 = useTransform(scrollYProgress, [0, 0.30], [0, -60]);
  const y2 = useTransform(scrollYProgress, [0.32, 0.58], [30, -30]);
  const y3 = useTransform(scrollYProgress, [0.60, 0.88], [30, -30]);

  return (
    <div className="fixed inset-0 pointer-events-none z-10">
      {/* Section 1 — center — Name & Title */}
      <motion.div
        style={{ opacity: opacity1, y: y1 }}
        className="absolute inset-0 flex flex-col items-center justify-center text-center px-6"
      >
        <h1 className="text-5xl md:text-7xl font-bold text-white drop-shadow-lg">
          Aman Kumar Singh.
        </h1>
        <p className="mt-4 text-xl md:text-2xl text-white/80 font-light tracking-widest uppercase">
          IIT Kanpur 
        </p>
      </motion.div>

      {/* Section 2 — left — tagline */}
      <motion.div
        style={{ opacity: opacity2, y: y2 }}
        className="absolute inset-0 flex flex-col items-start justify-center px-10 md:px-24"
      >
        <h2 className="text-4xl md:text-6xl font-bold text-white drop-shadow-lg max-w-lg">
          I build systems that perform.
        </h2>
        <p className="mt-4 text-white/60 text-lg max-w-md">
          From version control engines to HPC pricing kernels.
        </p>
      </motion.div>

      {/* Section 3 — right */}
      <motion.div
        style={{ opacity: opacity3, y: y3 }}
        className="absolute inset-0 flex flex-col items-end justify-center px-10 md:px-24"
      >
        <h2 className="text-4xl md:text-6xl font-bold text-white drop-shadow-lg max-w-lg text-right">
          Bridging algorithms and finance.
        </h2>
        <p className="mt-4 text-white/60 text-lg max-w-md text-right">
          Competitive programmer. Quant researcher. Engineer.
        </p>
      </motion.div>
    </div>
  );
}