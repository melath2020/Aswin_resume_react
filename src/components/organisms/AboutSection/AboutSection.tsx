import { FocusSection } from './FocusSection';

export function AboutSection() {
  const calculateAge = (dob: string): number => {
    const birthDate = new Date(dob);
    const today = new Date();

    let age = today.getFullYear() - birthDate.getFullYear();
    const monthDiff = today.getMonth() - birthDate.getMonth();

    if (
      monthDiff < 0 ||
      (monthDiff === 0 && today.getDate() < birthDate.getDate())
    ) {
      age--;
    }

    return age;
  };
  return (
    <section className='about-section mb-3 mt-5' id='ABOUTUS'>
      <div className='container'>
        <h1 className='sub-title'>
          About Me
          <div className='line'>
            <div className='color' />
          </div>
        </h1>
        <p className='title-sub'>
          To Seek an Organization where my efforts and innovative ideas are
          valued for, and environment with proffessionalism and chance given to
          prove my knowledge.
        </p>
        <div className='row'>
          <div className='col-md-4 col-sm-12'>
            <div className='mt-2'>
              <img
                src='/assets/profile-img-2.jpg'
                alt='Aswin Sudhakaran'
                className='img-prf'
              />
            </div>
          </div>
          <div className='col-md-8 col-sm-12 right'>
            <h4>Software Developer &amp; Graphic Designer.</h4>
            <p>
              I am a BMMC Graduate under University Of Calicut in 2019,
              Extremely motivated to constantly develop my skills and grow
              professionally. I am confident in my ability to come up with
              interesting new ideas and innovation to my firm and work hard to
              achieve my goals.
            </p>
            <table className='table'>
              <tbody>
                <tr>
                  <td>
                    <b>Birthday :</b> 04/09/1998
                  </td>
                  <td>
                    <b>Age :</b> {calculateAge('1998-09-04')}
                  </td>
                </tr>
                <tr>
                  <td>
                    <b>Website :</b> aswinsudhakaran.in
                  </td>
                  <td>
                    <b>Degree :</b> BMMC
                  </td>
                </tr>
                <tr>
                  <td>
                    <b>
                      Mob :
                      <br />
                    </b>
                    +91 8304802069 , 9846932069
                  </td>
                  <td>
                    <b>
                      Email:
                      <br />
                    </b>
                    aswinsudhakaran98@gmail.com
                  </td>
                </tr>
                <tr>
                  <td>
                    <b>City :</b> Vadakara, Calicut
                  </td>
                  <td>
                    <b>Freelance :</b> Not Availiable at this moment
                  </td>
                </tr>
              </tbody>
            </table>
            <p>
              Frontend-focused software engineer with experience in composable
              commerce and product dashboards. New ideas and innovation for my
              firm come naturally, and hard work gets me to my goals.
            </p>
            <>
              <FocusSection />
            </>
          </div>
        </div>
      </div>
    </section>
  );
}
