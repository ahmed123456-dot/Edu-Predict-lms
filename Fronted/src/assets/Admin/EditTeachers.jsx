import React, { useEffect, useState } from "react";

export const EditTeachers =() => {
  const id = window.location.pathname.split("/").pop();

  const [form, setForm] = useState({
    Name: "",
    Email: "",
    Category: "",
    Description: "",
    Status: "",
    Start_Date: "",
    End_Date: "",
  });

  const [loading, setLoading] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [msg, setMsg] = useState("");
  const [msgType, setMsgType] = useState("");

  useEffect(() => {
    const fetchTeacher = async () => {
      try {
        const res = await fetch(`https://edu-predict-backend.vercel.app/api/teachers/${id}`);
        if (!res.ok) throw new Error("Teacher not found");
        const data = await res.json();

        setForm({
          Name: data.Name || "",
          Email: data.Email || "",
          Category: data.Category || "",
          Status: data.Status || "",
          Description: data.Description || "",
          Start_Date: data.Start_Date ? data.Start_Date.split("T")[0] : "",
          End_Date: data.End_Date ? data.End_Date.split("T")[0] : "",
        });
      } catch (err) {
        console.error(err);
        setMsg("Failed to load teacher data");
        setMsgType("error");
      } finally {
        setLoading(false);
      }
    };
    fetchTeacher();
  }, [id]);

 const handleChange = (e) => {
  setForm({ ...form, [e.target.name]: e.target.value });
};

const handleUpdate = async () => {
  const { Status, Description } = form;

  if (!Status || !Description) {
    setMsg("Please fill in Status and Description");
    setMsgType("warning");
    return;
  }

  setIsSubmitting(true);
  setMsg("");

  try {
    const res = await fetch(`https://edu-predict-backend.vercel.app/api/teachers/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ Status, Description }),
    });

    if (!res.ok) {
      const errorData = await res.json();
      const message = Array.isArray(errorData.detail)
        ? errorData.detail.map(err => err.msg).join(", ")
        : errorData.detail || "Failed to update teacher";
      throw new Error(message);
    }

    const updatedTeacher = await res.json();
    setMsg("Teacher updated successfully! 🎉");
    setMsgType("success");

    setTimeout(() => {
      window.location.href = "/teachers";
    }, 1500);

  } catch (error) {
    console.error(error);
    setMsg(`Error updating teacher: ${error.message}`);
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

  const disabledInputStyle = {
    ...inputStyle,
    backgroundColor: '#f9fafb',
    color: '#6b7280',
    cursor: 'not-allowed'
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
        minHeight: "100vh",
        background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif'
      }}>
        <div style={{
          background: 'rgba(255, 255, 255, 0.98)',
          padding: '40px 60px',
          borderRadius: '24px',
          boxShadow: '0 20px 60px rgba(0, 0, 0, 0.15)',
          display: 'flex',
          alignItems: 'center',
          gap: '16px'
        }}>
          <div style={{
            width: '24px',
            height: '24px',
            border: '3px solid #667eea',
            borderTopColor: 'transparent',
            borderRadius: '50%',
            animation: 'spin 0.6s linear infinite'
          }} />
          <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
          <p style={{ margin: 0, fontSize: '18px', fontWeight: '600', color: '#1a2332' }}>
            Loading teacher data...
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
              onClick={() => window.location.href = '/'}
            >
              Home
            </span>
            <span style={{ opacity: 0.6 }}>›</span>
            <span 
              style={{ cursor: 'pointer', opacity: 0.8 }}
              onClick={() => window.location.href = '/teachers'}
            >
              Teachers
            </span>
            <span style={{ opacity: 0.6 }}>›</span>
            <span style={{ opacity: 1 }}>Edit Teacher</span>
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

            <div style={{ display: 'flex', alignItems: 'center', gap: '16px', marginBottom: '16px', flexWrap: 'wrap' }}>
              <h1 style={{
                fontSize: '42px',
                fontWeight: '800',
                margin: 0,
                color: '#1a2332',
                lineHeight: '1.2',
                letterSpacing: '-1px'
              }}>
                Edit Teacher
              </h1>
              <span style={{
                padding: '10px 20px',
                background: 'linear-gradient(135deg, #f59e0b 0%, #d97706 100%)',
                color: '#fff',
                borderRadius: '12px',
                fontSize: '14px',
                fontWeight: '700',
                textTransform: 'uppercase',
                letterSpacing: '1px',
                boxShadow: '0 4px 12px rgba(245, 158, 11, 0.3)'
              }}>
                Edit Mode
              </span>
            </div>

            <p style={{
              fontSize: '18px',
              color: '#6b7280',
              margin: 0,
              lineHeight: '1.7'
            }}>
              Update teacher status and description. Other fields are read-only for data integrity.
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
            {/* Read-Only Information Section */}
            <div style={{
              marginBottom: '40px',
              paddingBottom: '40px',
              borderBottom: '2px solid #f3f4f6'
            }}>
              <h2 style={{
                fontSize: '28px',
                fontWeight: '700',
                color: '#1a2332',
                marginBottom: '12px'
              }}>
                Teacher Information
              </h2>
              <p style={{
                fontSize: '14px',
                color: '#6b7280',
                marginBottom: '32px'
              }}>
                The following fields are read-only and cannot be modified
              </p>

              <div style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
                gap: '24px'
              }}>
                <div>
                  <label style={labelStyle}>Full Name</label>
                  <input
                    type="text"
                    name="Name"
                    value={form.Name}
                    disabled
                    style={disabledInputStyle}
                  />
                </div>

                <div>
                  <label style={labelStyle}>Email Address</label>
                  <input
                    type="email"
                    name="Email"
                    value={form.Email}
                    disabled
                    style={disabledInputStyle}
                  />
                </div>

                <div>
                  <label style={labelStyle}>Subject / Category</label>
                  <input
                    type="text"
                    name="Category"
                    value={form.Category}
                    disabled
                    style={disabledInputStyle}
                  />
                </div>

                <div>
                  <label style={labelStyle}>Start Date</label>
                  <input
                    type="date"
                    name="Start_Date"
                    value={form.Start_Date}
                    disabled
                    style={disabledInputStyle}
                  />
                </div>

                <div>
                  <label style={labelStyle}>End Date</label>
                  <input
                    type="date"
                    name="End_Date"
                    value={form.End_Date}
                    disabled
                    style={disabledInputStyle}
                  />
                </div>
              </div>
            </div>

            {/* Editable Fields Section */}
            <div style={{ marginBottom: '40px' }}>
              <h2 style={{
                fontSize: '28px',
                fontWeight: '700',
                color: '#1a2332',
                marginBottom: '12px'
              }}>
                Editable Information
              </h2>
              <p style={{
                fontSize: '14px',
                color: '#6b7280',
                marginBottom: '32px'
              }}>
                Update the following fields as needed
              </p>

              <div style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
                gap: '24px'
              }}>
                <div>
                  <label style={labelStyle}>
                    Employment Status <span style={{ color: '#ef4444' }}>*</span>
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

            {/* Action Buttons */}
            <div style={{
              display: 'flex',
              gap: '16px',
              flexWrap: 'wrap'
            }}>
              <button
                type="button"
                onClick={handleUpdate}
                disabled={isSubmitting}
                style={{
                  flex: '1',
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
                    
                    Update Teacher
                  </>
                )}
              </button>

              <button
                type="button"
                onClick={() => window.location.href = '/teachers'}
                style={{
                  flex: '1',
                  minWidth: '200px',
                  padding: '16px 24px',
                  background: 'linear-gradient(135deg, #f9fafb 0%, #f3f4f6 100%)',
                  color: '#1a2332',
                  border: '1px solid #e5e7eb',
                  borderRadius: '14px',
                  fontSize: '16px',
                  fontWeight: '600',
                  cursor: 'pointer',
                  transition: 'all 0.3s',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: '10px'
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
                <span style={{ fontSize: '18px' }}>←</span>
                Cancel & Go Back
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
}