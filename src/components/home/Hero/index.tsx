import { IconType } from 'react-icons';
import { FaLinkedinIn } from 'react-icons/fa';
import { RiGithubFill, RiInstagramFill, RiTwitterXFill } from 'react-icons/ri';
import { SiGmail } from 'react-icons/si';
import ProfileImage from './ProfileImage';
import { formatYearsOfExperience } from '@/lib/experience';

const Hero: React.FC = () => {
  const socialLinks: { href: string; logo: IconType; ariaLabel: string }[] = [
    {
      href: 'https://github.com/ShadmanAfzal/',
      logo: RiGithubFill,
      ariaLabel: 'View my GitHub account',
    },
    {
      href: 'https://www.linkedin.com/in/shadman-afzal',
      logo: FaLinkedinIn,
      ariaLabel: 'View my Linkedin profile',
    },
    {
      href: 'https://x.com/shadman_nawab',
      logo: RiTwitterXFill,
      ariaLabel: 'Follow me on X',
    },
    {
      href: 'https://www.instagram.com/shadmanafzal.in/',
      logo: RiInstagramFill,
      ariaLabel: 'Follow me on Instagram',
    },
    {
      href: 'mailto:shadmana.afzal.7@gmail.com',
      logo: SiGmail,
      ariaLabel: 'Message me on Gmail',
    },
  ];

  return (
    <div className='mx-auto flex max-w-3xl flex-col items-center text-center'>
      <div className='mb-7 inline-flex items-center gap-2 rounded-full border border-line bg-black/70 px-4 py-2 text-sm text-white/65'>
        <span className='h-2 w-2 rounded-full bg-success' aria-hidden='true' />
        Fullstack developer · New Delhi, India
      </div>
      <div className='flex flex-col items-center gap-5 sm:flex-row sm:gap-6'>
        <ProfileImage />
        <div className='text-center sm:text-left'>
          <p className='mb-1 text-sm font-medium uppercase tracking-[0.16em] text-white/55'>
            Hello, I&apos;m
          </p>
          <h1 className='text-balance text-4xl font-semibold leading-[1.05] tracking-tight text-white sm:text-5xl lg:text-[60px]'>
            Shadman Afzal
          </h1>
          <p className='mt-2 text-base text-white/65 sm:text-lg'>
            Fullstack JavaScript developer
          </p>
        </div>
      </div>
      <p className='mt-7 max-w-2xl text-balance text-base leading-7 text-white/65 sm:text-lg sm:leading-8'>
        I build reliable, scalable software with Node.js, React, and AWS. Based
        in New Delhi, with {formatYearsOfExperience()} years of experience
        solving real-world product challenges.
      </p>
      <div className='mt-7 flex flex-col items-center gap-4 sm:flex-row'>
        <div className='flex flex-wrap justify-center gap-3'>
          <a
            href='https://resume.shadmanafzal.in?download=true'
            className='pill-link pill-link-primary'
            download
            aria-label='Download my CV'
          >
            Download CV <span aria-hidden='true'>↓</span>
          </a>
          <a href='#projects' className='pill-link pill-link-secondary'>
            View projects <span aria-hidden='true'>→</span>
          </a>
        </div>
        <div className='flex gap-2'>
          {socialLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              target='_blank'
              rel='noopener noreferrer'
              className='grid h-10 w-10 place-items-center rounded-full border border-line text-white/70 transition-colors hover:border-zinc-600 hover:bg-zinc-900 hover:text-white'
              aria-label={link.ariaLabel}
            >
              <link.logo size={17} aria-hidden='true' />
            </a>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Hero;
