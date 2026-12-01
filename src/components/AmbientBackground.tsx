'use client';

import { motion } from 'framer-motion';

export default function AmbientBackground() {
  return (
    <div
      aria-hidden="true"
      className="no-print fixed inset-0 z-0 pointer-events-none overflow-hidden"
    >
      {/* Top-right soft color-shifting ambient orb */}
      <motion.div
        className="absolute -top-24 -right-20 w-[380px] h-[380px] sm:w-[560px] sm:h-[560px] rounded-full blur-3xl"
        animate={{
          x: [0, -55, 20, 0],
          y: [0, 40, -20, 0],
          scale: [1, 1.1, 0.96, 1],
          background: [
            'radial-gradient(circle, rgba(59,130,246,0.16) 0%, transparent 70%)',
            'radial-gradient(circle, rgba(99,102,241,0.16) 0%, transparent 70%)',
            'radial-gradient(circle, rgba(14,165,233,0.14) 0%, transparent 70%)',
            'radial-gradient(circle, rgba(59,130,246,0.16) 0%, transparent 70%)',
          ],
        }}
        transition={{ duration: 15, repeat: Infinity, ease: 'easeInOut' }}
      />

      {/* Mid-left soft color-shifting ambient orb */}
      <motion.div
        className="absolute top-[38%] -left-24 w-[360px] h-[360px] sm:w-[520px] sm:h-[520px] rounded-full blur-3xl"
        animate={{
          x: [0, 60, -20, 0],
          y: [0, -40, 30, 0],
          scale: [1, 0.94, 1.08, 1],
          background: [
            'radial-gradient(circle, rgba(37,99,235,0.14) 0%, transparent 70%)',
            'radial-gradient(circle, rgba(56,189,248,0.13) 0%, transparent 70%)',
            'radial-gradient(circle, rgba(79,70,229,0.14) 0%, transparent 70%)',
            'radial-gradient(circle, rgba(37,99,235,0.14) 0%, transparent 70%)',
          ],
        }}
        transition={{ duration: 18, repeat: Infinity, ease: 'easeInOut' }}
      />

      {/* Bottom soft ambient glow */}
      <motion.div
        className="absolute -bottom-28 left-1/2 -translate-x-1/2 w-[420px] h-[300px] sm:w-[620px] sm:h-[360px] rounded-full blur-3xl"
        animate={{
          scale: [0.96, 1.08, 0.96],
          background: [
            'radial-gradient(circle, rgba(14,165,233,0.12) 0%, transparent 70%)',
            'radial-gradient(circle, rgba(59,130,246,0.14) 0%, transparent 70%)',
            'radial-gradient(circle, rgba(99,102,241,0.12) 0%, transparent 70%)',
            'radial-gradient(circle, rgba(14,165,233,0.12) 0%, transparent 70%)',
          ],
        }}
        transition={{ duration: 13, repeat: Infinity, ease: 'easeInOut' }}
      />
    </div>
  );
}
