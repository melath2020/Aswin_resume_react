'use client';

import { useState } from 'react';
import emailjs from '@emailjs/browser';
import { SocialLinks } from '@/components/atoms/SocialLinks';

export function ContactSection() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });

  const [status, setStatus] = useState('');

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    try {
      await emailjs.send(
        'service_tgx67qu',
        'template_xod9wy8',
        formData,
        'KSaor8lYZJ_yANDtt',
      );

      setStatus('Message sent successfully!');
      setFormData({
        name: '',
        email: '',
        subject: '',
        message: '',
      });
    } catch (error) {
      console.error(error);
      setStatus('Failed to send message. Please try again.');
    }
  };

  return (
    <section className='contact-section' id='CONTACT'>
      <div className='container'>
        <h1 className='sub-title'>
          Contact Me
          <div className='line'>
            <div className='color' />
          </div>
        </h1>

        <div className='row top-contact'>
          <div className='col-md-4 col-sm-12'>
            <div className='contact'>
              <p>
                <b>Mob : </b>9846932069 , 8304802069
              </p>

              <div className='address'>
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

              <SocialLinks className='media-icons' variant='contact' />
            </div>
          </div>

          <div className='col-md-8 col-sm-12'>
            <form onSubmit={handleSubmit}>
              <div className='row'>
                <div className='mb-2 col-6 pt-2'>
                  <input
                    name='name'
                    value={formData.name}
                    onChange={handleChange}
                    type='text'
                    className='form-control'
                    placeholder='Your Name'
                    required
                  />
                </div>

                <div className='mb-2 col-6 pt-2'>
                  <input
                    name='email'
                    value={formData.email}
                    onChange={handleChange}
                    type='email'
                    className='form-control'
                    placeholder='Your Email'
                    required
                  />
                </div>

                <div className='mb-2 col-12 pt-2'>
                  <input
                    name='subject'
                    value={formData.subject}
                    onChange={handleChange}
                    type='text'
                    className='form-control'
                    placeholder='Subject'
                  />
                </div>

                <div className='form-floating pt-2'>
                  <textarea
                    name='message'
                    value={formData.message}
                    onChange={handleChange}
                    className='form-control'
                    placeholder='Leave a comment here'
                    style={{ height: '100px' }}
                    required
                  />
                </div>
              </div>

              <div className='col text-center pt-2'>
                <button type='submit' className='btn-submit'>
                  Submit
                </button>

                {status && <p>{status}</p>}
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
