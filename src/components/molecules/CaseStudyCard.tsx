
import Link from 'next/link';
import type { CaseStudy } from '../../data/caseStudies';

export function CaseStudyCard({ item }: { item: CaseStudy }) {
  const rows = [
    ['Problem', item.problem],
    ['What I did', item.role],
    ['Result', item.result],
  ].filter(([, value]) => value);

  return (
    <article className='flex flex-col gap-6 rounded-2xl border border-[#eadfdb] bg-white p-5 text-left md:flex-row md:gap-8 md:p-8'>
      <div className='flex flex-1 flex-col gap-4'>
        <div>
          <h3 className='mb-1 text-2xl font-semibold'>{item.title}</h3>
          <p className='m-0 text-sm text-[#6b5f5b]'>{item.kind}</p>
        </div>

        {rows.length > 0 && (
          <dl className='m-0'>
            {rows.map(([label, value]) => (
              <div
                key={label}
                className='border-t border-[#eadfdb] py-3 sm:flex sm:gap-4'
              >
                <dt className='w-28 shrink-0 text-sm font-semibold'>
                  {label}
                </dt>
                <dd className='m-0 text-sm text-[#6b5f5b]'>
                  {value}
                </dd>
              </div>
            ))}
          </dl>
        )}

        {item.stack.length > 0 && (
          <p className='m-0 text-[13px] text-[#6b5f5b]'>
            {item.stack.join(' · ')}
          </p>
        )}

        <Link
          href={`/works/${item.slug}`}
          className='inline-block self-start rounded bg-[#c8452b] px-5 py-2.5 text-[13px] text-white no-underline hover:bg-[#b33c24]'
        >
          Read case study
        </Link>
      </div>

      {item.image && (
        <div className='w-full md:flex-1'>
          <img
            src={item.image}
            alt={`${item.title} screenshot`}
            className='h-auto w-full rounded-xl object-contain'
          />
        </div>
      )}
    </article>
  );
}
