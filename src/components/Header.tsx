'use client';

import { FaArrowRight } from 'react-icons/fa6';

import { NAVIGATION_LINKS } from '@/config/navigation';

export default function Header() {
  return (
    <header className='hidden md:block sticky top-0 z-30 border-b border-line bg-black/80 backdrop-blur-md'>
      <div className='mx-auto flex h-14 max-w-[1152px] items-center justify-end px-5 lg:px-8'>
        <nav
          className='hidden items-center gap-7 md:flex'
          aria-label='Main navigation'
        >
          {NAVIGATION_LINKS.map((link) => {
            return (
              <a
                key={link.href}
                href={link.href}
                className='text-sm text-white/65 transition-colors hover:text-white'
              >
                {link.label}
              </a>
            );
          })}
          <a
            href='#contact'
            className='inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-sm font-semibold text-black transition-colors hover:bg-zinc-200'
          >
            Let&apos;s connect <FaArrowRight size={12} aria-hidden='true' />
          </a>
        </nav>
      </div>
    </header>
  );
}
