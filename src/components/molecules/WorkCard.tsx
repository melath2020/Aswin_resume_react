import type { WorkItem } from '@/data/works';

interface Props {
  item: WorkItem;
  colClassName?: string;
}

export function WorkCard({ item, colClassName = 'col-md-4 col-sm-12 pt-3' }: Props) {
  return (
    <div className={colClassName}>
      <div className={`card work-plate ${item.accentClass}`}>
        {item.ribbon && <div className="ribbon">{item.ribbon}</div>}
        <img src={item.image} className="card-img-top" alt={item.title} />
        <div className="card-body">
          <p className="card-text">
            {item.title}
            <br />
            <a href={item.domainUrl} className="href" target="_blank" rel="noopener noreferrer">
              <span className="domain">Domain: {item.domain}</span>
            </a>
            {item.tech && (
              <>
                <br />
                <span className="tech">Technologies: {item.tech}</span>
              </>
            )}
          </p>
        </div>
      </div>
    </div>
  );
}
