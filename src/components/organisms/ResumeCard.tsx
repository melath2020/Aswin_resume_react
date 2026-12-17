export default function ResumeCard() {
  return (
    <section
      aria-labelledby='resume-title'
      className='mx-auto my-10 flex w-full max-w-3xl flex-col items-center justify-center gap-2 rounded border border-orange-100 bg-white p-6 text-center shadow-[inset_5px_0_0_0_#ea580c]'>
      <div className='w-full'>
        <h6
          id='resume-title'
          className='mb-1 text-lg font-semibold text-stone-900'>
          DOWNLOAD MY UPDATED RESUME
        </h6>

        <p className='mt-1 text-sm leading-relaxed text-stone-500'>
          Download my resume in PDF format to explore my experience, technical
          skills, and projects.
        </p>
      </div>

      <a
        href='/assets/Resume/AswinSResume.pdf'
        download='AswinS-Resume.pdf'
        className='group inline-flex h-12 w-44 shrink-0 items-center justify-center gap-2.5 rounded-full bg-orange-600 px-6 font-semibold text-white no-underline transition-colors hover:bg-orange-700 hover:no-underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange-600'>
        <svg
          viewBox='0 0 24 24'
          aria-hidden='true'
          fill='none'
          stroke='currentColor'
          strokeWidth='2'
          strokeLinecap='square'
          strokeLinejoin='round'
          className='h-5 w-5 transition-transform group-hover:translate-y-0.5 motion-reduce:transition-none'>
          <path d='M12 3v12m0 0 4-4m-4 4-4-4M5 21h14' />
        </svg>
        Resume
      </a>
    </section>
  );
}
