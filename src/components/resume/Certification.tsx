'use client';

import moment, { Moment } from 'moment';
import { IconType } from 'react-icons';
import { DiGoogleCloudPlatform } from 'react-icons/di';
import { FaAws } from 'react-icons/fa';

type CertificateType = {
  name: string;
  startDate: Moment;
  endDate: Moment | null;
  company: string;
  logo: IconType;
  link: string;
};

const Certification = () => {
  const certificate: CertificateType[] = [
    {
      name: 'AWS Certified Solutions Architect - Associate',
      startDate: moment('2024-10-09', 'YYYY-MM-DD'),
      endDate: moment('2027-10-09', 'YYYY-MM-DD'),
      company: 'Amazon Web Services',
      logo: FaAws,
      link: 'https://drive.google.com/file/d/1ah8DweP6oOBh8YYprZpIYWSDCjD7Ro6P/view?usp=sharing',
    },
    {
      name: 'AWS Certified Cloud Practitioner',
      startDate: moment('2023-11-18', 'YYYY-MM-DD'),
      endDate: moment('2026-11-18', 'YYYY-MM-DD'),
      company: 'Amazon Web Services',
      logo: FaAws,
      link: 'https://drive.google.com/file/d/1hdtNsywIMHW6_WeVbBc7ODzZi9tpx8zM/view?usp=sharing',
    },
    {
      name: '30 Days of Google Cloud',
      startDate: moment('2020-12-13', 'YYYY-MM-DD'),
      endDate: null,
      company: 'Google',
      logo: DiGoogleCloudPlatform,
      link: 'https://drive.google.com/file/d/10ODjnhWAKukZC93XEHwsnoLbHt7egGAr/view?usp=sharing',
    },
  ];

  const formatDate = (date: Moment): string => {
    return date.format('D MMM YYYY');
  };

  const showDuration = (startDate: Moment, endDate: Moment): string => {
    return formatDate(startDate) + ' - ' + formatDate(endDate);
  };

  return (
    <>
      <div className='flex flex-col gap-2'>
        <h2 className='text-3xl font-semibold tracking-tight text-white'>My Certifications</h2>
        <div className='text-[15px] leading-relaxed text-white/65'>
          Earned industry-recognized certifications in cloud computing,
          demonstrating comprehensive expertise in AWS architecture, deployment,
          and optimization.
        </div>
      </div>
      <div className='flex flex-col gap-3 py-5'>
        {certificate.map((cert, idx) => {
          return (
            <a
              key={idx}
              href={cert.link}
              target='_blank'
              rel='noopener noreferrer'
              className='surface-card flex flex-col items-start justify-center gap-1 p-5 transition-colors hover:border-zinc-700 sm:p-6'
            >
              <div className='flex items-center gap-4 '>
                <cert.logo size={28} className='shrink-0 text-white/75' />
                <div>
                  <div className='text-[15px] font-semibold'>{cert.name}</div>
                  <div className='pb-0.5 text-sm text-white/55'>{cert.company}</div>
                  {cert.endDate && (
                    <div className='text-sm'>
                      <span>Validity: </span>
                      <span className='text-white/65'>
                        {showDuration(cert.startDate, cert.endDate)}
                      </span>
                    </div>
                  )}
                </div>
              </div>
            </a>
          );
        })}
      </div>
    </>
  );
};

export default Certification;
