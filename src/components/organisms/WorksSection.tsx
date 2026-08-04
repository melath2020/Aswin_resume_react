'use client';

import { useState } from 'react';
import Link from 'next/link';
import { works } from '@/data/works';
import { designs } from '@/data/designs';
import { WorkCard } from '@/components/molecules/WorkCard';
import { DesignCard } from '@/components/molecules/DesignCard';

type Tab = 'Coding' | 'Designing';

export function WorksSection() {
  const [activeTab, setActiveTab] = useState<Tab>('Coding');
  const featured = works.filter((w) => w.category === 'coding');

  return (
    <section>
      <div className='works-section' id='WORKS'>
        <div className='container'>
          <h1 className='sub-title'>Works</h1>
          <div className='line'>
            <div className='color' />
          </div>
          <p className='pt-3 text-center sub-text'>
            Some of my best work demos updated here...
          </p>
        </div>

        <div className='w3-bar w3-black '>
          <button
            className='btn-cod'
            style={{ marginRight: '8px' }}
            onClick={() => setActiveTab('Coding')}>
            <i className='fa-solid fa-terminal' /> Coding Projects
          </button>
          <button
            className='btn-design'
            onClick={() => setActiveTab('Designing')}>
            <i className='fa-solid fa-pen-nib' /> Designing
          </button>
        </div>

        {activeTab === 'Coding' && (
          <div className='w3-container city'>
            <div className='container'>
              <div className='card-work pt-3'>
                <div className='row'>
                  {featured.map((item) => (
                    <WorkCard key={item.id} item={item} />
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'Designing' && (
          <div className='w3-container city'>
            <div className='container'>
              <div className='card-work'>
                <div className='row designing'>
                  {designs.map((d) => (
                    <DesignCard key={d.id} item={d} />
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

        <div className='portfolio-button'>
          <Link href='/works' className='href'>
            <button>View More</button>
          </Link>
        </div>
      </div>
    </section>
  );
}
