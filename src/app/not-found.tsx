import { Footer } from '@/components/organisms/Footer';
import { Header } from '@/components/organisms/Header';
import Link from 'next/link';

export default function NotFound() {
  return (
    <>
      <main className='flex min-h-[80vh] items-center justify-center px-4 py-25 mt-10'>
        <div className='w-full max-w-2xl rounded border border-[#eadfdb] bg-white p-8 text-center md:p-14'>
          <p className='m-0 text-7xl font-bold leading-none text-[#c8452b] md:text-9xl'>
            404
          </p>

          <h1 className='sub-title mt-4'>Coming Soon</h1>
          <div className='line'>
            <div className='color' />
          </div>

          <p className='mx-auto mt-4 max-w-md text-sm text-[#6b5f5b] md:text-base'>
            This page is currently under construction. I’m still working on it,
            so please check back later.
          </p>

          <span className='mt-2 inline-flex items-center gap-2 rounded-full bg-[#f4ebe8] px-4 py-2 text-[13px] text-[#c8452b]'>
            <i className='fa-solid fa-screwdriver-wrench' aria-hidden='true' />
            Work in progress
          </span>

          <div className='mt-8 flex flex-col justify-center gap-3 sm:flex-row'>
            <Link
              href='/'
              className='rounded bg-[#c8452b] px-6 py-2.5 text-[13px] text-white no-underline transition-colors hover:bg-[#b33c24]'>
              Back to Home
            </Link>
          </div>
        </div>
      </main>
    </>
  );
}
