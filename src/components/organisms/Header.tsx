'use client';

import { useScrolledPast } from '@/hooks/useScrollPosition';
import { useMobileNav } from '@/hooks/useMobileNav';
import { NavLinks } from '@/components/molecules/NavLinks';

interface Props {
  basePath?: string; // pass 'index.html' when rendered on a non-home page (e.g. /works)
  brandLabel?: string; // 'Asw.' on home, 'Works' on the works page
}

export function Header({ basePath = '', brandLabel = 'Asw.' }: Props) {
  const scrolled = useScrolledPast(50);
  const { isOpen, open, close } = useMobileNav();

  return (
    <>
      <section className='header-section header'>
        <div className='container'>
          <div className='head-text'>
            <div className='row'>
              <div className='col-md-3 col-sm-12'>{brandLabel}</div>
              <div className='col-md-9 col-sm-12'>
                <NavLinks className='menu' basePath={basePath} />
                <span className='menu-mob'>
                  {isOpen ? (
                    <i
                      className='fa-solid fa-xmark'
                      onClick={close}
                      style={{ cursor: 'pointer' }}
                    />
                  ) : (
                    <i
                      className='fa-solid fa-bars'
                      onClick={open}
                      style={{ cursor: 'pointer' }}
                    />
                  )}
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* header-section (sticky) */}
      <section
        className='header-section header'
        id='navbar-header'
        style={{ top: scrolled ? 0 : -250 }}>
        <div className='container'>
          <div className='head-text'>
            <div className='row'>
              <div className='col-md-3 col-sm-12'>{brandLabel}</div>
              <div className='col-md-9 col-sm-12'>
                <NavLinks className='menu' basePath={basePath} />
                <span className='menu-mob'>
                  {isOpen ? (
                    <i
                      className='fa-solid fa-xmark'
                      onClick={close}
                      style={{ cursor: 'pointer' }}
                    />
                  ) : (
                    <i
                      className='fa-solid fa-bars'
                      onClick={open}
                      style={{ cursor: 'pointer' }}
                    />
                  )}
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* mobile-nav */}
      {isOpen && (
        <div className='mobile-nav-wrapper' style={{ display: 'block' }}>
          <div className='mobile-nav'>
            <NavLinks basePath={basePath} />
          </div>
        </div>
      )}
    </>
  );
}
