import { techStack } from '@/data/techStack';

export function TechSlider() {
  // duplicate the list once so the CSS loop is seamless
  const looped = [...techStack, ...techStack];

  return (
    <section className="tech-slider-section">
      <div className="tech-slider-track">
        {looped.map((tech, i) => (
          <div className="tech-slider-item" key={`${tech.id}-${i}`}>
            <i className={tech.icon} />
            <span>{tech.label}</span>
          </div>
        ))}
      </div>
    </section>
  );
}