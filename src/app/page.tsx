'use client';

import { motion } from 'framer-motion';

import ContactForm from '@/components/contact/ContactForm';
import Hero from '@/components/home/Hero';
import ProjectCarousel from '@/components/home/ProjectCarousel';
import ResumeContent from '@/components/resume/ResumeContent';
import Stats from '@/components/home/Stats';

export default function Home() {
  return (
    <motion.section
      initial={{ opacity: 0 }}
      animate={{
        opacity: 1,
        transition: { delay: 0.2, duration: 0.4, ease: 'easeIn' },
      }}
    >
      <section
        id='home'
        className='scroll-mt-20 pb-14 pt-16 sm:pb-20 sm:pt-24 lg:pt-28'
      >
        <Hero />
        <Stats />
      </section>

      <section id='projects' className='site-section scroll-mt-20'>
        <ProjectCarousel />
      </section>

      <section id='resume' className='site-section scroll-mt-20'>
        <ResumeContent />
      </section>

      <ContactForm />
    </motion.section>
  );
}
