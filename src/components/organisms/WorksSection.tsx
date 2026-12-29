// 'use client';

// import { useState } from 'react';
// import Link from 'next/link';
// import { works } from '@/data/works';
// import { designs } from '@/data/designs';
// import { WorkCard } from '@/components/molecules/WorkCard';
// import { DesignCard } from '@/components/molecules/DesignCard';
// import { Reveal } from '@/components/atoms/Reveal';

// type Tab = 'Coding' | 'Designing';

// const TABS: { id: Tab; label: string; icon: string }[] = [
//   { id: 'Coding', label: 'Coding Projects', icon: 'fa-terminal' },
//   { id: 'Designing', label: 'Designing', icon: 'fa-pen-nib' },
// ];

// export function WorksSection() {
//   const [activeTab, setActiveTab] = useState<Tab>('Coding');
//   const featured = works.filter((w) => w.category === 'coding');

//   return (
//     <section>
//       <div className='works-section' id='WORKS'>
//         <Reveal>
//           <div className='container'>
//             <h1 className='sub-title'>Works</h1>
//             <div className='line'>
//               <div className='color' />
//             </div>
//             <p className='pt-3 text-center sub-text'>
//               Selected project demos showcasing my development experience. Some
//               live projects cannot be shared publicly due to client
//               confidentiality and company policies.
//             </p>
//           </div>

//           <div
//             role='tablist'
//             aria-label='Work categories'
//             className='mt-4 flex justify-center gap-2'>
//             {TABS.map((tab) => {
//               const on = activeTab === tab.id;
//               return (
//                 <button
//                   key={tab.id}
//                   type='button'
//                   role='tab'
//                   id={`tab-${tab.id}`}
//                   aria-selected={on}
//                   aria-controls='works-panel'
//                   onClick={() => setActiveTab(tab.id)}
//                   className={`rounded border border-[#c8452b] px-4 py-1.5 text-[13px] transition-colors ${
//                     on
//                       ? 'bg-[#c8452b] text-white'
//                       : 'bg-transparent text-[#c8452b] hover:bg-[#c8452b]/10'
//                   }`}>
//                   <i
//                     className={`fa-solid ${tab.icon} mr-1.5`}
//                     aria-hidden='true'
//                   />
//                   {tab.label}
//                 </button>
//               );
//             })}
//           </div>
//         </Reveal>

//         <div
//           key={activeTab}
//           id='works-panel'
//           role='tabpanel'
//           aria-labelledby={`tab-${activeTab}`}
//           className='animate-fade-up'>
//           <div className='container'>
//             <div className='card-work pt-3'>
//               <div
//                 className={activeTab === 'Designing' ? 'row designing' : 'row'}>
//                 {activeTab === 'Coding' &&
//                   featured.map((item) => (
//                     <WorkCard key={item.id} item={item} />
//                   ))}

//                 {activeTab === 'Designing' &&
//                   (designs.length ? (
//                     designs.map((d) => <DesignCard key={d.id} item={d} />)
//                   ) : (
//                     <p className='py-10 text-center text-sm text-[#6b5f5b]'>
//                       No design works added yet.
//                     </p>
//                   ))}
//               </div>
//             </div>
//           </div>
//         </div>

//         <div className='mt-8 text-center'>
//           <Link
//             href='/works'
//             className='no-underline inline-block rounded bg-[#c8452b] px-6 py-2.5 text-[13px] text-white transition-colors hover:bg-[#b33c24]'>
//             View More
//           </Link>
//         </div>
//       </div>
//     </section>
//   );
// }
'use client';

import { useState } from 'react';
import Link from 'next/link';
import { caseStudies } from '@/data/caseStudies';
import { designs } from '@/data/designs';
import { CaseStudyCard } from '@/components/molecules/CaseStudyCard';
import { DesignCard } from '@/components/molecules/DesignCard';
import { Reveal } from '@/components/atoms/Reveal';

type Tab = 'Coding' | 'Designing';

const TABS: { id: Tab; label: string; icon: string }[] = [
  { id: 'Coding', label: 'Coding Projects', icon: 'fa-terminal' },
  { id: 'Designing', label: 'Designing', icon: 'fa-pen-nib' },
];

export function WorksSection() {
  const [activeTab, setActiveTab] = useState<Tab>('Coding');

  return (
    <section>
      <div className='works-section' id='WORKS mb-5'>
        <Reveal>
          <div className='container '>
            <h1 className='sub-title'>Works</h1>
            <div className='line'>
              <div className='color' />
            </div>
            <p className='pt-3 text-center sub-text'>
              Selected case studies. Some client work is anonymised because of
              confidentiality.
            </p>
          </div>

          {/* <div
            role='tablist'
            aria-label='Work categories'
            className='mt-4 mb-4 flex justify-center gap-2'>
            {TABS.map((tab) => {
              const on = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type='button'
                  role='tab'
                  id={`tab-${tab.id}`}
                  aria-selected={on}
                  aria-controls='works-panel'
                  onClick={() => setActiveTab(tab.id)}
                  className={`rounded border border-[#c8452b] px-4 py-1.5 text-[13px] transition-colors ${
                    on
                      ? 'bg-[#c8452b] text-white'
                      : 'bg-transparent text-[#c8452b] hover:bg-[#c8452b]/10'
                  }`}>
                  <i
                    className={`fa-solid ${tab.icon} mr-1.5`}
                    aria-hidden='true'
                  />
                  {tab.label}
                </button>
              );
            })}
          </div> */}
        </Reveal>

        <div
          key={activeTab}
          id='works-panel'
          role='tabpanel'
          aria-labelledby={`tab-${activeTab}`}
          className='animate-fade-up'>
          <div className='container'>
            <div className='card-work pt-3'>
              <div
                className={activeTab === 'Designing' ? 'row designing' : 'row'}>
                {activeTab === 'Coding' &&
                  caseStudies.map((item) => (
                    <div key={item.slug} className='col-12 mb-4'>
                      <CaseStudyCard item={item} />
                    </div>
                  ))}

                {activeTab === 'Designing' &&
                  (designs.length ? (
                    designs.map((d) => <DesignCard key={d.id} item={d} />)
                  ) : (
                    <p className='py-10 text-center text-sm text-[#6b5f5b]'>
                      No design works added yet.
                    </p>
                  ))}
              </div>
            </div>
          </div>
        </div>

        <div className='mt-8 text-center'>
          <Link
            href='/works'
            className='no-underline inline-block rounded bg-[#c8452b] px-6 py-2.5 text-[13px] text-white transition-colors hover:bg-[#b33c24]'>
            View More
          </Link>
        </div>
      </div>
    </section>
  );
}
