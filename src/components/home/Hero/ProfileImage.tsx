import Image from 'next/image';

const ProfileImage = () => {
  return (
    <div className='relative h-28 w-28 shrink-0 overflow-hidden rounded-3xl border border-line bg-white p-2 sm:h-32 sm:w-32'>
      <Image
        src='/images/avatar_v2.webp'
        className='object-contain'
        alt='Portrait illustration of Shadman Afzal'
        fill
        priority
        sizes='(max-width: 640px) 112px, 128px'
      />
    </div>
  );
};

export default ProfileImage;
