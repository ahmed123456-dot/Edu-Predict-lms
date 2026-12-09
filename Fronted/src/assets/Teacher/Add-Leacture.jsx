import axios from "axios";
import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router";

export const AddLeacture = () => {
  const navigate = useNavigate();

  // STORE TEACHER DATA FROM SESSION
  const [teacher, setTeacher] = useState({
    id: "",
    Name: "",
    Email: "",
    Category: "",
  });

  useEffect(() => {
    const id = sessionStorage.getItem("id");
    const Name = sessionStorage.getItem("name");
    const Email = sessionStorage.getItem("email");
    const Category = sessionStorage.getItem("category");

    if (!Email) {
      navigate("/Teacher-Login");
    } else {
      setTeacher({ id, Name, Email, Category });

      setForm((prev) => ({
        ...prev,
        Teacher_ID: id,
        Teacher_Name: Name,
        Teacher_Email: Email,
        Category: Category,
      }));
    }
  }, [navigate]);

  // FORM STATE MATCHING FASTAPI LECTURE MODEL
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

  const [msg, setMsg] = useState("");
  const [msgType, setMsgType] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  // HANDLE INPUT
  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  // SUBMIT LECTURE
  const addLecture = async (e) => {
    e.preventDefault();
    const { Title, Subject, Link, Teacher_ID } = form;

    if (!Title || !Subject || !Link || !Teacher_ID) {
      setMsg("Please fill all required fields.");
      setMsgType("warning");
      return;
    }

    setIsSubmitting(true);
    setMsg("");

    try {
      const response = await fetch("https://edu-predict-backend.vercel.app/api/Teachers/Leacture/", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.detail || "Failed to add lecture");
      }
      
      setMsg("Lecture added successfully! 🎉");
      setMsgType("success");

      await axios.post("https://edu-predict-backend.vercel.app/api/Notification/", {
        teacher_id: teacher.id,
        category: teacher.Category,
        message: `${teacher.Name} Upload the Lecture ${form.Title}`
      });

      // RESET FORM EXCEPT TEACHER INFO
      setForm({
        Title: "",
        Subject: "",
        Description: "",
        Link: "",
        Teacher_ID: teacher.id,
        Teacher_Name: teacher.Name,
        Teacher_Email: teacher.Email,
        Category: teacher.Category,
      });

      setTimeout(() => setMsg(""), 3000);
    } catch (err) {
      console.error(err);
      setMsg(err.message);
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
            <span style={{ opacity: 1 }}>Add New Lecture</span>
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
                Add New Lecture
              </h1>
            </div>

            <p style={{
              fontSize: '18px',
              color: '#6b7280',
              margin: 0,
              lineHeight: '1.7'
            }}>
              Upload new lecture content and resources for your students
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
            <form onSubmit={addLecture} autoComplete="off">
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
                    <label htmlFor="Title" style={labelStyle}>
                      Lecture Title <span style={{ color: '#ef4444' }}>*</span>
                    </label>
                    <input
                      id="Title"
                      name="Title"
                      value={form.Title}
                      onChange={handleChange}
                      placeholder="Enter lecture title"
                      style={inputStyle}
                      required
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
                    <label htmlFor="Subject" style={labelStyle}>
                      Subject <span style={{ color: '#ef4444' }}>*</span>
                    </label>
                    <input
                      id="Subject"
                      name="Subject"
                      value={form.Subject}
                      onChange={handleChange}
                      placeholder="Enter subject name"
                      style={inputStyle}
                      required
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
                    <label htmlFor="Description" style={labelStyle}>
                      Description
                    </label>
                    <textarea
                      id="Description"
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
                  <label htmlFor="Link" style={labelStyle}>
                    Lecture Link (URL) <span style={{ color: '#ef4444' }}>*</span>
                  </label>
                  <input
                    id="Link"
                    name="Link"
                    value={form.Link}
                    onChange={handleChange}
                    placeholder="https://example.com"
                    style={inputStyle}
                    required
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

              {/* Submit Button */}
              <button
                type="submit"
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
                    
                    Add Lecture to System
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
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};