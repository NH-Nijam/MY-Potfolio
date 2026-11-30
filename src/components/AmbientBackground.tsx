'use client';

import { motion } from 'framer-motion';

export default function AmbientBackground() {
  return (
    <div
      aria-hidden="true"
      className="no-print fixed inset-0 z-0 pointer-events-none overflow-hidden"
    >
      {/* Top-right infinite color-shifting ambient orb */}
      <motion.div
        className="absolute -top-24 -right-20 w-[380px] h-[380px] sm:w-[580px] sm:h-[580px] rounded-full blur-3xl"
        animate={{
          x: [0, -60, 25, 0],
          y: [0, 45, -25, 0],
          scale: [1, 1.14, 0.95, 1],
          background: [
            'radial-gradient(circle, rgba(59,130,246,0.24) 0%, transparent 70%)',
            'radial-gradient(circle, rgba(99,102,241,0.24) 0%, transparent 70%)',
            'radial-gradient(circle, rgba(6,182,212,0.22) 0%, transparent 70%)',
            'radial-gradient(circle, rgba(59,130,246,0.24) 0%, transparent 70%)',
          ],
        }}
        transition={{ duration: 14, repeat: Infinity, ease: 'easeInOut' }}
      />

      {/* Mid-left infinite color-shifting ambient orb */}
      <motion.div
        className="absolute top-[36%] -left-24 w-[360px] h-[360px] sm:w-[540px] sm:h-[540px] rounded-full blur-3xl"
        animate={{
          x: [0, 65, -20, 0],
          y: [0, -45, 35, 0],
          scale: [1, 0.94, 1.12, 1],
          background: [
            'radial-gradient(circle, rgba(37,99,235,0.20) 0%, transparent 70%)',
            'radial-gradient(circle, rgba(16,185,129,0.18) 0%, transparent 70%)',
            'radial-gradient(circle, rgba(139,92,246,0.20) 0%, transparent 70%)',
            'radial-gradient(circle, rgba(37,99,235,0.20) 0%, transparent 70%)',
          ],
        }}
        transition={{ duration: 18, repeat: Infinity, ease: 'easeInOut' }}
      />

      {/* Bottom ambient color-cycling glow */}
      <motion.div
        className="absolute -bottom-28 left-1/2 -translate-x-1/2 w-[440px] h-[340px] sm:w-[660px] sm:h-[400px] rounded-full blur-3xl"
        animate={{
          scale: [0.96, 1.12, 0.96],
          background: [
            'radial-gradient(circle, rgba(56,189,248,0.18) 0%, transparent 70%)',
            'radial-gradient(circle, rgba(99,102,241,0.18) 0%, transparent 70%)',
            'radial-gradient(circle, rgba(16,185,129,0.16) 0%, transparent 70%)',
            'radial-gradient(circle, rgba(56,189,248,0.18) 0%, transparent 70%)',
          ],
        }}
        transition={{ duration: 12, repeat: Infinity, ease: 'easeInOut' }}
      />
    </div>
  );
}
