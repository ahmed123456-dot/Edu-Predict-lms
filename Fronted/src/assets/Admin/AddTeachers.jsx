import React, { useState } from 'react';

export const AddTeachers = () => {
  const [form, setForm] = useState({
    Name: '',
    Email: '',
    Category: '',
    Description: '',
    password: '',
    Status: '',
    Start_Date: '',
    End_Date: '',
  });

  const [msg, setMsg] = useState('');
  const [msgType, setMsgType] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

 const addTeacher = async (e) => {
  e.preventDefault();

  const { Name, Email, Category, Description, password, Status, Start_Date, End_Date } = form;

  // Frontend validation
  if (!Name || !Email || !Category || !Description || !password) {
    setMsg('Please fill in all required fields to continue');
    setMsgType('warning');
    return;
  }

  if (password.length < 6 || password.length > 12) {
    setMsg('Password must be between 6 and 12 characters');
    setMsgType('warning');
    return;
  }

  setIsSubmitting(true);
  setMsg('');

  try {
    const response = await fetch('https://edu-predict-backend.vercel.app/api/teachers/', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        Name,
        Email,
        Category,
        Description,
        password,
        Status: Status || null,
        Start_Date: Start_Date || null,
        End_Date: End_Date || null,
      }),
    });

    const data = await response.json();

    // Backend already returns a message if email/category/status exists
    if (!response.ok || data.msg?.includes("not created")) {
      setMsg(data.msg || 'Failed to add teacher');
      setMsgType('error');
      return;
    }

    // Success
    setMsg(data.msg || 'Teacher added successfully! 🎉');
    setMsgType('success');

    // Reset form
    setForm({
      Name: '',
      Email: '',
      Category: '',
      Description: '',
      password: '',
      Status: '',
      Start_Date: '',
      End_Date: '',
    });

    setTimeout(() => setMsg(''), 3000);

  } catch (error) {
    console.error('Failed to Add Teacher:', error);
    setMsg(error.message || 'Oops! Something went wrong. Please try again.');
    setMsgType('error');
  } finally {
    setIsSubmitting(false);
  }
};

  const inputStyle = {
    width: '100%',
    padding: '14px 18px',
    border: '1px solid #e5e7eb',
    borderRadius: '14px',
    fontSize: '16px',
    transition: 'all 0.3s',
    outline: 'none',
    backgroundColor: '#fff',
    fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif'
  };

  const labelStyle = {
    display: 'block',
    marginBottom: '10px',
    color: '#1a2332',
    fontWeight: '700',
    fontSize: '12px',
    letterSpacing: '1px',
    textTransform: 'uppercase',
    fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif'
  };

  return (
    <div style={{ 
      minHeight: '100vh', 
      background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
      fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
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
            <span style={{ cursor: 'pointer', opacity: 0.8 }}>Home</span>
            <span style={{ opacity: 0.6 }}>›</span>
            <span style={{ opacity: 1 }}>Add New Teacher</span>
          </div>

          {/* Header Card */}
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

            <div style={{ display: 'flex', alignItems: 'center', gap: '16px', marginBottom: '16px' }}>
              <h1 style={{
                fontSize: '42px',
                fontWeight: '800',
                margin: 0,
                color: '#1a2332',
                lineHeight: '1.2',
                letterSpacing: '-1px'
              }}>
                Add New Teacher
              </h1>
            </div>

            <p style={{
              fontSize: '18px',
              color: '#6b7280',
              margin: 0,
              lineHeight: '1.7'
            }}>
              Fill out the form below to register a new teacher to your educational platform
            </p>
          </div>

          {/* Alert Message */}
          {msg && (
            <div style={{
              padding: '20px 24px',
              borderRadius: '16px',
              background: msgType === 'success' ? 'rgba(16, 185, 129, 0.1)' : msgType === 'error' ? 'rgba(239, 68, 68, 0.1)' : 'rgba(245, 158, 11, 0.1)',
              border: `2px solid ${msgType === 'success' ? '#10b981' : msgType === 'error' ? '#ef4444' : '#f59e0b'}`,
              marginBottom: '30px',
              color: msgType === 'success' ? '#065f46' : msgType === 'error' ? '#991b1b' : '#92400e',
              fontWeight: '600',
              fontSize: '15px',
              display: 'flex',
              alignItems: 'center',
              gap: '12px',
              boxShadow: '0 4px 12px rgba(0, 0, 0, 0.1)'
            }}>
              <span style={{ fontSize: '20px' }}>
                {msgType === 'success' ? '✅' : msgType === 'error' ? '❌' : '⚠️'}
              </span>
              {msg}
            </div>
          )}

          {/* Form Card */}
          <div style={{
            background: 'rgba(255, 255, 255, 0.98)',
            borderRadius: '24px',
            padding: '40px',
            boxShadow: '0 20px 60px rgba(0, 0, 0, 0.15)'
          }}>
            {/* Personal Information Section */}
            <div style={{
              marginBottom: '40px',
              paddingBottom: '40px',
              borderBottom: '2px solid #f3f4f6'
            }}>
              <h2 style={{
                fontSize: '28px',
                fontWeight: '700',
                color: '#1a2332',
                marginBottom: '32px'
              }}>
                Personal Information
              </h2>

              <div style={{ 
                display: 'grid', 
                gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', 
                gap: '24px'
              }}>
                <div>
                  <label style={labelStyle}>
                    Full Name <span style={{ color: '#ef4444' }}>*</span>
                  </label>
                  <input
                    type="text"
                    name="Name"
                    value={form.Name}
                    onChange={handleChange}
                    placeholder="Enter teacher's full name"
                    style={inputStyle}
                    onFocus={(e) => {
                      e.target.style.borderColor = '#667eea';
                      e.target.style.boxShadow = '0 4px 12px rgba(102, 126, 234, 0.2)';
                    }}
                    onBlur={(e) => {
                      e.target.style.borderColor = '#e5e7eb';
                      e.target.style.boxShadow = 'none';
                    }}
                  />
                </div>

                <div>
                  <label style={labelStyle}>
                    Email Address <span style={{ color: '#ef4444' }}>*</span>
                  </label>
                  <input
                    type="email"
                    name="Email"
                    value={form.Email}
                    onChange={handleChange}
                    placeholder="teacher@example.com"
                    style={inputStyle}
                    onFocus={(e) => {
                      e.target.style.borderColor = '#667eea';
                      e.target.style.boxShadow = '0 4px 12px rgba(102, 126, 234, 0.2)';
                    }}
                    onBlur={(e) => {
                      e.target.style.borderColor = '#e5e7eb';
                      e.target.style.boxShadow = 'none';
                    }}
                  />
                </div>

                <div style={{ gridColumn: 'span 2' }}>
                  <label style={labelStyle}>
                    Password <span style={{ color: '#ef4444' }}>*</span>
                  </label>
                  <div style={{ position: 'relative' }}>
                    <input
                      type={showPassword ? "text" : "password"}
                      name="password"
                      value={form.password}
                      onChange={handleChange}
                      placeholder="Enter password (6-12 characters)"
                      style={inputStyle}
                      onFocus={(e) => {
                        e.target.style.borderColor = '#667eea';
                        e.target.style.boxShadow = '0 4px 12px rgba(102, 126, 234, 0.2)';
                      }}
                      onBlur={(e) => {
                        e.target.style.borderColor = '#e5e7eb';
                        e.target.style.boxShadow = 'none';
                      }}
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      style={{
                        position: 'absolute',
                        right: '14px',
                        top: '50%',
                        transform: 'translateY(-50%)',
                        background: 'none',
                        border: 'none',
                        cursor: 'pointer',
                        fontSize: '18px',
                        padding: '4px',
                        opacity: 0.6,
                        transition: 'opacity 0.2s'
                      }}
                      onMouseOver={(e) => e.target.style.opacity = '1'}
                      onMouseOut={(e) => e.target.style.opacity = '0.6'}
                    >
                      {showPassword ? '🙈' : '👁️'}
                    </button>
                  </div>
                  <p style={{
                    fontSize: '13px',
                    color: '#6b7280',
                    marginTop: '8px',
                    marginBottom: 0
                  }}>
                    Password must be between 6 and 12 characters
                  </p>
                </div>
              </div>
            </div>

            {/* Professional Details Section */}
            <div style={{
              marginBottom: '40px',
              paddingBottom: '40px',
              borderBottom: '2px solid #f3f4f6'
            }}>
              <h2 style={{
                fontSize: '28px',
                fontWeight: '700',
                color: '#1a2332',
                marginBottom: '32px'
              }}>
                Professional Details
              </h2>

              <div style={{ 
                display: 'grid', 
                gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', 
                gap: '24px'
              }}>
                <div>
                  <label style={labelStyle}>
                    Subject / Category <span style={{ color: '#ef4444' }}>*</span>
                  </label>
                  <input
                    type="text"
                    name="Category"
                    value={form.Category}
                    onChange={handleChange}
                    placeholder="e.g., Mathematics, Physics"
                    style={inputStyle}
                    onFocus={(e) => {
                      e.target.style.borderColor = '#667eea';
                      e.target.style.boxShadow = '0 4px 12px rgba(102, 126, 234, 0.2)';
                    }}
                    onBlur={(e) => {
                      e.target.style.borderColor = '#e5e7eb';
                      e.target.style.boxShadow = 'none';
                    }}
                  />
                </div>

                <div>
                  <label style={labelStyle}>
                    Employment Status
                  </label>
                  <input
                    type="text"
                    name="Status"
                    value={form.Status}
                    onChange={handleChange}
                    placeholder="e.g., Active, Part-time"
                    style={inputStyle}
                    onFocus={(e) => {
                      e.target.style.borderColor = '#667eea';
                      e.target.style.boxShadow = '0 4px 12px rgba(102, 126, 234, 0.2)';
                    }}
                    onBlur={(e) => {
                      e.target.style.borderColor = '#e5e7eb';
                      e.target.style.boxShadow = 'none';
                    }}
                  />
                </div>

                <div style={{ gridColumn: 'span 2' }}>
                  <label style={labelStyle}>
                    Description / Bio <span style={{ color: '#ef4444' }}>*</span>
                  </label>
                  <textarea
                    name="Description"
                    value={form.Description}
                    onChange={handleChange}
                    placeholder="Write a brief description about qualifications, experience, and achievements..."
                    rows="4"
                    style={{
                      ...inputStyle,
                      resize: 'vertical',
                      minHeight: '120px'
                    }}
                    onFocus={(e) => {
                      e.target.style.borderColor = '#667eea';
                      e.target.style.boxShadow = '0 4px 12px rgba(102, 126, 234, 0.2)';
                    }}
                    onBlur={(e) => {
                      e.target.style.borderColor = '#e5e7eb';
                      e.target.style.boxShadow = 'none';
                    }}
                  />
                </div>
              </div>
            </div>

            {/* Employment Period Section */}
            <div style={{ marginBottom: '40px' }}>
              <h2 style={{
                fontSize: '28px',
                fontWeight: '700',
                color: '#1a2332',
                marginBottom: '32px'
              }}>
                Employment Period (Optional)
              </h2>

              <div style={{ 
                display: 'grid', 
                gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', 
                gap: '24px'
              }}>
                <div>
                  <label style={labelStyle}>Start Date</label>
                  <input
                    type="date"
                    name="Start_Date"
                    value={form.Start_Date}
                    onChange={handleChange}
                    style={inputStyle}
                    onFocus={(e) => {
                      e.target.style.borderColor = '#667eea';
                      e.target.style.boxShadow = '0 4px 12px rgba(102, 126, 234, 0.2)';
                    }}
                    onBlur={(e) => {
                      e.target.style.borderColor = '#e5e7eb';
                      e.target.style.boxShadow = 'none';
                    }}
                  />
                </div>

                <div>
                  <label style={labelStyle}>End Date</label>
                  <input
                    type="date"
                    name="End_Date"
                    value={form.End_Date}
                    onChange={handleChange}
                    style={inputStyle}
                    onFocus={(e) => {
                      e.target.style.borderColor = '#667eea';
                      e.target.style.boxShadow = '0 4px 12px rgba(102, 126, 234, 0.2)';
                    }}
                    onBlur={(e) => {
                      e.target.style.borderColor = '#e5e7eb';
                      e.target.style.boxShadow = 'none';
                    }}
                  />
                </div>
              </div>
            </div>

            {/* Submit Button */}
            <button
              type="button"
              onClick={addTeacher}
              disabled={isSubmitting}
              style={{
                width: '100%',
                padding: '16px 24px',
                background: isSubmitting ? '#e5e7eb' : 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                color: isSubmitting ? '#9ca3af' : '#fff',
                border: 'none',
                borderRadius: '14px',
                fontSize: '16px',
                fontWeight: '700',
                cursor: isSubmitting ? 'not-allowed' : 'pointer',
                transition: 'all 0.3s',
                boxShadow: isSubmitting ? 'none' : '0 4px 12px rgba(102, 126, 234, 0.3)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '10px',
                letterSpacing: '0.3px'
              }}
              onMouseOver={(e) => {
                if (!isSubmitting) {
                  e.target.style.transform = 'translateY(-2px)';
                  e.target.style.boxShadow = '0 8px 24px rgba(102, 126, 234, 0.4)';
                }
              }}
              onMouseOut={(e) => {
                e.target.style.transform = 'translateY(0)';
                e.target.style.boxShadow = '0 4px 12px rgba(102, 126, 234, 0.3)';
              }}
            >
              {isSubmitting ? (
                <>
                  <div style={{
                    width: '16px',
                    height: '16px',
                    border: '2px solid #fff',
                    borderTopColor: 'transparent',
                    borderRadius: '50%',
                    animation: 'spin 0.6s linear infinite'
                  }} />
                  <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
                  Processing...
                </>
              ) : (
                <>
                 
                  Add Teacher to System
                </>
              )}
            </button>

            <p style={{
              textAlign: 'center',
              marginTop: '20px',
              fontSize: '13px',
              color: '#9ca3af'
            }}>
              Fields marked with <span style={{ color: '#ef4444' }}>*</span> are required
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}