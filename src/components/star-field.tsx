'use client';

import React, { useMemo } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

export default function StarField() {
  const { scrollY } = useScroll();

  // Parallax offsets for different layers - increased for more depth
  const y1 = useTransform(scrollY, [0, 5000], [0, -1000]);
  const y2 = useTransform(scrollY, [0, 5000], [0, -2000]);
  const y3 = useTransform(scrollY, [0, 5000], [0, -3000]);

  const stars1 = useMemo(() => generateStars(800, 1), []);
  const stars2 = useMemo(() => generateStars(300, 2), []);
  const stars3 = useMemo(() => generateStars(150, 3), []);

  return (
    <div className='fixed inset-0 z-0 pointer-events-none overflow-hidden bg-[#05060a]'>
      {/* Base Gradient */}
      <div className='absolute inset-0 bg-[radial-gradient(ellipse_at_bottom,#1B2735_0%,#05060a_100%)] opacity-60' />

      {/* Parallax Star Layers with drift and twinkling */}
      <motion.div
        className='absolute top-0 left-0 w-px h-px bg-transparent'
        style={{ boxShadow: stars1, y: y1 }}
        animate={{
          x: [0, -100, 0],
          opacity: [0.7, 1, 0.7],
        }}
        transition={{
          x: { duration: 60, repeat: Infinity, ease: 'linear' },
          opacity: { duration: 3, repeat: Infinity, ease: 'easeInOut' },
        }}
      />
      <motion.div
        className='absolute top-0 left-0 w-[2px] h-[2px] bg-transparent'
        style={{ boxShadow: stars2, y: y2 }}
        animate={{
          x: [0, 150, 0],
          opacity: [0.5, 0.8, 0.5],
        }}
        transition={{
          x: { duration: 90, repeat: Infinity, ease: 'linear' },
          opacity: { duration: 4, repeat: Infinity, ease: 'easeInOut' },
        }}
      />
      <motion.div
        className='absolute top-0 left-0 w-[3px] h-[3px] bg-transparent'
        style={{ boxShadow: stars3, y: y3 }}
        animate={{
          x: [0, -200, 0],
          opacity: [0.3, 0.6, 0.3],
        }}
        transition={{
          x: { duration: 120, repeat: Infinity, ease: 'linear' },
          opacity: { duration: 5, repeat: Infinity, ease: 'easeInOut' },
        }}
      />

      {/* Atmospheric Nebula Effects */}
      <div className='absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-purple-900/10 blur-[120px] rounded-full animate-pulse' />
      <div className='absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] bg-blue-900/10 blur-[150px] rounded-full animate-pulse [animation-delay:2s]' />
    </div>
  );
}

// Simple seeded random number generator
function seededRandom(seed: number) {
  const m = 0x80000000;
  const a = 1103515245;
  const c = 12345;
  let state = seed;

  return function () {
    state = (a * state + c) % m;
    return state / (m - 1);
  };
}

function generateStars(count: number, seed: number) {
  const random = seededRandom(seed);
  let stars = '';
  for (let i = 0; i < count; i++) {
    // Expanded range to prevent clipping during drift and scroll
    const x = Math.floor(random() * 3500) - 500;
    const y = Math.floor(random() * 8000) - 1000;
    stars += `${x}px ${y}px #FFF${i < count - 1 ? ',' : ''} `;
  }
  return stars;
}
