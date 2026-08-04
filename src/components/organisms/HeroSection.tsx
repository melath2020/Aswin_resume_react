'use client';

import { useTypewriter } from '@/hooks/useTypewriter';
import { SocialLinks } from '@/components/atoms/SocialLinks';

const roles = [
  'Software Developer (MERN).',
  'Frontend Developer.',
  'React Developer.',
  'Next.js Developer.',
  'Freelancer.',
  'Graphic Designer.',
  'CommerceTools Frontend Developer',
];

export function HeroSection() {
  const rotating = useTypewriter(roles, 2000);

  return (
    <section className="hero-section" id="HOME">
      <div className="container">
        <div className="row">
          <div className="col-md-6 col-sm-12">
            <div className="hero-text">
              <h1>ASWIN SUDHAKARAN</h1>
              <h5>
                I am a{' '}
                <span className="txt-rotate">
                  <span className="wrap">{rotating}</span>
                </span>
              </h5>
              <p className="sub-text">
                Highly creative and multitalented Developer with extensive experience in Frontend
                technologies, Graphic Designing, Multimedia &amp; problem-solving. Exceptional
                collaborative and interpersonal skills.
              </p>
              <div className="social-media">
                <h6>Connect Me</h6>
                <SocialLinks />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
