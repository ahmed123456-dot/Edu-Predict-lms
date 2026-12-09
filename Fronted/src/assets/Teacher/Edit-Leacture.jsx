import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router";

export const Edit_Leacture = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [form, setForm] = useState({
    Title: "",
    Subject: "",
    Description: "",
    Link: "",
    Teacher_ID: "",
    Teacher_Name: "",
    Teacher_Email: "",
    Category: "",
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [msg, setMsg] = useState("");
  const [msgType, setMsgType] = useState("");
  const [loading, setLoading] = useState(true);

  // Fetch lecture by ID
  useEffect(() => {
    const fetchLecture = async () => {
      try {
        const res = await fetch(`https://edu-predict-backend.vercel.app/api/Teachers/Leacture/${id}`);
        if (!res.ok) throw new Error("Lecture not found");

        const data = await res.json();
        console.log("Loaded lecture:", data.lecture);

        if (data.lecture) {
          setForm(data.lecture);
        }
      } catch (err) {
        console.error(err);
        setMsg("Failed to load lecture data");
        setMsgType("error");
      } finally {
        setLoading(false);
      }
    };

    fetchLecture();
  }, [id]);

  // Handle input change
  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  // Update lecture
  const handleUpdate = async () => {
    setIsSubmitting(true);

    console.log("Submitting form data:", form);

    try {
      const res = await fetch(`https://edu-predict-backend.vercel.app/api/Teachers/Lecture/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      if (!res.ok) throw new Error("Update failed");

      setMsg("Lecture updated successfully!");
      setMsgType("success");

      setTimeout(() => {
        navigate("/Teacher-Leacture");
      }, 1200);
    } catch (error) {
      console.error("Update error:", error);
      setMsg("Error updating lecture.");
      setMsgType("error");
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

  if (loading) {
    return (
      <div style={{
        minHeight: '100vh',
        background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif'
      }}>
        <div style={{
          textAlign: 'center',
          padding: '60px 40px',
          background: 'rgba(255, 255, 255, 0.95)',
          borderRadius: '24px',
          boxShadow: '0 20px 60px rgba(0, 0, 0, 0.15)'
        }}>
          <div style={{
            width: '60px',
            height: '60px',
            border: '5px solid #e5e7eb',
            borderTop: '5px solid #667eea',
            borderRadius: '50%',
            animation: 'spin 1s linear infinite',
            margin: '0 auto'
          }}></div>
          <style>{`@keyframes spin { 0% { transform: rotate(0deg); } 100% { transform: rotate(360deg); } }`}</style>
          <p style={{ marginTop: '24px', color: '#6b7280', fontSize: '18px', fontWeight: '500' }}>
            Loading lecture...
          </p>
        </div>
      </div>
    );
  }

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
            <span 
              style={{ cursor: 'pointer', opacity: 0.8 }}
              onClick={() => navigate('/Teacher-Dashboard')}
            >
              Home
            </span>
            <span style={{ opacity: 0.6 }}>›</span>
            <span 
              style={{ cursor: 'pointer', opacity: 0.8 }}
              onClick={() => navigate('/Teacher-Leacture')}
            >
              My Lectures
            </span>
            <span style={{ opacity: 0.6 }}>›</span>
            <span style={{ opacity: 1 }}>Edit Lecture</span>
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
                Edit Lecture
              </h1>
            </div>

            <p style={{
              fontSize: '18px',
              color: '#6b7280',
              margin: 0,
              lineHeight: '1.7'
            }}>
              Update lecture content and information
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
            {/* Lecture Details Section */}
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
                Lecture Details
              </h2>

              <div style={{ 
                display: 'grid', 
                gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', 
                gap: '24px'
              }}>
                <div>
                  <label style={labelStyle}>
                    Lecture Title <span style={{ color: '#ef4444' }}>*</span>
                  </label>
                  <input
                    name="Title"
                    value={form.Title}
                    onChange={handleChange}
                    placeholder="Enter lecture title"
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
                    Subject <span style={{ color: '#ef4444' }}>*</span>
                  </label>
                  <input
                    name="Subject"
                    value={form.Subject}
                    onChange={handleChange}
                    placeholder="Enter subject name"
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
                    Description
                  </label>
                  <textarea
                    name="Description"
                    value={form.Description}
                    onChange={handleChange}
                    placeholder="Enter lecture description (optional)"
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

            {/* Lecture Resource Section */}
            <div style={{ marginBottom: '40px' }}>
              <h2 style={{
                fontSize: '28px',
                fontWeight: '700',
                color: '#1a2332',
                marginBottom: '32px'
              }}>
                Lecture Resource
              </h2>

              <div>
                <label style={labelStyle}>
                  Lecture Link (URL) <span style={{ color: '#ef4444' }}>*</span>
                </label>
                <input
                  name="Link"
                  value={form.Link}
                  onChange={handleChange}
                  placeholder="https://example.com"
                  style={inputStyle}
                  type="url"
                  onFocus={(e) => {
                    e.target.style.borderColor = '#667eea';
                    e.target.style.boxShadow = '0 4px 12px rgba(102, 126, 234, 0.2)';
                  }}
                  onBlur={(e) => {
                    e.target.style.borderColor = '#e5e7eb';
                    e.target.style.boxShadow = 'none';
                  }}
                />
                <p style={{
                  fontSize: '13px',
                  color: '#6b7280',
                  marginTop: '8px',
                  marginBottom: 0
                }}>
                  Provide a valid URL to your lecture video or resource
                </p>
              </div>
            </div>

            {/* Hidden Fields */}
            <input type="hidden" name="Teacher_ID" value={form.Teacher_ID} />
            <input type="hidden" name="Teacher_Name" value={form.Teacher_Name} />
            <input type="hidden" name="Teacher_Email" value={form.Teacher_Email} />
            <input type="hidden" name="Category" value={form.Category} />

            {/* Action Buttons */}
            <div style={{ display: 'flex', gap: '16px', flexWrap: 'wrap' }}>
              <button
                onClick={handleUpdate}
                disabled={isSubmitting}
                style={{
                  flex: 1,
                  minWidth: '200px',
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
                    Updating...
                  </>
                ) : (
                  <>
                    <span style={{ fontSize: '18px' }}></span>
                    Update Lecture
                  </>
                )}
              </button>

              <button
                onClick={() => navigate('/Teacher-Leacture')}
                disabled={isSubmitting}
                style={{
                  flex: 1,
                  minWidth: '200px',
                  padding: '16px 24px',
                  background: '#fff',
                  color: '#6b7280',
                  border: '2px solid #e5e7eb',
                  borderRadius: '14px',
                  fontSize: '16px',
                  fontWeight: '700',
                  cursor: isSubmitting ? 'not-allowed' : 'pointer',
                  transition: 'all 0.3s',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: '10px',
                  letterSpacing: '0.3px',
                  opacity: isSubmitting ? 0.5 : 1
                }}
                onMouseOver={(e) => {
                  if (!isSubmitting) {
                    e.target.style.borderColor = '#667eea';
                    e.target.style.color = '#667eea';
                    e.target.style.transform = 'translateY(-2px)';
                    e.target.style.boxShadow = '0 4px 12px rgba(102, 126, 234, 0.15)';
                  }
                }}
                onMouseOut={(e) => {
                  e.target.style.borderColor = '#e5e7eb';
                  e.target.style.color = '#6b7280';
                  e.target.style.transform = 'translateY(0)';
                  e.target.style.boxShadow = 'none';
                }}
              >
                <span style={{ fontSize: '18px' }}>←</span>
                Cancel
              </button>
            </div>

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
};