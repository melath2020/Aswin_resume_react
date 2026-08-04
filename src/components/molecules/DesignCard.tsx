import type { DesignItem } from '@/data/designs';

export function DesignCard({ item }: { item: DesignItem }) {
  return (
    <div className="col-md-4 col-sm-12 pt-3">
      <a href={item.url} className="href" target="_blank" rel="noopener noreferrer">
        <div className={`card ${item.accentClass}`}>
          <img src={item.image} className="card-img-top" alt={item.title} />
          <div className="card-body">
            <p className="card-text">{item.title}</p>
          </div>
        </div>
      </a>
    </div>
  );
}
