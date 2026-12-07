import React from 'react'

export const Footer = () => {
  return (
   <>
    <footer style={{
        background: '#1e293b',
        padding: '60px 50px 30px',
        color: 'white'
      }}>
        <div style={{ maxWidth: '1600px', margin: '0 auto' }}>
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(4, 1fr)',
            gap: '40px',
            marginBottom: '40px'
          }}>
            <div>
              <h3 style={{
                fontSize: '24px',
                fontWeight: '700',
                margin: '0 0 16px 0'
              }}>
                EduManage
              </h3>
              <p style={{
                fontSize: '14px',
                color: '#94a3b8',
                lineHeight: '1.6'
              }}>
                Empowering learners worldwide with quality education and expert instructors.
              </p>
            </div>
            <div>
              <h4 style={{
                fontSize: '16px',
                fontWeight: '600',
                margin: '0 0 16px 0'
              }}>
                Quick Links
              </h4>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                {['About Us', 'Courses', 'Instructors', 'Contact'].map((link) => (
                  <a key={link} href="#" style={{
                    color: '#94a3b8',
                    textDecoration: 'none',
                    fontSize: '14px',
                    transition: 'color 0.2s'
                  }}
                    onMouseOver={(e) => e.currentTarget.style.color = '#667eea'}
                    onMouseOut={(e) => e.currentTarget.style.color = '#94a3b8'}
                  >
                    {link}
                  </a>
                ))}
              </div>
            </div>
            <div>
              <h4 style={{
                fontSize: '16px',
                fontWeight: '600',
                margin: '0 0 16px 0'
              }}>
                Support
              </h4>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                {['Help Center', 'Terms of Service', 'Privacy Policy', 'FAQ'].map((link) => (
                  <a key={link} href="#" style={{
                    color: '#94a3b8',
                    textDecoration: 'none',
                    fontSize: '14px',
                    transition: 'color 0.2s'
                  }}
                    onMouseOver={(e) => e.currentTarget.style.color = '#667eea'}
                    onMouseOut={(e) => e.currentTarget.style.color = '#94a3b8'}
                  >
                    {link}
                  </a>
                ))}
              </div>
            </div>
            <div>
              <h4 style={{
                fontSize: '16px',
                fontWeight: '600',
                margin: '0 0 16px 0'
              }}>
                Connect
              </h4>
              <div style={{ display: 'flex', gap: '12px' }}>
                {['Facebook', 'Twitter', 'LinkedIn', 'Instagram'].map((social) => (
                  <a key={social} href="#" style={{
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
                    transition: 'all 0.2s'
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
          <div style={{
            borderTop: '1px solid rgba(255, 255, 255, 0.1)',
            paddingTop: '30px',
            textAlign: 'center',
            color: '#94a3b8',
            fontSize: '14px'
          }}>
            © 2024 EduManage. All rights reserved.
          </div>
        </div>
      </footer>
   
   </>
  )
}
