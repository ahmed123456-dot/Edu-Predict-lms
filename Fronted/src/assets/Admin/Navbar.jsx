import React, { useEffect, useState } from 'react'
import { useNavigate } from 'react-router';

export const Navbar = () => {
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [dropdownOpen1, setDropdownOpen1] = useState(false);
  const navigate = useNavigate();
  const [admin, setAdmin] = useState({
    name: '',
    email: '',
    role: '',
    category: '',
    age: '',
    status: ''
  });

  useEffect(() => {
    const name = sessionStorage.getItem('name');
    const email = sessionStorage.getItem('email');
    const role = sessionStorage.getItem('role');
    const category = sessionStorage.getItem('category');
    const age = sessionStorage.getItem('age');
    const status = sessionStorage.getItem('status');

    if (!email) {
      navigate('/login');
    } else {
      setAdmin({ name, email, role, category, age, status });
    }
  }, [navigate]);

  const navLinks = [
    { name: 'Dashboard', path: '/Admin-Dashboard' },
    { 
      name: 'Teachers', 
      dropdown: [
        { name: 'All Teachers', path: '/Teachers' },
        { name: 'Add Teacher', path: '/Add-Teachers' },
        { name: 'Lectures', path: '/Admin-All-Leactures' }
      ]
    },
    { name: 'All-Users', path: '/All-Users' },
    { name: 'Feedbacks', path: '/Admin-Feedbacks' },
    { 
      name: 'Prediction', 
      dropdown1: [
        { name: 'Prediction', path: '/Admin-Prediction' },
        { name: 'Prediction-History', path: '/Admin-Prediction-History' }
      ]
    },
  ];

  return (
    <>
      <nav style={{
        background: 'linear-gradient(to right, rgba(255, 255, 255, 0.98), rgba(255, 255, 255, 0.95))',
        backdropFilter: 'blur(10px)',
        borderBottom: '1px solid rgba(102, 126, 234, 0.1)',
        position: 'sticky',
        top: 0,
        zIndex: 1000,
        boxShadow: '0 2px 30px rgba(102, 126, 234, 0.08)'
      }}>
        <div style={{
          maxWidth: '1600px',
          margin: '0 auto',
          padding: '0 50px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          height: '80px'
        }}>
          <a href="/Home" style={{ textDecoration: 'none', display: 'flex', alignItems: 'baseline', gap: '4px' }}>
            <h1 style={{
              margin: 0,
              fontSize: '28px',
              fontWeight: '700',
              background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              letterSpacing: '-0.5px'
            }}>
              EduManage
            </h1>
            <span style={{
              fontSize: '11px',
              color: '#9ca3af',
              fontWeight: '600',
              letterSpacing: '1px',
              textTransform: 'uppercase',
              marginLeft: '8px'
            }}>
              Admin
            </span>
          </a>

          <div style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
            {navLinks.map((link, index) => {
              // Check if this link has the first dropdown
              if (link.dropdown) {
                return (
                  <div 
                    key={link.name}
                    style={{ position: 'relative' }}
                    onMouseEnter={() => setDropdownOpen(true)}
                    onMouseLeave={() => setDropdownOpen(false)}
                  >
                    <button
                      style={{
                        textDecoration: 'none',
                        color: '#64748b',
                        fontWeight: '500',
                        padding: '10px 24px',
                        borderRadius: '8px',
                        transition: 'all 0.2s ease',
                        fontSize: '15px',
                        background: dropdownOpen ? 'rgba(102, 126, 234, 0.06)' : 'transparent',
                        border: 'none',
                        cursor: 'pointer',
                        display: 'flex',
                        alignItems: 'center',
                        gap: '6px'
                      }}
                      onMouseOver={(e) => {
                        e.currentTarget.style.color = '#667eea';
                      }}
                      onMouseOut={(e) => {
                        e.currentTarget.style.color = '#64748b';
                      }}
                    >
                      {link.name}
                      <span style={{
                        fontSize: '12px',
                        transition: 'transform 0.2s ease',
                        transform: dropdownOpen ? 'rotate(180deg)' : 'rotate(0deg)'
                      }}>▼</span>
                    </button>
                    
                    {dropdownOpen && (
                      <div style={{
                        position: 'absolute',
                        top: '100%',
                        left: '0',
                        marginTop: '8px',
                        background: 'white',
                        borderRadius: '12px',
                        boxShadow: '0 10px 40px rgba(0, 0, 0, 0.15)',
                        padding: '8px',
                        minWidth: '200px',
                        border: '1px solid rgba(102, 126, 234, 0.1)'
                      }}>
                        {link.dropdown.map((subLink) => (
                          <a
                            key={subLink.name}
                            href={subLink.path}
                            style={{
                              display: 'block',
                              textDecoration: 'none',
                              color: '#64748b',
                              fontWeight: '500',
                              padding: '12px 16px',
                              borderRadius: '8px',
                              transition: 'all 0.2s ease',
                              fontSize: '15px'
                            }}
                            onMouseOver={(e) => {
                              e.currentTarget.style.color = '#667eea';
                              e.currentTarget.style.background = 'rgba(102, 126, 234, 0.06)';
                            }}
                            onMouseOut={(e) => {
                              e.currentTarget.style.color = '#64748b';
                              e.currentTarget.style.background = 'transparent';
                            }}
                          >
                            {subLink.name}
                          </a>
                        ))}
                      </div>
                    )}
                  </div>
                );
              }
              
              // Check if this link has the second dropdown
              if (link.dropdown1) {
                return (
                  <div 
                    key={link.name}
                    style={{ position: 'relative' }}
                    onMouseEnter={() => setDropdownOpen1(true)}
                    onMouseLeave={() => setDropdownOpen1(false)}
                  >
                    <button
                      style={{
                        textDecoration: 'none',
                        color: '#64748b',
                        fontWeight: '500',
                        padding: '10px 24px',
                        borderRadius: '8px',
                        transition: 'all 0.2s ease',
                        fontSize: '15px',
                        background: dropdownOpen1 ? 'rgba(102, 126, 234, 0.06)' : 'transparent',
                        border: 'none',
                        cursor: 'pointer',
                        display: 'flex',
                        alignItems: 'center',
                        gap: '6px'
                      }}
                      onMouseOver={(e) => {
                        e.currentTarget.style.color = '#667eea';
                      }}
                      onMouseOut={(e) => {
                        e.currentTarget.style.color = '#64748b';
                      }}
                    >
                      {link.name}
                      <span style={{
                        fontSize: '12px',
                        transition: 'transform 0.2s ease',
                        transform: dropdownOpen1 ? 'rotate(180deg)' : 'rotate(0deg)'
                      }}>▼</span>
                    </button>
                    
                    {dropdownOpen1 && (
                      <div style={{
                        position: 'absolute',
                        top: '100%',
                        left: '0',
                        marginTop: '8px',
                        background: 'white',
                        borderRadius: '12px',
                        boxShadow: '0 10px 40px rgba(0, 0, 0, 0.15)',
                        padding: '8px',
                        minWidth: '200px',
                        border: '1px solid rgba(102, 126, 234, 0.1)'
                      }}>
                        {link.dropdown1.map((subLink) => (
                          <a
                            key={subLink.name}
                            href={subLink.path}
                            style={{
                              display: 'block',
                              textDecoration: 'none',
                              color: '#64748b',
                              fontWeight: '500',
                              padding: '12px 16px',
                              borderRadius: '8px',
                              transition: 'all 0.2s ease',
                              fontSize: '15px'
                            }}
                            onMouseOver={(e) => {
                              e.currentTarget.style.color = '#667eea';
                              e.currentTarget.style.background = 'rgba(102, 126, 234, 0.06)';
                            }}
                            onMouseOut={(e) => {
                              e.currentTarget.style.color = '#64748b';
                              e.currentTarget.style.background = 'transparent';
                            }}
                          >
                            {subLink.name}
                          </a>
                        ))}
                      </div>
                    )}
                  </div>
                );
              }
              
              // Regular link without dropdown
              return (
                <a
                  key={link.name}
                  href={link.path}
                  style={{
                    textDecoration: 'none',
                    color: '#64748b',
                    fontWeight: '500',
                    padding: '10px 24px',
                    borderRadius: '8px',
                    transition: 'all 0.2s ease',
                    fontSize: '15px'
                  }}
                  onMouseOver={(e) => {
                    e.currentTarget.style.color = '#667eea';
                    e.currentTarget.style.background = 'rgba(102, 126, 234, 0.06)';
                  }}
                  onMouseOut={(e) => {
                    e.currentTarget.style.color = '#64748b';
                    e.currentTarget.style.background = 'transparent';
                  }}
                >
                  {link.name}
                </a>
              );
            })}
          </div>

          <div style={{ display: 'flex', gap: '16px', alignItems: 'center' }}>
            <a href='/Admin-Profile' style={{
              background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
              border: 'none',
              borderRadius: '8px',
              padding: '10px 24px',
              cursor: 'pointer',
              color: 'white',
              fontSize: '15px',
              fontWeight: '500',
              boxShadow: '0 2px 8px rgba(102, 126, 234, 0.25)',
              textDecoration: 'none',
              transition: 'all 0.2s ease'
            }}
              onMouseOver={(e) => {
                e.currentTarget.style.transform = 'translateY(-1px)';
                e.currentTarget.style.boxShadow = '0 4px 12px rgba(102, 126, 234, 0.35)';
              }}
              onMouseOut={(e) => {
                e.currentTarget.style.transform = 'translateY(0)';
                e.currentTarget.style.boxShadow = '0 2px 8px rgba(102, 126, 234, 0.25)';
              }}
            >
              {admin.name || 'Admin'} Profile
            </a>
          </div>
        </div>
      </nav>
    </>
  );
}