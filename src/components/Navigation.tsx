'use client';

import { IoMdClose } from 'react-icons/io';
import { useEffect, useRef } from 'react';

import { NAVIGATION_LINKS } from '@/config/navigation';
import { useMenu } from '@/state/menuContext';

export default function Navigation() {
  const { isOpen, closeMenu } = useMenu();
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (isOpen) {
      const previousOverflow = document.body.style.overflow;
      document.body.style.overflow = 'hidden';
      closeButtonRef.current?.focus();
      const handleKeyDown = (event: KeyboardEvent) => {
        if (event.key === 'Escape') closeMenu();
        if (event.key !== 'Tab') return;

        const dialog = document.getElementById('mobile-navigation');
        const focusable = dialog?.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled])'
        );
        if (!focusable?.length) return;

        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      };
      document.addEventListener('keydown', handleKeyDown);

      return () => {
        document.body.style.overflow = previousOverflow;
        document.removeEventListener('keydown', handleKeyDown);
      };
    } else {
      document.body.style.overflow = '';
    }

    return () => {
      document.body.style.overflow = '';
    };
  }, [isOpen, closeMenu]);

  if (!isOpen) return null;

  return (
    <div
      className='fixed inset-0 z-40 bg-black/70 backdrop-blur-sm'
      onClick={closeMenu}
    >
      <div
        id='mobile-navigation'
        role='dialog'
        aria-modal='true'
        aria-label='Mobile navigation'
        className='absolute right-0 top-0 flex h-full w-[min(88vw,24rem)] flex-col border-l border-line bg-black p-6 shadow-2xl'
        onClick={(event) => event.stopPropagation()}
      >
        <div className='flex items-center justify-between border-b border-line pb-5'>
          <span className='text-sm font-semibold'>Menu</span>
          <button
            ref={closeButtonRef}
            onClick={closeMenu}
            className='grid h-10 w-10 place-items-center rounded-full border border-line text-white transition-colors hover:bg-zinc-900'
            aria-label='Close navigation menu'
          >
            <IoMdClose size={22} />
          </button>
        </div>
        <nav className='flex flex-col gap-2 py-6' aria-label='Mobile navigation links'>
          {NAVIGATION_LINKS.map((navLink) => (
            <a
              key={navLink.href}
              href={navLink.href}
              onClick={closeMenu}
              className='flex h-12 items-center rounded-xl px-4 text-sm font-medium text-white/65 transition-colors hover:bg-zinc-900 hover:text-white'
            >
              {navLink.label}
            </a>
          ))}
          <a
            href='#contact'
            onClick={closeMenu}
            className='pill-link pill-link-primary mt-4 w-full'
          >
            Let&apos;s connect <span aria-hidden='true'>→</span>
          </a>
        </nav>
      </div>
    </div>
  );
}
