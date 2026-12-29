export default function Footer() {
  return (
    <footer className='border-t border-line bg-black/80 backdrop-blur-md'>
      <div className='mx-auto max-w-[1152px] px-5 py-6 lg:px-8'>
        <p className='text-center text-sm text-white/65'>
          © {new Date().getFullYear()} Shadman Afzal. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
