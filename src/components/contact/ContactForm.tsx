'use client';

import { motion } from 'framer-motion';
import { useRef, useState } from 'react';
import { AiOutlineLoading } from 'react-icons/ai';
import { FaLinkedinIn } from 'react-icons/fa';
import {
  IoCall,
  IoCheckmarkCircleOutline,
  IoInformationCircleOutline,
} from 'react-icons/io5';
import { MdAlternateEmail, MdLocationPin } from 'react-icons/md';
import confetti from 'canvas-confetti';

import saveContactInfoToDB from '@/app/actions/saveContactInfo';
import { OperationTimeoutError, withTimeout } from '@/lib/withTimeout';
import type { Geolocation } from '@/types/geolocation';

const GEOLOCATION_TIMEOUT_MS = 5_000;
const CONTACT_SUBMISSION_TIMEOUT_MS = 15_000;

export default function ContactForm() {
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [showModal, setShowModal] = useState(false);
  const [modalData, setModalData] = useState<{
    message: string;
    success: boolean;
  } | null>(null);

  const formRef = useRef<HTMLFormElement>(null);
  const phoneNumber = process.env.NEXT_PUBLIC_PHONE_NUMBER;

  const openModal = (message: string, success: boolean) => {
    setModalData({ message, success });
    setShowModal(true);

    if (success) {
      confetti({
        particleCount: 150,
        spread: 80,
        origin: { y: 0.6 },
      });
    }
  };

  const openSubmissionError = () => {
    openModal(
      'Thanks for reaching out. Your message could not be sent right now. Please try again or email me directly.',
      false
    );
  };

  const onFormSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const formData = new FormData(event.currentTarget);

    setIsLoading(true);

    try {
      const geolocation = await fetchGeoLocation();
      const result = await withTimeout(
        saveContactInfoToDB(formData, geolocation),
        CONTACT_SUBMISSION_TIMEOUT_MS
      );

      if (result.success) formRef.current?.reset();
      if (result.success) {
        openModal(result.message, true);
      } else {
        openSubmissionError();
      }
    } catch (error) {
      console.error('Unable to submit contact form', error);
      if (error instanceof OperationTimeoutError) {
        console.error('Contact submission timed out');
      }
      openSubmissionError();
    } finally {
      setIsLoading(false);
    }
  };

  const fetchGeoLocation = async (): Promise<Geolocation | null> => {
    const controller = new AbortController();
    const timeoutId = setTimeout(
      () => controller.abort(),
      GEOLOCATION_TIMEOUT_MS
    );

    try {
      const response = await fetch('https://geolocation-db.com/json/', {
        signal: controller.signal,
      });
      if (!response.ok) {
        throw new Error(`Geolocation request failed (${response.status})`);
      }

      const geolocation = await response.json();
      return {
        country: {
          code: geolocation.country_code,
          name: geolocation.country_name,
        },
        city: geolocation.city,
        zipCode: geolocation.postal,
        coordinates: [geolocation.latitude, geolocation.longitude],
        state: geolocation.state,
      };
    } catch (error) {
      console.error('Unable to fetch geolocation details', error);
      return null;
    } finally {
      clearTimeout(timeoutId);
    }
  };

  const handleEmailClick = (
    clickEvent: React.MouseEvent<HTMLAnchorElement>
  ) => {
    const data = formRef.current ? new FormData(formRef.current) : null;
    const subject = encodeURIComponent("Saw your portfolio, let's connect");
    const message = encodeURIComponent(String(data?.get('message') ?? ''));

    clickEvent.currentTarget.href = `mailto:shadman.afzal.7@gmail.com?subject=${subject}&body=${message}`;
  };

  return (
    <motion.section
      id='contact'
      className='scroll-mt-20'
      initial={{ opacity: 0 }}
      animate={{
        opacity: 1,
        transition: { delay: 0.2, duration: 0.4, ease: 'easeIn' },
      }}
    >
      <div className='site-section scroll-mt-20 flex flex-col gap-8 md:flex-row lg:gap-16'>
        <div className='surface-card w-full px-5 py-5 sm:px-7 sm:py-6 lg:w-[55%]'>
          <h2 className='pb-2 text-2xl font-semibold tracking-tight text-white'>
            Let&apos;s connect
          </h2>
          <div className='leading-relaxed text-white/65'>
            Have a question, want to share an idea, or just say hello? Send me a
            message and I&apos;ll get back to you.
          </div>
          <form
            className='mt-5 flex flex-col gap-4'
            onSubmit={onFormSubmit}
            ref={formRef}
          >
            <div className='flex lg:flex-row flex-col gap-4'>
              <input
                name='firstname'
                className='min-w-0 flex-1 rounded-xl border border-line bg-black px-4 py-3 text-sm text-white outline-none transition-colors placeholder:text-white/40 focus:border-zinc-500 focus:ring-2 focus:ring-white/10'
                placeholder='Firstname'
                aria-label='First name'
                required
                autoComplete='off'
              />
              <input
                name='lastname'
                className='min-w-0 flex-1 rounded-xl border border-line bg-black px-4 py-3 text-sm text-white outline-none transition-colors placeholder:text-white/40 focus:border-zinc-500 focus:ring-2 focus:ring-white/10'
                placeholder='Lastname'
                aria-label='Last name'
                required
                autoComplete='off'
              />
            </div>
            <div className='flex lg:flex-row flex-col gap-4'>
              <input
                name='email'
                className='min-w-0 flex-1 rounded-xl border border-line bg-black px-4 py-3 text-sm text-white outline-none transition-colors placeholder:text-white/40 focus:border-zinc-500 focus:ring-2 focus:ring-white/10'
                placeholder='Email Address'
                aria-label='Email address'
                required
                type='email'
                autoComplete='off'
              />
              <input
                name='phone'
                className='min-w-0 flex-1 rounded-xl border border-line bg-black px-4 py-3 text-sm text-white outline-none transition-colors placeholder:text-white/40 focus:border-zinc-500 focus:ring-2 focus:ring-white/10'
                placeholder='Phone Number'
                aria-label='Phone number'
                autoComplete='off'
                type='tel'
                inputMode='tel'
              />
            </div>
            <div className='flex md:flex-row flex-col gap-4'>
              <textarea
                name='message'
                className='min-w-0 flex-1 resize-none rounded-xl border border-line bg-black px-4 py-3 text-sm text-white outline-none transition-colors placeholder:text-white/40 focus:border-zinc-500 focus:ring-2 focus:ring-white/10'
                placeholder='Please enter your message...'
                aria-label='Message'
                required
                rows={5}
                autoComplete='off'
              />
            </div>
            <div className='flex justify-center md:justify-start'>
              <button
                type='submit'
                className='h-11 w-52 rounded-full bg-white text-sm font-semibold text-black transition-all duration-200 ease-in-out hover:bg-zinc-200 active:scale-[0.98] disabled:cursor-wait disabled:opacity-70'
                disabled={isLoading}
                aria-label='submit'
              >
                {isLoading ? (
                  <div className='flex justify-center items-center gap-2'>
                    <AiOutlineLoading
                      className='animate-spin'
                      size={18}
                      strokeWidth={36}
                    />
                    <span>Sending</span>
                  </div>
                ) : (
                  <span>Send Message</span>
                )}
              </button>
            </div>
          </form>
        </div>
        <div className='hidden flex-1 flex-col items-start justify-center gap-6 md:flex'>
          {phoneNumber && (
            <div className='flex items-center gap-4'>
              <div className='surface-card p-4 text-white'>
                <IoCall size={26} />
              </div>
              <div className='flex flex-col justify-center gap-1'>
                <div className='text-sm leading-tight text-white/50'>Phone</div>
                <a
                  href={`tel:+91${phoneNumber}`}
                  className='transition-colors hover:text-white/70'
                >
                  +91 {phoneNumber}
                </a>
              </div>
            </div>
          )}
          <div className='flex gap-4'>
            <div className='surface-card p-4 text-white'>
              <MdAlternateEmail size={26} />
            </div>
            <div className='flex flex-col justify-center gap-1'>
              <div className='text-sm leading-tight text-white/50'>Email</div>
              <a
                target='_blank'
                rel='noopener noreferrer'
                href='mailto:shadman.afzal.7@gmail.com'
                className='transition-colors hover:text-white/70'
              >
                shadman.afzal.7@gmail.com
              </a>
            </div>
          </div>
          <div className='flex gap-4'>
            <div className='surface-card p-4 text-white'>
              <MdLocationPin size={26} />
            </div>
            <div className='flex flex-col justify-center gap-1'>
              <div className='text-sm leading-tight text-white/50'>Address</div>
              <div>New Delhi, India</div>
            </div>
          </div>
          <div className='flex gap-4'>
            <div className='surface-card p-4 text-white'>
              <FaLinkedinIn size={26} />
            </div>
            <div className='flex flex-col justify-center gap-1'>
              <div className='text-sm leading-tight text-white/50'>
                LinkedIn
              </div>
              <a
                target='_blank'
                rel='noopener noreferrer'
                href='https://www.linkedin.com/in/shadman-afzal'
                className='transition-colors hover:text-white/70'
              >
                linkedin.com/in/shadman-afzal
              </a>
            </div>
          </div>
        </div>
      </div>
      {showModal && modalData && (
        <div
          className='fixed inset-0 z-50 flex items-center justify-center bg-black/75 backdrop-blur-sm'
          onClick={() => setShowModal(false)}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.8, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.25, ease: 'easeOut' }}
            className='surface-card relative flex w-[90%] flex-col gap-4 p-6 text-center sm:w-[380px]'
            onClick={(e) => e.stopPropagation()}
          >
            <div className='flex justify-center'>
              {modalData.success ? (
                <IoCheckmarkCircleOutline className='text-primary' size={56} />
              ) : (
                <IoInformationCircleOutline
                  className='text-white/70'
                  size={56}
                />
              )}
            </div>

            <div className='text-lg font-semibold'>
              {modalData.success ? 'Thanks for reaching out!' : 'A quick note'}
            </div>

            <div className='px-2 text-sm leading-relaxed text-white/65'>
              {modalData.message}
            </div>
            {!modalData.success && (
              <a
                href='mailto:shadman.afzal.7@gmail.com'
                className='text-sm font-medium underline underline-offset-4'
                onClick={handleEmailClick}
              >
                Email me directly
              </a>
            )}

            <button
              onClick={() => setShowModal(false)}
              className='pill-link pill-link-primary mt-2'
            >
              Close
            </button>
          </motion.div>
        </div>
      )}
    </motion.section>
  );
}
