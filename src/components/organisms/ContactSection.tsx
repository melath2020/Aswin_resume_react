'use client';

import { SocialLinks } from '@/components/atoms/SocialLinks';

export function ContactSection() {
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // TODO: wire up to an email service (e.g. Formspree, EmailJS, or your own API route)
  };

  return (
    <section className="contact-section" id="CONTACT">
      <div className="container">
        <h1 className="sub-title">
          Contact Me
          <div className="line">
            <div className="color" />
          </div>
        </h1>
        <div className="row top-contact">
          <div className="col-md-4 col-sm-12">
            <div className="contact">
              <p>
                <b>Mob : </b>9846932069 , 8304802069
              </p>
              <div className="address">
                <h3>Address</h3>
                <p>
                  Melath (ho)
                  <br />
                  Kannambathkara
                  <br />
                  Kottappalli (po)
                  <br />
                  Vadakara
                  <br />
                  Kozhikode
                </p>
              </div>
              <SocialLinks className="media-icons" variant="contact" />
            </div>
          </div>
          <div className="col-md-8 col-sm-12">
            <form onSubmit={handleSubmit}>
              <div className="row">
                <div className="mb-2 col-6 pt-2">
                  <input type="text" className="form-control" placeholder="Your Name" required />
                </div>
                <div className="mb-2 col-6 pt-2">
                  <input type="email" className="form-control" placeholder="Your Email" required />
                </div>
                <div className="mb-2 col-12 pt-2">
                  <input type="text" className="form-control" placeholder="Subject" />
                </div>
                <div className="form-floating pt-2">
                  <textarea
                    className="form-control"
                    placeholder="Leave a comment here"
                    id="floatingTextarea2"
                    style={{ height: '100px' }}
                  />
                </div>
              </div>
              <div className="col text-center pt-2">
                <button type="submit" className="btn-submit">
                  Submit
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
