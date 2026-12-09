import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router';

const BREAKPOINT = 1024; // is se kam width par mobile menu dikhega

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

const navLinks = [
  { name: 'Dashboard', path: '/Admin-Dashboard' },
  {
    name: 'Teachers',
    dropdown: [
      { name: 'All Teachers', path: '/Teachers' },
      { name: 'Add Teacher', path: '/Add-Teachers' },
      { name: 'Lectures', path: '/Admin-All-Leactures' },
    ],
  },
  { name: 'All-Users', path: '/All-Users' },
  { name: 'Feedbacks', path: '/Admin-Feedbacks' },
  {
    name: 'Prediction',
    dropdown: [
      { name: 'Prediction', path: '/Admin-Prediction' },
      { name: 'Prediction-History', path: '/Admin-Prediction-History' },
    ],
  },
];

export const Navbar = () => {
  const navigate = useNavigate();
  const width = useWindowWidth();
  const isMobile = width < BREAKPOINT;
  const isSmall = width < 480;

  const [openDropdown, setOpenDropdown] = useState(null); // dropdown ka name
  const [menuOpen, setMenuOpen] = useState(false);
  const [admin, setAdmin] = useState({
    name: '',
    email: '',
    role: '',
    category: '',
    age: '',
    status: '',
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

  // Desktop par aate hi mobile menu band kar do
  useEffect(() => {
    if (!isMobile) {
      setMenuOpen(false);
      setOpenDropdown(null);
    }
  }, [isMobile]);

  const hoverOn = (e) => {
    e.currentTarget.style.color = '#667eea';
    e.currentTarget.style.background = 'rgba(102, 126, 234, 0.06)';
  };
  const hoverOff = (e) => {
    e.currentTarget.style.color = '#64748b';
    e.currentTarget.style.background = 'transparent';
  };

  const linkStyle = {
    display: 'block',
    textDecoration: 'none',
    color: '#64748b',
    fontWeight: '500',
    padding: isMobile ? '14px 16px' : '10px 24px',
    borderRadius: '8px',
    transition: 'all 0.2s ease',
    fontSize: '15px',
  };

  const dropdownButtonStyle = (open) => ({
    textDecoration: 'none',
    color: '#64748b',
    fontWeight: '500',
    padding: isMobile ? '14px 16px' : '10px 24px',
    borderRadius: '8px',
    transition: 'all 0.2s ease',
    fontSize: '15px',
    background: open ? 'rgba(102, 126, 234, 0.06)' : 'transparent',
    border: 'none',
    cursor: 'pointer',
    display: 'flex',
    alignItems: 'center',
    justifyContent: isMobile ? 'space-between' : 'flex-start',
    width: isMobile ? '100%' : 'auto',
    gap: '6px',
  });

  const arrow = (open) => (
    <span
      style={{
        fontSize: '12px',
        transition: 'transform 0.2s ease',
        transform: open ? 'rotate(180deg)' : 'rotate(0deg)',
      }}
    >
      ▼
    </span>
  );

  const profileStyle = {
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
    transition: 'all 0.2s ease',
    display: 'block',
    textAlign: 'center',
  };

  const profileLink = (
    <a
      href="/Admin-Profile"
      style={profileStyle}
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
  );

  const renderLink = (link) => {
    if (link.dropdown) {
      const open = openDropdown === link.name;

      const submenu = open && (
        <div
          style={
            isMobile
              ? {
                  padding: '4px 0 4px 12px',
                  borderLeft: '2px solid rgba(102, 126, 234, 0.2)',
                  marginLeft: '16px',
                }
              : {
                  position: 'absolute',
                  top: '100%',
                  left: 0,
                  marginTop: '8px',
                  background: 'white',
                  borderRadius: '12px',
                  boxShadow: '0 10px 40px rgba(0, 0, 0, 0.15)',
                  padding: '8px',
                  minWidth: '200px',
                  border: '1px solid rgba(102, 126, 234, 0.1)',
                }
          }
        >
          {link.dropdown.map((subLink) => (
            <a
              key={subLink.name}
              href={subLink.path}
              style={{ ...linkStyle, padding: '12px 16px' }}
              onMouseOver={hoverOn}
              onMouseOut={hoverOff}
            >
              {subLink.name}
            </a>
          ))}
        </div>
      );

      return (
        <div
          key={link.name}
          style={{ position: 'relative', width: isMobile ? '100%' : 'auto' }}
          // Desktop: hover se khulta hai
          onMouseEnter={!isMobile ? () => setOpenDropdown(link.name) : undefined}
          onMouseLeave={!isMobile ? () => setOpenDropdown(null) : undefined}
        >
          <button
            style={dropdownButtonStyle(open)}
            // Mobile: tap se khulta/band hota hai
            onClick={isMobile ? () => setOpenDropdown(open ? null : link.name) : undefined}
            onMouseOver={(e) => (e.currentTarget.style.color = '#667eea')}
            onMouseOut={(e) => (e.currentTarget.style.color = '#64748b')}
            aria-expanded={open}
          >
            {link.name}
            {arrow(open)}
          </button>
          {submenu}
        </div>
      );
    }

    return (
      <a
        key={link.name}
        href={link.path}
        style={linkStyle}
        onMouseOver={hoverOn}
        onMouseOut={hoverOff}
      >
        {link.name}
      </a>
    );
  };

  return (
    <nav
      style={{
        background:
          'linear-gradient(to right, rgba(255, 255, 255, 0.98), rgba(255, 255, 255, 0.95))',
        backdropFilter: 'blur(10px)',
        borderBottom: '1px solid rgba(102, 126, 234, 0.1)',
        position: 'sticky',
        top: 0,
        zIndex: 1000,
        boxShadow: '0 2px 30px rgba(102, 126, 234, 0.08)',
      }}
    >
      <div
        style={{
          maxWidth: '1600px',
          margin: '0 auto',
          padding: isSmall ? '0 16px' : isMobile ? '0 24px' : '0 50px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          height: isMobile ? '64px' : '80px',
        }}
      >
        {/* Logo */}
        <a
          href="/Home"
          style={{
            textDecoration: 'none',
            display: 'flex',
            alignItems: 'baseline',
            gap: '4px',
          }}
        >
          <h1
            style={{
              margin: 0,
              fontSize: isSmall ? '22px' : '28px',
              fontWeight: '700',
              background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              letterSpacing: '-0.5px',
            }}
          >
            EduManage
          </h1>
          <span
            style={{
              fontSize: '11px',
              color: '#9ca3af',
              fontWeight: '600',
              letterSpacing: '1px',
              textTransform: 'uppercase',
              marginLeft: '8px',
            }}
          >
            Admin
          </span>
        </a>

        {/* Desktop links */}
        {!isMobile && (
          <div style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
            {navLinks.map(renderLink)}
          </div>
        )}

        {/* Desktop profile button */}
        {!isMobile && (
          <div style={{ display: 'flex', gap: '16px', alignItems: 'center' }}>
            {profileLink}
          </div>
        )}

        {/* Mobile hamburger button */}
        {isMobile && (
          <button
            onClick={() => setMenuOpen((o) => !o)}
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={menuOpen}
            style={{
              background: 'rgba(102, 126, 234, 0.08)',
              border: 'none',
              borderRadius: '8px',
              width: '44px',
              height: '44px',
              cursor: 'pointer',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '5px',
            }}
          >
            {[0, 1, 2].map((i) => (
              <span
                key={i}
                style={{
                  display: 'block',
                  width: '20px',
                  height: '2px',
                  background: '#667eea',
                  borderRadius: '2px',
                  transition: 'all 0.2s ease',
                  transform: menuOpen
                    ? i === 0
                      ? 'translateY(7px) rotate(45deg)'
                      : i === 2
                      ? 'translateY(-7px) rotate(-45deg)'
                      : 'scaleX(0)'
                    : 'none',
                }}
              />
            ))}
          </button>
        )}
      </div>

      {/* Mobile menu panel */}
      {isMobile && menuOpen && (
        <div
          style={{
            borderTop: '1px solid rgba(102, 126, 234, 0.1)',
            background: 'white',
            padding: isSmall ? '12px 16px 20px' : '12px 24px 20px',
            maxHeight: 'calc(100vh - 64px)',
            overflowY: 'auto',
            display: 'flex',
            flexDirection: 'column',
            gap: '2px',
          }}
        >
          {navLinks.map(renderLink)}
          <div style={{ marginTop: '12px' }}>{profileLink}</div>
        </div>
      )}
    </nav>
  );
};