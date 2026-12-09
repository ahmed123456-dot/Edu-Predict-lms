import React, { useEffect, useState } from 'react';

const useWindowWidth = () => {
  const [width, setWidth] = useState(
    typeof window !== 'undefined' ? window.innerWidth : 1200
  );
  useEffect(() => {
    const onResize = () => setWidth(window.innerWidth);
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);
  return width;
};

const quickLinks = ['About Us', 'Courses', 'Instructors', 'Contact'];
const supportLinks = ['Help Center', 'Terms of Service', 'Privacy Policy', 'FAQ'];
const socials = ['Facebook', 'Twitter', 'LinkedIn', 'Instagram'];

export const Footer = () => {
  const width = useWindowWidth();
  const isTablet = width < 1024; // 2 columns
  const isMobile = width < 600; // 1 column

  const columns = isMobile ? 1 : isTablet ? 2 : 4;

  const headingStyle = {
    fontSize: '16px',
    fontWeight: '600',
    margin: '0 0 16px 0',
  };

  const linkStyle = {
    color: '#94a3b8',
    textDecoration: 'none',
    fontSize: '14px',
    transition: 'color 0.2s',
  };

  const renderLinks = (items) => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
      {items.map((link) => (
        <a
          key={link}
          href="#"
          style={linkStyle}
          onMouseOver={(e) => (e.currentTarget.style.color = '#667eea')}
          onMouseOut={(e) => (e.currentTarget.style.color = '#94a3b8')}
        >
          {link}
        </a>
      ))}
    </div>
  );

  return (
    <footer
      style={{
        background: '#1e293b',
        padding: isMobile ? '40px 20px 24px' : isTablet ? '50px 30px 28px' : '60px 50px 30px',
        color: 'white',
      }}
    >
      <div style={{ maxWidth: '1600px', margin: '0 auto' }}>
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: `repeat(${columns}, 1fr)`,
            gap: isMobile ? '32px' : '40px',
            marginBottom: '40px',
          }}
        >
          <div>
            <h3
              style={{
                fontSize: isMobile ? '22px' : '24px',
                fontWeight: '700',
                margin: '0 0 16px 0',
              }}
            >
              EduManage
            </h3>
            <p
              style={{
                fontSize: '14px',
                color: '#94a3b8',
                lineHeight: '1.6',
                margin: 0,
              }}
            >
              Empowering learners worldwide with quality education and expert instructors.
            </p>
          </div>

          <div>
            <h4 style={headingStyle}>Quick Links</h4>
            {renderLinks(quickLinks)}
          </div>

          <div>
            <h4 style={headingStyle}>Support</h4>
            {renderLinks(supportLinks)}
          </div>

          <div>
            <h4 style={headingStyle}>Connect</h4>
            <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
              {socials.map((social) => (
                <a
                  key={social}
                  href="#"
                  aria-label={social}
                  style={{
                    width: '40px',
                    height: '40px',
                    borderRadius: '8px',
                    background: 'rgba(255, 255, 255, 0.1)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: 'white',
                    textDecoration: 'none',
                    fontSize: '12px',
                    transition: 'all 0.2s',
                  }}
                  onMouseOver={(e) => {
                    e.currentTarget.style.background = '#667eea';
                    e.currentTarget.style.transform = 'translateY(-2px)';
                  }}
                  onMouseOut={(e) => {
                    e.currentTarget.style.background = 'rgba(255, 255, 255, 0.1)';
                    e.currentTarget.style.transform = 'translateY(0)';
                  }}
                >
                  {social[0]}
                </a>
              ))}
            </div>
          </div>
        </div>

        <div
          style={{
            borderTop: '1px solid rgba(255, 255, 255, 0.1)',
            paddingTop: '30px',
            textAlign: 'center',
            color: '#94a3b8',
            fontSize: '14px',
          }}
        >
          © 2024 EduManage. All rights reserved.
        </div>
      </div>
    </footer>
  );
};