'use client';

import React from 'react';
import { motion } from 'framer-motion';

export default function Logo() {
  return (
    <motion.div
      className='flex items-center gap-2 group cursor-none'
      initial='initial'
      whileHover='hover'
    >
      <div className='relative w-10 h-10 flex items-center justify-center'>
        {/* Orbital Ring */}
        <motion.svg
          viewBox='0 0 100 100'
          className='absolute inset-0 w-full h-full overflow-visible'
          animate={{ rotate: 360 }}
          transition={{ duration: 15, repeat: Infinity, ease: 'linear' }}
        >
          <defs>
            <linearGradient id='ringGradient' x1='0%' y1='0%' x2='100%' y2='100%'>
              <stop offset='0%' stopColor='#a855f7' /> {/* purple-500 */}
              <stop offset='100%' stopColor='#22d3ee' /> {/* cyan-400 */}
            </linearGradient>
          </defs>
          <circle
            cx='50'
            cy='50'
            r='40'
            fill='none'
            stroke='url(#ringGradient)'
            strokeWidth='3'
            strokeDasharray='10 30'
            strokeLinecap='round'
            className='opacity-40'
          />
        </motion.svg>

        {/* Outer Glow */}
        <div className='absolute inset-0 bg-purple-500/10 blur-xl rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-500' />

        {/* Stylized 'q' */}
        <motion.svg
          viewBox='0 0 100 100'
          className='relative w-8 h-8 z-10'
          whileHover={{ scale: 1.1 }}
          transition={{ type: 'spring', stiffness: 400, damping: 10 }}
        >
          <path
            d='M50 30 C35 30 25 40 25 55 C25 70 35 80 50 80 C60 80 70 75 75 60 L75 85'
            fill='none'
            stroke='currentColor'
            strokeWidth='8'
            strokeLinecap='round'
            strokeLinejoin='round'
          />
          <motion.circle
            cx='75'
            cy='45'
            r='6'
            className='fill-cyan-400'
            animate={{ scale: [1, 1.2, 1] }}
            transition={{ duration: 2, repeat: Infinity }}
          />
        </motion.svg>
      </div>

      <span className='text-xl font-bold tracking-tighter bg-clip-text text-transparent bg-linear-to-r from-white via-white to-purple-400'>
        qConcept
      </span>
    </motion.div>
  );
}
