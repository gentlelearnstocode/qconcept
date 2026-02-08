import React from 'react';
import { useTranslations } from 'next-intl';
import { motion, Variants } from 'framer-motion';
import { ArrowDown } from 'lucide-react';
import config from '@/data/config.json';

export function HeroSection() {
  const t = useTranslations('Index');

  const containerVariants: Variants = {
    initial: { opacity: 0 },
    animate: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants: Variants = {
    initial: { opacity: 0, y: 20 },
    animate: {
      opacity: 1,
      y: 0,
      transition: {
        type: 'spring',
        damping: 12,
        stiffness: 100,
      },
    },
  };

  const [isMounted, setIsMounted] = React.useState(false);

  React.useEffect(() => {
    setIsMounted(true);
  }, []);

  const handleStartJourney = () => {
    const contactSection = document.getElementById('contact');
    if (contactSection) {
      contactSection.scrollIntoView({ behavior: 'smooth' });
      // Wait for scroll animation to complete (or mostly complete) before focusing
      setTimeout(() => {
        const nameInput = contactSection.querySelector('input[name="name"]') as HTMLInputElement;
        if (nameInput) {
          nameInput.focus();
        }
      }, 500);
    }
  };

  const handleViewWork = () => {
    const projectsSection = document.getElementById('projects');
    if (projectsSection) {
      projectsSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section className='relative flex flex-col items-center justify-center pt-24 pb-36 px-4 text-center overflow-hidden min-h-[90vh]'>
      {/* Background Blobs - Interactive Layers */}
      <div className='absolute inset-0 pointer-events-none'>
        {isMounted && (
          <>
            <motion.div
              animate={{
                scale: [1, 1.2, 1],
                rotate: [0, 90, 0],
              }}
              transition={{
                duration: 20,
                repeat: Infinity,
                ease: 'linear',
              }}
              className='absolute top-[-10%] left-[-10%] w-[50%] h-[50%] bg-purple-500/30 blur-[120px] rounded-full'
            />
            <motion.div
              animate={{
                scale: [1.2, 1, 1.2],
                rotate: [0, -90, 0],
              }}
              transition={{
                duration: 25,
                repeat: Infinity,
                ease: 'linear',
              }}
              className='absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] bg-cyan-500/30 blur-[120px] rounded-full'
            />
          </>
        )}

        {/* Subtle Grid Pattern */}
        <div className="absolute inset-0 opacity-[0.03] bg-[url('https://grainy-gradients.vercel.app/noise.svg')] blend-soft-light" />
        <div className='absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-size-[40px_40px]' />
      </div>

      <motion.div
        variants={containerVariants}
        initial='initial'
        animate='animate'
        className='relative z-10 space-y-8 max-w-5xl mx-auto'
      >
        <motion.div variants={itemVariants}>
          <div className='inline-block px-4 py-1.5 mb-4 rounded-full border border-purple-500/30 bg-purple-500/10 backdrop-blur-md'>
            <span className='text-xs font-bold tracking-widest uppercase text-purple-400'>
              {config.site.version}
            </span>
          </div>
          <h1 className='text-6xl md:text-9xl font-black tracking-tighter bg-linear-to-b from-white via-white to-white/20 bg-clip-text text-transparent pb-4 drop-shadow-2xl italic'>
            {config.site.title}
          </h1>
        </motion.div>

        <motion.div variants={itemVariants}>
          <h2 className='text-4xl md:text-7xl font-bold tracking-tight text-white leading-tight'>
            {t('title')}
          </h2>
        </motion.div>

        <motion.div variants={itemVariants}>
          <p className='text-lg md:text-2xl text-white/50 max-w-3xl mx-auto leading-relaxed font-light'>
            {t('description')}
          </p>
        </motion.div>

        <motion.div variants={itemVariants} className='flex flex-wrap justify-center gap-6 pt-12'>
          <motion.button
            whileHover={{ scale: 1.05, y: -4, boxShadow: '0 20px 40px rgba(255,255,255,0.2)' }}
            whileTap={{ scale: 0.95 }}
            onClick={handleStartJourney}
            className='px-8 py-6 bg-white text-black rounded-2xl font-black transition-all shadow-xl text-lg w-full sm:w-[280px]'
          >
            {t('getStarted')}
          </motion.button>

          <motion.button
            whileHover={{ scale: 1.05, y: -4, backgroundColor: 'rgba(255,255,255,0.1)' }}
            whileTap={{ scale: 0.95 }}
            onClick={handleViewWork}
            className='px-8 py-6 border border-white/10 bg-white/5 backdrop-blur-md rounded-2xl font-bold transition-all text-lg text-white/90 hover:text-white hover:border-white/30 shadow-lg w-full sm:w-[280px]'
          >
            View Work
          </motion.button>
        </motion.div>
      </motion.div>

      {/* Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1, duration: 1 }}
        className='absolute bottom-10 left-1/2 -translate-x-1/2'
      >
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
          className='flex flex-col items-center gap-2'
        >
          <span className='text-[10px] uppercase tracking-[0.2em] text-white/30'>Scroll</span>
          <ArrowDown className='w-4 h-4 text-white/30' />
        </motion.div>
      </motion.div>
    </section>
  );
}
