'use client';

import { formatYearsOfExperience } from '@/lib/experience';

const AboutMe = () => {
  const yearsOfExperience = formatYearsOfExperience();
  const phoneNumber = process.env.NEXT_PUBLIC_PHONE_NUMBER;

  const details = [
    {
      key: 'Name',
      value: 'Shadman Afzal',
    },
    ...(phoneNumber
      ? [
          {
            key: 'Phone',
            value: `+91 ${phoneNumber}`,
            link: `tel:+91${phoneNumber}`,
          },
        ]
      : []),
    {
      key: 'Email',
      value: 'shadman.afzal.7@gmail.com',
      link: 'mailto:shadman.afzal.7@gmail.com',
    },
    {
      key: 'Experience',
      value: `${yearsOfExperience} Years`,
    },
    {
      key: 'Language',
      value: 'English',
    },
    {
      key: 'Location',
      value: 'New Delhi, India',
    },
    {
      key: 'GitHub',
      value: 'github.com/ShadmanAfzal',
      link: 'https://github.com/ShadmanAfzal/',
    },
    {
      key: 'LinkedIn',
      value: 'linkedin.com/in/shadman-afzal',
      link: 'https://www.linkedin.com/in/shadman-afzal/',
    },
  ];

  return (
    <>
      <div className='flex flex-col gap-2'>
        <h2 className='text-3xl font-semibold tracking-tight text-white'>
          About Me
        </h2>
        <div className='text-[15px] leading-relaxed text-white/65'>
          I&apos;m a software engineer based in New Delhi, India, with{' '}
          {yearsOfExperience} years of experience in Node.js, React.js, and AWS.
          I focus on building software that solves real-world problems.
        </div>
      </div>
      <div className='grid grid-cols-1 gap-3 py-5 text-sm md:grid-cols-2'>
        {details.map((detail, idx) => {
          return (
            <div
              className='surface-card flex flex-wrap items-baseline gap-2 p-4'
              key={idx}
            >
              <span className='text-white/50'>{detail.key}</span>
              <span className='font-semibold text-white'>
                {detail.link ? (
                  <a
                    href={detail.link}
                    target='_blank'
                    rel='noopener noreferrer'
                    className='transition-colors hover:text-white/70'
                  >
                    {detail.value}
                  </a>
                ) : (
                  detail.value
                )}
              </span>
            </div>
          );
        })}
      </div>
    </>
  );
};

export default AboutMe;
