'use client';

import moment, { Moment } from 'moment';
import { useState } from 'react';
import { FaLocationDot } from 'react-icons/fa6';

const Experience = () => {
  const [experiences, setExperiences] = useState([
    {
      company: 'Squareboat',
      position: 'Software Engineer - Level 2',
      location: 'Gurugram, Inda',
      startDate: moment('2025-08-04', 'YYYY-MM-DD'),
      endDate: moment('2026-06-12', 'YYYY-MM-DD'),
      isCurrent: false,
      description: [
        'Architected and deployed scalable backend APIs for a job portal using Nest.js, implementing Sentry for real-time monitoring, PM2 for process management, and Redis queuesfor asynchronous email notifications, ensuring high availability and performance.',
        'Enhanced Service-desk platform with multi-channel notifications (Firebase, Twilio WhatsApp), secure OTP verification, and Redis based queue processing.',
        'Led full-stack development of Anchor testing platform usingNest.js monorepo architecture with LLM powered agentic evaluation and AI proctoring, reducing manual grading by 90%.',
      ],
      showMore: false,
    },
    {
      company: 'Tata Consultancy Services',
      position: 'Systems Engineer',
      location: 'Noida, Inda',
      startDate: moment('2022-07-21', 'YYYY-MM-DD'),
      endDate: moment('2025-07-31', 'YYYY-MM-DD'),
      isCurrent: false,
      description: [
        'Worked on multiple projects using the PERN stack, focusing on Node.js and React.js.',
        'Utilized a range of industry-standard tools including Jira, Contentful, ServiceNow, AWS, Docker, and more.',
        'Optimized API response time from 4 seconds to 20 milliseconds, resulting in a 99.5% reduced latency and significantly improved user experience globally.',
        'Designed and implemented AWS infrastructure for job execution utilizing ECS, AWS Lambda, CloudFormation, and Athena. Leveraged GitHub Actionsto streamline and automate code deployment through a robust CI/CD pipeline.',
      ],
      showMore: false,
    },
    {
      company: 'Appyhigh',
      position: 'SDE Intern',
      location: 'Remote',
      startDate: moment('2021-09-01', 'YYYY-MM-DD'),
      endDate: moment('2022-05-31', 'YYYY-MM-DD'),
      isCurrent: false,
      description: [
        'Created an Email client application with 100K users, developing both Front-end and Back-end. Incorporated multiple email clients such as Gmail, Outlook, and Yandex.',
        'Developed a Train Ticket booking application, incorporating features such as Ticket booking through the Razorpay payment gateway, real-time Train updates, PNR status tracking, Seat Availability, Train Search functionality, and IRCTC User Authentication integration.',
        'Utilized Flutter and applied the MVVM architecture with the Bloc pattern, integrating RxDart and GetX libraries. Also, used Node.js for API development.',
      ],
      showMore: false,
    },
  ]);

  const expandExperience = (company: string) => {
    const experience = experiences.map((experience) => {
      if (experience.showMore)
        return {
          ...experience,
          showMore: false,
        };

      if (experience.company === company)
        return {
          ...experience,
          showMore: true,
        };

      return {
        ...experience,
        showMore: false,
      };
    });

    setExperiences(experience);
  };

  const formatDate = (date: Moment): string => {
    return date.format('MMM YYYY');
  };

  return (
    <>
      <div className='flex flex-col gap-2'>
        <h2 className='text-3xl font-semibold tracking-tight text-white'>My Experience</h2>
        <div className='text-[15px] leading-relaxed text-white/65'>
          Experienced in developing scalable software solutions with expertise
          in full-stack development, cloud technologies, and system
          optimization.
        </div>
      </div>
      <div className='flex flex-col gap-3 py-5'>
        {experiences.map((experience, idx) => {
          const isExpanded = experience.showMore;
          return (
            <button
              type='button'
              key={idx}
              aria-expanded={isExpanded}
              aria-controls={`experience-details-${idx}`}
              className='surface-card flex w-full flex-col gap-2 p-5 text-left transition-colors hover:border-zinc-700 sm:p-6'
              onClick={() => expandExperience(experience.company)}
            >
              <div className='text-xs font-medium uppercase tracking-wide text-white/55'>
                {formatDate(experience.startDate)} -{' '}
                {experience.isCurrent
                  ? 'Present'
                  : formatDate(experience.endDate!)}
              </div>
              <div className='text-base font-semibold'>{experience.company}</div>
              <div className='flex flex-col justify-between gap-2 sm:flex-row sm:items-center'>
                <div className='text-sm text-white/65'>{experience.position}</div>
                <div className='flex items-center gap-2 text-sm text-white/55'>
                  <span className='text-white/70'>
                    <FaLocationDot />
                  </span>
                  {experience.location}
                </div>
              </div>
              <div
                id={`experience-details-${idx}`}
                className={`transition-all duration-300 overflow-hidden ${
                  isExpanded ? 'h-auto py-2' : 'h-0'
                }`}
              >
                <div className='flex flex-col gap-3'>
                  {isExpanded &&
                    experience.description.map((desc, idx) => (
                      <div className='flex gap-2' key={idx}>
                        <span className='text-white/55'>•</span>
                        <p className='text-sm leading-relaxed text-white/65'>{desc}</p>
                      </div>
                    ))}
                </div>
              </div>
            </button>
          );
        })}
      </div>
    </>
  );
};

export default Experience;
