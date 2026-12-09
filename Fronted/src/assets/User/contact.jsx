import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router';

export const ContactUs = () => {
  const [loading, setLoading] = useState(false);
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

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1500));
      
      // Here you would make your actual API call
      // const res = await fetch("https://edu-predict-backend.vercel.app/api/contact/", {
      //   method: "POST",
      //   headers: { "Content-Type": "application/json" },
      //   body: JSON.stringify(formData)
      // });

      setSubmitted(true);
      setFormData({ name: '', email: '', subject: '', message: '' });
      
      setTimeout(() => {
        setSubmitted(false);
      }, 5000);
    } catch (error) {
      console.error("Error submitting form:", error);
      alert("Failed to send message. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{
      minHeight: '100vh',
      background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
      fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif',
      paddingBottom: '80px'
    }}>
      {/* Hero Section */}
      <div style={{
        padding: '60px 0 40px 0',
        textAlign: 'center'
      }}>
        <div style={{ maxWidth: '800px', margin: '0 auto', padding: '0 30px' }}>
          <div style={{
            width: '100px',
            height: '100px',
            background: 'rgba(255, 255, 255, 0.2)',
            backdropFilter: 'blur(10px)',
            borderRadius: '24px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontSize: '48px',
            margin: '0 auto 24px',
            boxShadow: '0 10px 30px rgba(0, 0, 0, 0.1)'
          }}>
          </div>
          <h1 style={{
            fontSize: '48px',
            fontWeight: '800',
            color: '#fff',
            margin: '0 0 16px 0',
            letterSpacing: '-1px',
            textShadow: '0 2px 10px rgba(0, 0, 0, 0.1)'
          }}>
            Contact Us
          </h1>
          <p style={{
            fontSize: '18px',
            color: 'rgba(255, 255, 255, 0.9)',
            margin: 0,
            lineHeight: '1.6'
          }}>
            Have questions or feedback? We'd love to hear from you
          </p>
        </div>
      </div>

      {/* Content */}
      <div style={{ padding: '0 0 50px 0' }}>
        <div style={{ maxWidth: '1400px', margin: '0 auto', padding: '0 30px' }}>
          <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '30px' }}>
            {/* Contact Form - Takes 2/3 width */}
            <div style={{
              background: 'rgba(255, 255, 255, 0.95)',
              borderRadius: '24px',
              padding: '50px',
              boxShadow: '0 20px 60px rgba(0, 0, 0, 0.15)',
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

              <h2 style={{
                fontSize: '32px',
                fontWeight: '700',
                color: '#1a2332',
                margin: '0 0 12px 0'
              }}>
                Send us a Message
              </h2>
              <p style={{
                fontSize: '16px',
                color: '#6b7280',
                margin: '0 0 32px 0',
                lineHeight: '1.6'
              }}>
                Fill out the form below and we'll get back to you as soon as possible
              </p>

              {submitted && (
                <div style={{
                  padding: '20px',
                  background: 'linear-gradient(135deg, #10b981 0%, #059669 100%)',
                  color: '#fff',
                  borderRadius: '16px',
                  marginBottom: '24px',
                  fontSize: '16px',
                  fontWeight: '600',
                  textAlign: 'center'
                }}>
                  Message sent successfully! We'll respond soon.
                </div>
              )}

              <div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
                  {/* Name */}
                  <div>
                    <label style={{
                      display: 'block',
                      fontSize: '14px',
                      fontWeight: '700',
                      color: '#1a2332',
                      marginBottom: '8px',
                      textTransform: 'uppercase',
                      letterSpacing: '0.5px'
                    }}>
                      Full Name *
                    </label>
                    <input
                      type="text"
                      name="name"
                      value={user.name}
                      onChange={handleChange}
                      required
                      placeholder="Enter your full name"
                      style={{
                        width: '100%',
                        padding: '16px',
                        fontSize: '16px',
                        border: '2px solid #e5e7eb',
                        borderRadius: '12px',
                        outline: 'none',
                        transition: 'all 0.3s',
                        fontFamily: 'inherit',
                        boxSizing: 'border-box'
                      }}
                      onFocus={(e) => e.target.style.borderColor = '#667eea'}
                      onBlur={(e) => e.target.style.borderColor = '#e5e7eb'}
                    />
                  </div>

                  {/* Email */}
                  <div>
                    <label style={{
                      display: 'block',
                      fontSize: '14px',
                      fontWeight: '700',
                      color: '#1a2332',
                      marginBottom: '8px',
                      textTransform: 'uppercase',
                      letterSpacing: '0.5px'
                    }}>
                      Email Address *
                    </label>
                    <input
                      type="email"
                      name="email"
                      value={user.email}
                      onChange={handleChange}
                      required
                      placeholder="Enter your email address"
                      style={{
                        width: '100%',
                        padding: '16px',
                        fontSize: '16px',
                        border: '2px solid #e5e7eb',
                        borderRadius: '12px',
                        outline: 'none',
                        transition: 'all 0.3s',
                        fontFamily: 'inherit',
                        boxSizing: 'border-box'
                      }}
                      onFocus={(e) => e.target.style.borderColor = '#667eea'}
                      onBlur={(e) => e.target.style.borderColor = '#e5e7eb'}
                    />
                  </div>

                  {/* Subject */}
                  <div>
                    <label style={{
                      display: 'block',
                      fontSize: '14px',
                      fontWeight: '700',
                      color: '#1a2332',
                      marginBottom: '8px',
                      textTransform: 'uppercase',
                      letterSpacing: '0.5px'
                    }}>
                      Subject *
                    </label>
                    <input
                      type="text"
                      name="subject"
                      value={formData.subject}
                      onChange={handleChange}
                      required
                      placeholder="What is this regarding?"
                      style={{
                        width: '100%',
                        padding: '16px',
                        fontSize: '16px',
                        border: '2px solid #e5e7eb',
                        borderRadius: '12px',
                        outline: 'none',
                        transition: 'all 0.3s',
                        fontFamily: 'inherit',
                        boxSizing: 'border-box'
                      }}
                      onFocus={(e) => e.target.style.borderColor = '#667eea'}
                      onBlur={(e) => e.target.style.borderColor = '#e5e7eb'}
                    />
                  </div>

                  {/* Message */}
                  <div>
                    <label style={{
                      display: 'block',
                      fontSize: '14px',
                      fontWeight: '700',
                      color: '#1a2332',
                      marginBottom: '8px',
                      textTransform: 'uppercase',
                      letterSpacing: '0.5px'
                    }}>
                      Message *
                    </label>
                    <textarea
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      required
                      placeholder="Tell us more about your inquiry..."
                      rows="6"
                      style={{
                        width: '100%',
                        padding: '16px',
                        fontSize: '16px',
                        border: '2px solid #e5e7eb',
                        borderRadius: '12px',
                        outline: 'none',
                        transition: 'all 0.3s',
                        fontFamily: 'inherit',
                        resize: 'vertical',
                        boxSizing: 'border-box'
                      }}
                      onFocus={(e) => e.target.style.borderColor = '#667eea'}
                      onBlur={(e) => e.target.style.borderColor = '#e5e7eb'}
                    />
                  </div>

                  {/* Submit Button */}
                  <button
                    onClick={handleSubmit}
                    disabled={loading}
                    style={{
                      padding: '18px 48px',
                      background: loading 
                        ? '#9ca3af' 
                        : 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                      color: '#fff',
                      border: 'none',
                      borderRadius: '12px',
                      fontSize: '16px',
                      fontWeight: '700',
                      cursor: loading ? 'not-allowed' : 'pointer',
                      boxShadow: '0 6px 20px rgba(102, 126, 234, 0.4)',
                      transition: 'all 0.3s',
                      textTransform: 'uppercase',
                      letterSpacing: '1px'
                    }}
                    onMouseOver={(e) => {
                      if (!loading) {
                        e.currentTarget.style.transform = 'translateY(-2px)';
                        e.currentTarget.style.boxShadow = '0 8px 28px rgba(102, 126, 234, 0.5)';
                      }
                    }}
                    onMouseOut={(e) => {
                      if (!loading) {
                        e.currentTarget.style.transform = 'translateY(0)';
                        e.currentTarget.style.boxShadow = '0 6px 20px rgba(102, 126, 234, 0.4)';
                      }
                    }}
                  >
                    {loading ? 'Sending...' : 'Send Message'}
                  </button>
                </div>
              </div>
            </div>

            {/* Contact Information Sidebar - Takes 1/3 width */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '30px' }}>
              {/* Contact Info Card */}
              <div style={{
                background: 'rgba(255, 255, 255, 0.95)',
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
                  Contact Information
                </h3>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
                  <div style={{
                    padding: '18px',
                    background: 'linear-gradient(135deg, #f9fafb 0%, #f3f4f6 100%)',
                    borderRadius: '14px',
                    border: '1px solid #e5e7eb'
                  }}>
                    <p style={{
                      fontSize: '12px',
                      color: '#9ca3af',
                      margin: '0 0 6px 0',
                      textTransform: 'uppercase',
                      fontWeight: '700',
                      letterSpacing: '1px'
                    }}>
                      Email
                    </p>
                    <p style={{
                      fontSize: '16px',
                      color: '#1a2332',
                      margin: 0,
                      fontWeight: '600',
                      wordBreak: 'break-word'
                    }}>
                      support@example.com
                    </p>
                  </div>

                  <div style={{
                    padding: '18px',
                    background: 'linear-gradient(135deg, #f9fafb 0%, #f3f4f6 100%)',
                    borderRadius: '14px',
                    border: '1px solid #e5e7eb'
                  }}>
                    <p style={{
                      fontSize: '12px',
                      color: '#9ca3af',
                      margin: '0 0 6px 0',
                      textTransform: 'uppercase',
                      fontWeight: '700',
                      letterSpacing: '1px'
                    }}>
                      Phone
                    </p>
                    <p style={{
                      fontSize: '16px',
                      color: '#1a2332',
                      margin: 0,
                      fontWeight: '600'
                    }}>
                      +1 (555) 123-4567
                    </p>
                  </div>

                  <div style={{
                    padding: '18px',
                    background: 'linear-gradient(135deg, #f9fafb 0%, #f3f4f6 100%)',
                    borderRadius: '14px',
                    border: '1px solid #e5e7eb'
                  }}>
                    <p style={{
                      fontSize: '12px',
                      color: '#9ca3af',
                      margin: '0 0 6px 0',
                      textTransform: 'uppercase',
                      fontWeight: '700',
                      letterSpacing: '1px'
                    }}>
                      Address
                    </p>
                    <p style={{
                      fontSize: '16px',
                      color: '#1a2332',
                      margin: 0,
                      fontWeight: '600',
                      lineHeight: '1.6'
                    }}>
                      123 Education Street<br />
                      Learning City, LC 12345
                    </p>
                  </div>
                </div>
              </div>

              {/* Office Hours Card */}
              <div style={{
                background: 'rgba(255, 255, 255, 0.95)',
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
                  Office Hours
                </h3>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                  <div style={{
                    padding: '18px',
                    background: 'linear-gradient(135deg, #f9fafb 0%, #f3f4f6 100%)',
                    borderRadius: '14px',
                    border: '1px solid #e5e7eb'
                  }}>
                    <p style={{
                      fontSize: '14px',
                      color: '#1a2332',
                      margin: '0 0 8px 0',
                      fontWeight: '600'
                    }}>
                      Monday - Friday
                    </p>
                    <p style={{
                      fontSize: '16px',
                      color: '#667eea',
                      margin: 0,
                      fontWeight: '700'
                    }}>
                      9:00 AM - 6:00 PM
                    </p>
                  </div>

                  <div style={{
                    padding: '18px',
                    background: 'linear-gradient(135deg, #f9fafb 0%, #f3f4f6 100%)',
                    borderRadius: '14px',
                    border: '1px solid #e5e7eb'
                  }}>
                    <p style={{
                      fontSize: '14px',
                      color: '#1a2332',
                      margin: '0 0 8px 0',
                      fontWeight: '600'
                    }}>
                      Saturday - Sunday
                    </p>
                    <p style={{
                      fontSize: '16px',
                      color: '#9ca3af',
                      margin: 0,
                      fontWeight: '700'
                    }}>
                      Closed
                    </p>
                  </div>
                </div>
              </div>

              {/* Quick Response Card */}
              <div style={{
                background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                borderRadius: '24px',
                padding: '30px',
                boxShadow: '0 20px 60px rgba(0, 0, 0, 0.15)',
                color: '#fff'
              }}>
                <h3 style={{
                  fontSize: '20px',
                  fontWeight: '700',
                  margin: '0 0 16px 0'
                }}>
                  Quick Response Time
                </h3>
                <p style={{
                  fontSize: '15px',
                  margin: 0,
                  lineHeight: '1.7',
                  opacity: 0.95
                }}>
                  We typically respond to all inquiries within 24 hours during business days.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};