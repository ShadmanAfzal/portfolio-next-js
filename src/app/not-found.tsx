'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';

export default function NotFound() {
  return (
    <motion.section
      initial={{ opacity: 0 }}
      animate={{
        opacity: 1,
        transition: { delay: 0.2, duration: 0.4, ease: 'easeIn' },
      }}
    >
      <div className='flex min-h-[50vh] flex-col items-center justify-center gap-5 py-12 text-center'>
        <p className='text-xs font-semibold uppercase tracking-[0.18em] text-white/45'>
          404
        </p>
        <h1 className='text-3xl font-semibold tracking-tight sm:text-4xl'>
          Page not found
        </h1>
        <Link href='/' className='pill-link pill-link-secondary'>
          Back to home <span aria-hidden='true'>→</span>
        </Link>
      </div>
    </motion.section>
  );
}
