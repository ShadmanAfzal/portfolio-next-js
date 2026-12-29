'use client';

import moment, { Moment } from 'moment';
import { FaLocationDot } from 'react-icons/fa6';

const Education = () => {
  const educations = [
    {
      college: 'Guru Gobind Singh Indraprastha University',
      degree: 'Bachelor of Technology in Information Technology',
      location: 'New Delhi, Inda',
      startDate: moment('2018-08-01', 'YYYY-MM-DD'),
      endDate: moment('2022-06-01', 'YYYY-MM-DD'),
      grade: '9.4 CGPA',
    },
    {
      college: 'KSK Academy',
      degree: 'Senior Secondary Education',
      location: 'New Delhi, India',
      startDate: moment('2017-05-01', 'YYYY-MM-DD'),
      endDate: moment('2018-05-31', 'YYYY-MM-DD'),
      grade: '88.8%',
    },
  ];

  const formatDate = (date: Moment): string => {
    return date.format('MMM YYYY');
  };

  return (
    <>
      <div className='flex flex-col gap-2'>
        <h2 className='text-3xl font-semibold tracking-tight text-white'>My Education</h2>
        <div className='text-[15px] leading-relaxed text-white/65'>
          Gained comprehensive knowledge in software development, data
          management, and emerging technologies, equipping me with the skills to
          apply innovative solutions to real-world challenges.
        </div>
      </div>
      <div className='flex flex-col gap-3 py-5'>
        {educations.map((experience, idx) => {
          return (
            <div
              key={idx}
              className='surface-card flex flex-col gap-2 p-5 sm:p-6'
            >
              <div className='text-xs font-medium uppercase tracking-wide text-white/55'>
                {formatDate(experience.startDate)} -{' '}
                {formatDate(experience.endDate!)}
              </div>
              <div className='flex flex-wrap items-center justify-between gap-2 text-[15px]'>
                <div className='font-semibold'>{experience.college}</div>
                <div className='rounded-full border border-line px-3 py-1 text-xs text-white/65'>{experience.grade}</div>
              </div>
              <div className='flex flex-wrap justify-between items-start gap-2'>
                <div className='text-sm text-white/65'>{experience.degree}</div>
                <div className='flex items-center gap-2 text-sm text-white/55'>
                  <span className='text-white/70'>
                    <FaLocationDot />
                  </span>
                  {experience.location}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </>
  );
};

export default Education;
