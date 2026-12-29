import { IconType } from 'react-icons';
import { BiLogoPostgresql } from 'react-icons/bi';
import { DiMongodb } from 'react-icons/di';
import {
  FaAws,
  FaCss3,
  FaDocker,
  FaHtml5,
  FaNodeJs,
  FaReact,
} from 'react-icons/fa';
import { FaFlutter } from 'react-icons/fa6';
import { IoLogoFirebase } from 'react-icons/io5';
import {
  SiDart,
  SiDjango,
  SiGit,
  SiJavascript,
  SiKubernetes,
  SiNestjs,
  SiNextdotjs,
  SiPython,
  SiRedux,
  SiTailwindcss,
  SiTypescript,
} from 'react-icons/si';

type SkillType = {
  label: string;
  logo: IconType;
};

const Skills = () => {
  const skills: SkillType[] = [
    {
      label: 'AWS',
      logo: FaAws,
    },
    {
      label: 'Javascript',
      logo: SiJavascript,
    },
    {
      label: 'Typescript',
      logo: SiTypescript,
    },
    {
      label: 'Dart',
      logo: SiDart,
    },
    {
      label: 'Python',
      logo: SiPython,
    },
    {
      label: 'Node.js',
      logo: FaNodeJs,
    },
    {
      label: 'Nest.js',
      logo: SiNestjs,
    },
    {
      label: 'React.js',
      logo: FaReact,
    },
    {
      label: 'Next.js',
      logo: SiNextdotjs,
    },
    {
      label: 'Redux',
      logo: SiRedux,
    },
    {
      label: 'Tailwind CSS',
      logo: SiTailwindcss,
    },
    {
      label: 'Django',
      logo: SiDjango,
    },
    {
      label: 'Docker',
      logo: FaDocker,
    },
    {
      label: 'Kubernetes',
      logo: SiKubernetes,
    },
    {
      label: 'Firebase',
      logo: IoLogoFirebase,
    },
    {
      label: 'Flutter',
      logo: FaFlutter,
    },
    {
      label: 'HTML',
      logo: FaHtml5,
    },
    {
      label: 'CSS',
      logo: FaCss3,
    },
    {
      label: 'Git',
      logo: SiGit,
    },
    {
      label: 'MongoDB',
      logo: DiMongodb,
    },
    {
      label: 'PostgreSQL',
      logo: BiLogoPostgresql,
    },
  ];

  return (
    <>
      <div className='flex flex-col gap-2'>
        <h2 className='text-3xl font-semibold tracking-tight text-white'>
          My Skills
        </h2>
        <div className='text-[15px] leading-relaxed text-white/65'>
          Proficient in Node.js, Next.js, React.js, Tailwind CSS, TypeScript,
          AWS, Docker with a focus on building responsive and scalable web
          applications.
        </div>
      </div>
      <div className='grid grid-cols-2 gap-3 py-5 sm:grid-cols-3 xl:grid-cols-4'>
        {skills.map((skill) => (
          <div
            key={skill.label}
            className='surface-card flex min-h-24 items-center gap-3 p-4 text-white/75 transition-colors hover:border-zinc-700 hover:text-white'
          >
            <skill.logo size={28} aria-hidden='true' />
            <span className='text-sm font-medium'>{skill.label}</span>
          </div>
        ))}
      </div>
    </>
  );
};

export default Skills;
