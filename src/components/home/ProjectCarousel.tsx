'use client';

import Image from 'next/image';
import { useEffect, useRef, useState } from 'react';
import { FaArrowUpRightFromSquare } from 'react-icons/fa6';
import { MdChevronLeft, MdChevronRight } from 'react-icons/md';

import { PROJECTS } from '@/config/projects';
import { getProjectCarouselScrollState } from '@/components/home/projectCarouselScrollState';

export default function ProjectCarousel() {
  const carouselRef = useRef<HTMLDivElement>(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(false);

  useEffect(() => {
    const carousel = carouselRef.current;
    if (!carousel) return;

    const updateScrollButtons = () => {
      const { canScrollLeft, canScrollRight } = getProjectCarouselScrollState(
        carousel.scrollLeft,
        carousel.clientWidth,
        carousel.scrollWidth
      );
      setCanScrollLeft(canScrollLeft);
      setCanScrollRight(canScrollRight);
    };

    updateScrollButtons();
    carousel.addEventListener('scroll', updateScrollButtons, { passive: true });
    window.addEventListener('resize', updateScrollButtons);

    return () => {
      carousel.removeEventListener('scroll', updateScrollButtons);
      window.removeEventListener('resize', updateScrollButtons);
    };
  }, []);

  const scroll = (direction: -1 | 1) => {
    const carousel = carouselRef.current;
    const track = carousel?.firstElementChild;
    const firstSlide = track?.firstElementChild;
    if (!carousel || !track || !firstSlide) return;

    const gap = Number.parseFloat(window.getComputedStyle(track).columnGap) || 0;
    carousel.scrollBy({
      left: direction * (firstSlide.getBoundingClientRect().width + gap),
      behavior: 'smooth',
    });
  };

  return (
    <div>
      <div className='mb-6 flex items-end justify-between gap-4'>
        <div>
          <p className='mb-2 text-xs font-semibold uppercase tracking-[0.18em] text-white/45'>
            Selected work
          </p>
          <h2
            id='projects-heading'
            className='text-3xl font-semibold tracking-tight sm:text-[30px]'
          >
            Projects built to be useful
          </h2>
        </div>
        <div className='flex shrink-0 gap-2'>
          <button
            type='button'
            aria-label='Previous projects'
            onClick={() => scroll(-1)}
            disabled={!canScrollLeft}
            className='flex h-10 w-10 items-center justify-center rounded-full border border-line bg-card text-white transition-colors hover:border-zinc-600 disabled:cursor-not-allowed disabled:opacity-35'
          >
            <MdChevronLeft size={22} aria-hidden='true' />
          </button>
          <button
            type='button'
            aria-label='Next projects'
            onClick={() => scroll(1)}
            disabled={!canScrollRight}
            className='flex h-10 w-10 items-center justify-center rounded-full border border-line bg-card text-white transition-colors hover:border-zinc-600 disabled:cursor-not-allowed disabled:opacity-35'
          >
            <MdChevronRight size={22} aria-hidden='true' />
          </button>
        </div>
      </div>

      <div
        id='projects-carousel'
        ref={carouselRef}
        role='region'
        aria-label='Selected projects'
        aria-roledescription='carousel'
        tabIndex={0}
        className='scrollbar-none snap-x snap-mandatory overflow-x-auto overscroll-x-contain'
      >
        <div className='flex gap-4'>
          {PROJECTS.map((project, index) => (
            <article
              key={project.title}
              aria-label={`${index + 1} of ${PROJECTS.length}: ${project.title}`}
              aria-roledescription='slide'
              className='surface-card flex min-w-0 shrink-0 basis-full snap-start flex-col overflow-hidden transition-colors hover:border-zinc-700 md:basis-[calc((100%-1rem)/2)] lg:basis-[calc((100%-2rem)/3)]'
            >
              <div className='relative h-48 overflow-hidden border-b border-line bg-zinc-950'>
                <Image
                  src={project.image}
                  alt={`${project.title} project preview`}
                  fill
                  sizes='(max-width: 767px) 100vw, (max-width: 1023px) 50vw, 33vw'
                  className='object-contain p-3'
                />
              </div>
              <div className='flex flex-1 flex-col p-5'>
                <div className='flex items-start justify-between gap-3'>
                  <h3 className='text-lg font-semibold'>
                    <a
                      href={project.link}
                      target='_blank'
                      rel='noopener noreferrer'
                      className='transition-colors hover:text-zinc-300'
                    >
                      {project.title}
                    </a>
                  </h3>
                  <a
                    href={project.link}
                    target='_blank'
                    rel='noopener noreferrer'
                    aria-label={`Open ${project.title} repository`}
                    className='mt-1 shrink-0 text-white/45 transition-colors hover:text-white'
                  >
                    <FaArrowUpRightFromSquare size={14} aria-hidden='true' />
                  </a>
                </div>
                <p className='mt-3 flex-1 text-sm leading-6 text-white/60'>
                  {project.description}
                </p>
                <div className='mt-4 flex flex-wrap gap-2'>
                  {project.tech.slice(0, 3).map((technology) => (
                    <span
                      key={technology}
                      className='rounded-full border border-line px-2.5 py-1 text-xs text-white/65'
                    >
                      {technology}
                    </span>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </div>
  );
}
