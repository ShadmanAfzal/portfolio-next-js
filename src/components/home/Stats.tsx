import { getYearsOfExperience } from '@/lib/experience';

type Stat = {
  value: string;
  label: string;
};

const Stats = () => {
  const commits = Number(process.env.NEXT_PUBLIC_GITHUB_TOTAL_COMMITS);
  const stats: Stat[] = [
    { value: `${getYearsOfExperience()}+`, label: 'Years of experience' },
    { value: '18', label: 'Projects completed' },
    { value: '17', label: 'Technologies mastered' },
    ...(Number.isFinite(commits) && commits > 0
      ? [{ value: commits.toLocaleString('en-US'), label: 'Total commits' }]
      : []),
  ];

  return (
    <div
      className={`mx-auto mt-12 grid max-w-3xl overflow-hidden rounded-3xl border border-line ${
        stats.length === 4 ? 'grid-cols-2 sm:grid-cols-4' : 'grid-cols-3'
      }`}
    >
      {stats.map((stat, index) => (
        <div
          key={stat.label}
          className={`flex min-h-24 flex-col items-center justify-center gap-1 px-2 py-4 text-center sm:min-h-28 ${
            index > 0 ? 'border-l border-line' : ''
          } ${stats.length === 4 && index > 1 ? 'border-t border-line sm:border-t-0' : ''}`}
        >
          <span className='text-2xl font-semibold tracking-tight sm:text-3xl'>
            {stat.value}
          </span>
          <span className='text-xs text-white/55 sm:text-sm'>{stat.label}</span>
        </div>
      ))}
    </div>
  );
};

export default Stats;
