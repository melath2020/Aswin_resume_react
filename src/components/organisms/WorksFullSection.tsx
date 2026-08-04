'use client';

import { useState } from 'react';
import { works } from '@/data/works';
import { designs } from '@/data/designs';
import { WorkCard } from '@/components/molecules/WorkCard';
import { DesignCard } from '@/components/molecules/DesignCard';

type Tab = 'Coding' | 'React' | 'Express' | 'Designing';

const tabs: { key: Tab; label: string; icon: string }[] = [
  { key: 'Coding', label: 'Coding Projects', icon: 'fa-solid fa-terminal' },
  { key: 'React', label: 'React Projects', icon: 'fa-brands fa-react' },
  { key: 'Express', label: 'Express / Backend', icon: 'fa-solid fa-server' },
  { key: 'Designing', label: 'Designing', icon: 'fa-solid fa-pen-nib' },
];

export function WorksFullSection() {
  const [activeTab, setActiveTab] = useState<Tab>('Coding');

  const codingItems = works.filter((w) => w.category === 'coding');
  const reactItems = works.filter((w) => w.category === 'react');
  const expressItems = works.filter((w) => w.category === 'express');

  return (
    <section>
      <div className="works-section" id="WORKS">
        <div className="container">
          <h1 className="sub-title">Works</h1>
          <div className="line">
            <div className="color" />
          </div>
          <p className="pt-3 text-center sub-text">The full list of my work demos and designs.</p>
        </div>

        <div className="w3-bar w3-black">
          {tabs.map((tab) => (
            <button
              key={tab.key}
              className={tab.key === 'Coding' ? 'btn-cod' : 'btn-design'}
              onClick={() => setActiveTab(tab.key)}
              style={{ marginRight: '4px' }}
            >
              <i className={tab.icon} /> {tab.label}
            </button>
          ))}
        </div>

        {activeTab === 'Coding' && (
          <div className="w3-container city">
            <div className="container">
              <div className="card-work pt-3">
                <div className="row">
                  {codingItems.map((item) => (
                    <WorkCard key={item.id} item={item} colClassName="col-md-3 col-sm-12 pt-3" />
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'React' && (
          <div className="w3-container city">
            <div className="container pt-3">
              <div className="card-work">
                <div className="row">
                  {reactItems.map((item) => (
                    <WorkCard key={item.id} item={item} colClassName="col-md-3 col-sm-12 pt-3" />
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'Express' && (
          <div className="w3-container city">
            <div className="container">
              <div className="card-work">
                <div className="row">
                  {expressItems.map((item) => (
                    <WorkCard key={item.id} item={item} colClassName="col-md-3 col-sm-12 pt-3" />
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'Designing' && (
          <div className="w3-container city">
            <div className="container">
              <div className="card-work">
                <div className="row designing">
                  {designs.map((d) => (
                    <DesignCard key={d.id} item={d} />
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
