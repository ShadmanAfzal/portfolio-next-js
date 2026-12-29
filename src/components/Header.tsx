'use client';

import { FaArrowRight, FaBars } from 'react-icons/fa6';

import { NAVIGATION_LINKS } from '@/config/navigation';
import { useMenu } from '@/state/menuContext';

export default function Header() {
  const { isOpen, toggleMenu } = useMenu();

  return (
    <header className='sticky top-0 z-30 border-b border-line bg-black/80 backdrop-blur-md'>
      <div className='mx-auto flex h-12 max-w-[1152px] items-center justify-end px-5 lg:px-8'>
        <nav className='hidden items-center gap-7 md:flex' aria-label='Main navigation'>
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

        <button
          className='grid h-10 w-10 place-items-center rounded-full border border-line text-white transition-colors hover:bg-zinc-900 md:hidden'
          onClick={toggleMenu}
          aria-label='Open navigation menu'
          aria-expanded={isOpen}
          aria-controls={isOpen ? 'mobile-navigation' : undefined}
        >
          <FaBars size={18} aria-hidden='true' />
        </button>
      </div>
    </header>
  );
}
