import axios from 'axios';
import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';

export const User_Profile = () => {
  const navigate = useNavigate();
  const [user, setUser] = useState({
    id:'',
    name: '',
    email: '',
    role: '',
    category: '',
    age: '',
    status: ''
  });

  useEffect(() => {
    const id = sessionStorage.getItem('_id');
    const name = sessionStorage.getItem('name');
    const email = sessionStorage.getItem('email');
    const role = sessionStorage.getItem('role');
    const category = sessionStorage.getItem('category');
    const age = sessionStorage.getItem('age');
    const status = sessionStorage.getItem('status');

    if (!email) {
      navigate('/login');
    } else {
      setUser({ id, name, email, role, category, age, status });
    }
  }, [navigate]);

  const handleLogout = async () => {
    try {
      await axios.post("https://edu-predict-backend.vercel.app
/api/Notification/", {
        user_id: user.id,
        category: user.category,
        message: `${user.name} logged out successfully`
      });

      sessionStorage.clear();
      navigate('/login');
    } catch (error) {
      console.log("Error sending notification:", error);
    }
  };

  return (
    <div style={{
      minHeight: '100vh',
      background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
      fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif',
      paddingBottom: '80px'
    }}>
      <div style={{ padding: '50px 0' }}>
        <div style={{ maxWidth: '1400px', margin: '0 auto', padding: '0 30px' }}>
          {/* Breadcrumb */}
          <div style={{
            display: 'flex',
            alignItems: 'center',
            gap: '8px',
            marginBottom: '24px',
            fontSize: '14px',
            color: '#fff',
            fontWeight: '500'
          }}>
            <span 
              style={{ cursor: 'pointer', opacity: 0.8 }}
              onClick={() => navigate('/')}
            >
              Home
            </span>
            <span style={{ opacity: 0.6 }}>›</span>
            <span style={{ opacity: 1 }}>User Profile</span>
          </div>

          {/* Profile Header Card */}
          <div style={{
            background: 'rgba(255, 255, 255, 0.98)',
            borderRadius: '24px',
            padding: '50px',
            boxShadow: '0 20px 60px rgba(0, 0, 0, 0.15)',
            marginBottom: '30px',
            position: 'relative',
            overflow: 'hidden'
          }}>
            <div style={{
              position: 'absolute',
              top: 0,
              left: 0,
              right: 0,
              height: '6px',
              background: 'linear-gradient(90deg, #667eea 0%, #764ba2 100%)'
            }}></div>

            <div style={{ display: 'flex', alignItems: 'center', gap: '16px', marginBottom: '16px', flexWrap: 'wrap' }}>
              <h1 style={{
                fontSize: '42px',
                fontWeight: '800',
                margin: 0,
                color: '#1a2332',
                lineHeight: '1.2',
                letterSpacing: '-1px'
              }}>
                {user.name || 'User Profile'}
              </h1>
              <span style={{
                padding: '10px 20px',
                background: user.status === 'active' 
                  ? 'linear-gradient(135deg, #10b981 0%, #059669 100%)'
                  : 'linear-gradient(135deg, #f59e0b 0%, #d97706 100%)',
                color: '#fff',
                borderRadius: '12px',
                fontSize: '14px',
                fontWeight: '700',
                textTransform: 'uppercase',
                letterSpacing: '1px',
                boxShadow: user.status === 'active'
                  ? '0 4px 12px rgba(16, 185, 129, 0.3)'
                  : '0 4px 12px rgba(245, 158, 11, 0.3)'
              }}>
                {user.status === 'active' ? 'Active Account' : 'Inactive Account'}
              </span>
            </div>

            <p style={{
              fontSize: '18px',
              color: '#6b7280',
              margin: 0,
              lineHeight: '1.7'
            }}>
              View and manage your account information
            </p>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '30px' }}>
            {/* Main Information Section */}
            <div style={{
              background: 'rgba(255, 255, 255, 0.98)',
              borderRadius: '24px',
              padding: '40px',
              boxShadow: '0 20px 60px rgba(0, 0, 0, 0.15)'
            }}>
              <h2 style={{
                fontSize: '28px',
                fontWeight: '700',
                color: '#1a2332',
                margin: '0 0 32px 0'
              }}>
                Personal Information
              </h2>

              <div style={{ 
                display: 'grid', 
                gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', 
                gap: '24px'
              }}>
                {/* Full Name */}
                <div style={{
                  padding: '24px',
                  background: 'linear-gradient(135deg, #f9fafb 0%, #f3f4f6 100%)',
                  borderRadius: '16px',
                  border: '1px solid #e5e7eb'
                }}>
                  <p style={{
                    fontSize: '12px',
                    color: '#9ca3af',
                    margin: '0 0 8px 0',
                    textTransform: 'uppercase',
                    fontWeight: '700',
                    letterSpacing: '1px'
                  }}>
                    Full Name
                  </p>
                  <p style={{
                    fontSize: '18px',
                    color: '#1a2332',
                    margin: 0,
                    fontWeight: '600'
                  }}>
                    {user.name || 'Not provided'}
                  </p>
                </div>

                {/* Email */}
                <div style={{
                  padding: '24px',
                  background: 'linear-gradient(135deg, #f9fafb 0%, #f3f4f6 100%)',
                  borderRadius: '16px',
                  border: '1px solid #e5e7eb'
                }}>
                  <p style={{
                    fontSize: '12px',
                    color: '#9ca3af',
                    margin: '0 0 8px 0',
                    textTransform: 'uppercase',
                    fontWeight: '700',
                    letterSpacing: '1px'
                  }}>
                    Email Address
                  </p>
                  <p style={{
                    fontSize: '18px',
                    color: '#1a2332',
                    margin: 0,
                    fontWeight: '600',
                    wordBreak: 'break-word'
                  }}>
                    {user.email || 'Not provided'}
                  </p>
                </div>

                {/* Age */}
                <div style={{
                  padding: '24px',
                  background: 'linear-gradient(135deg, #f9fafb 0%, #f3f4f6 100%)',
                  borderRadius: '16px',
                  border: '1px solid #e5e7eb'
                }}>
                  <p style={{
                    fontSize: '12px',
                    color: '#9ca3af',
                    margin: '0 0 8px 0',
                    textTransform: 'uppercase',
                    fontWeight: '700',
                    letterSpacing: '1px'
                  }}>
                    Age
                  </p>
                  <p style={{
                    fontSize: '18px',
                    color: '#1a2332',
                    margin: 0,
                    fontWeight: '600'
                  }}>
                    {user.age || 'Not provided'}
                  </p>
                </div>

                {/* Role */}
                <div style={{
                  padding: '24px',
                  background: 'linear-gradient(135deg, #f9fafb 0%, #f3f4f6 100%)',
                  borderRadius: '16px',
                  border: '1px solid #e5e7eb'
                }}>
                  <p style={{
                    fontSize: '12px',
                    color: '#9ca3af',
                    margin: '0 0 8px 0',
                    textTransform: 'uppercase',
                    fontWeight: '700',
                    letterSpacing: '1px'
                  }}>
                    Role
                  </p>
                  <p style={{
                    fontSize: '18px',
                    color: '#1a2332',
                    margin: 0,
                    fontWeight: '600',
                    textTransform: 'capitalize'
                  }}>
                    User
                  </p>
                </div>

                {/* Course */}
                <div style={{
                  padding: '24px',
                  background: 'linear-gradient(135deg, #f9fafb 0%, #f3f4f6 100%)',
                  borderRadius: '16px',
                  border: '1px solid #e5e7eb'
                }}>
                  <p style={{
                    fontSize: '12px',
                    color: '#9ca3af',
                    margin: '0 0 8px 0',
                    textTransform: 'uppercase',
                    fontWeight: '700',
                    letterSpacing: '1px'
                  }}>
                    Course
                  </p>
                  <p style={{
                    fontSize: '18px',
                    color: '#1a2332',
                    margin: 0,
                    fontWeight: '600',
                    textTransform: 'capitalize'
                  }}>
                    {user.category || 'Not assigned'}
                  </p>
                </div>

                {/* Account Status */}
                <div style={{
                  padding: '24px',
                  background: 'linear-gradient(135deg, #f9fafb 0%, #f3f4f6 100%)',
                  borderRadius: '16px',
                  border: '1px solid #e5e7eb'
                }}>
                  <p style={{
                    fontSize: '12px',
                    color: '#9ca3af',
                    margin: '0 0 8px 0',
                    textTransform: 'uppercase',
                    fontWeight: '700',
                    letterSpacing: '1px'
                  }}>
                    Account Status
                  </p>
                  <p style={{
                    fontSize: '18px',
                    color: '#1a2332',
                    margin: 0,
                    fontWeight: '600',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '8px',
                    textTransform: 'capitalize'
                  }}>
                    {user.status || 'Unknown'}
                    <span style={{
                      width: '10px',
                      height: '10px',
                      borderRadius: '50%',
                      background: user.status === 'active' ? '#10b981' : '#f59e0b',
                      display: 'inline-block',
                      boxShadow: user.status === 'active' 
                        ? '0 0 0 3px rgba(16, 185, 129, 0.2)'
                        : '0 0 0 3px rgba(245, 158, 11, 0.2)'
                    }}></span>
                  </p>
                </div>
              </div>
            </div>

            {/* Sidebar */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '30px' }}>
              {/* Quick Navigation */}
              <div style={{
                background: 'rgba(255, 255, 255, 0.98)',
                borderRadius: '24px',
                padding: '30px',
                boxShadow: '0 20px 60px rgba(0, 0, 0, 0.15)'
              }}>
                <h3 style={{
                  fontSize: '20px',
                  fontWeight: '700',
                  color: '#1a2332',
                  margin: '0 0 24px 0'
                }}>
                  Navigation
                </h3>
                
                <button
                  onClick={() => navigate('/Home')}
                  style={{
                    width: '100%',
                    padding: '16px 24px',
                    background: 'linear-gradient(135deg, #f9fafb 0%, #f3f4f6 100%)',
                    color: '#1a2332',
                    border: '1px solid #e5e7eb',
                    borderRadius: '14px',
                    fontSize: '16px',
                    fontWeight: '600',
                    cursor: 'pointer',
                    transition: 'all 0.3s'
                  }}
                  onMouseOver={(e) => {
                    e.target.style.borderColor = '#667eea';
                    e.target.style.transform = 'translateY(-2px)';
                    e.target.style.boxShadow = '0 8px 24px rgba(102, 126, 234, 0.2)';
                  }}
                  onMouseOut={(e) => {
                    e.target.style.borderColor = '#e5e7eb';
                    e.target.style.transform = 'translateY(0)';
                    e.target.style.boxShadow = 'none';
                  }}
                >
                  Back to Home
                </button>
              </div>

              {/* Account Security */}
              <div style={{
                background: 'rgba(255, 255, 255, 0.98)',
                borderRadius: '24px',
                padding: '30px',
                boxShadow: '0 20px 60px rgba(0, 0, 0, 0.15)'
              }}>
                <h3 style={{
                  fontSize: '20px',
                  fontWeight: '700',
                  color: '#1a2332',
                  margin: '0 0 16px 0'
                }}>
                  Account Security
                </h3>
                
                <p style={{
                  fontSize: '14px',
                  color: '#6b7280',
                  margin: '0 0 20px 0',
                  lineHeight: '1.6'
                }}>
                  Sign out of your account to protect your privacy and data.
                </p>

                <button
                  onClick={handleLogout}
                  style={{
                    width: '100%',
                    padding: '16px 24px',
                    background: 'linear-gradient(135deg, #ef4444 0%, #dc2626 100%)',
                    color: '#fff',
                    border: 'none',
                    borderRadius: '14px',
                    fontSize: '16px',
                    fontWeight: '600',
                    cursor: 'pointer',
                    transition: 'all 0.3s',
                    boxShadow: '0 4px 12px rgba(239, 68, 68, 0.3)'
                  }}
                  onMouseOver={(e) => {
                    e.target.style.transform = 'translateY(-2px)';
                    e.target.style.boxShadow = '0 8px 24px rgba(239, 68, 68, 0.4)';
                  }}
                  onMouseOut={(e) => {
                    e.target.style.transform = 'translateY(0)';
                    e.target.style.boxShadow = '0 4px 12px rgba(239, 68, 68, 0.3)';
                  }}
                >
                  Logout
                </button>
              </div>

              
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};