import { experience } from '@/data/experience';

export function ExperienceSection() {
  return (
    <section className="experience-section" id="EXPERIENCE">
      <div className="container">
        <h1 className="sub-title">Experience</h1>
        <div className="line">
          <div className="color" />
        </div>
        <div className="experience-card mt-3 my-3">
          <div className="row">
            {experience.map((item) => (
              <div key={item.id} className="col-md-3 col-sm-12 pt-3">
                <div className={`card ${item.accentClass} card-exp`}>
                  <img className="card-img-top" src={item.logo} alt={item.company} />
                  <div className="card-body">
                    <h2>{item.company}</h2>
                    <p>{item.role}</p>
                    <p className="card-text">{item.period}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
