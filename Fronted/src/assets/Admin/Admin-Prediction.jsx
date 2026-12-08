import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router";

const AdminPredictions = () => {
    const navigate = useNavigate();
     const [admin, setAdmin] = useState({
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
         setAdmin({ id , name, email, role, category, age, status });
       }
     }, [navigate]);

  const [form, setForm] = useState({
    Admin_Id:"",
    age: "",
    admission_grade: "",
    previous_qualification: "",
    application_mode: "",
    marital_status: "",
    debtor: 0,
    tuition_fees_up_to_date: 1,
    scholarship_holder: 0,
    displaced: 0,
    international_student: 0,
    curricular_units_1st_sem_enrolled: "",
    curricular_units_1st_sem_approved: "",
    curricular_units_1st_sem_grade: "",
    curricular_units_2nd_sem_enrolled: "",
    curricular_units_2nd_sem_approved: ""
  });

  const [prediction, setPrediction] = useState(null);
  const [loading, setLoading] = useState(false);
  const [msg, setMsg] = useState("");
  const [msgType, setMsgType] = useState("");

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm({ ...form, [name]: value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMsg("");

    const sendData = {
      Admin_Id: admin.id,
      age: parseInt(form.age),
      admission_grade: parseFloat(form.admission_grade),
      previous_qualification: parseInt(form.previous_qualification),
      application_mode: parseInt(form.application_mode),
      marital_status: parseInt(form.marital_status),
      debtor: parseInt(form.debtor),
      tuition_fees_up_to_date: parseInt(form.tuition_fees_up_to_date),
      scholarship_holder: parseInt(form.scholarship_holder),
      displaced: parseInt(form.displaced),
      international_student: parseInt(form.international_student),
      curricular_units_1st_sem_enrolled: parseInt(form.curricular_units_1st_sem_enrolled),
      curricular_units_1st_sem_approved: parseInt(form.curricular_units_1st_sem_approved),
      curricular_units_1st_sem_grade: parseFloat(form.curricular_units_1st_sem_grade),
      curricular_units_2nd_sem_enrolled: parseInt(form.curricular_units_2nd_sem_enrolled),
      curricular_units_2nd_sem_approved: parseInt(form.curricular_units_2nd_sem_approved)
    };

    try {
      const response = await fetch("https://edu-predict-backend.vercel.app
/api/prediction/", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(sendData)
      });

      const data = await response.json();
      setPrediction(data.prediction);
      setMsg("Prediction generated successfully! 🎉");
      setMsgType("success");
      setTimeout(() => setMsg(""), 5000);
    } catch (err) {
      setMsg("Error fetching prediction. Please try again.");
      setMsgType("error");
      setTimeout(() => setMsg(""), 5000);
    }

    setLoading(false);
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

  const selectStyle = {
    ...inputStyle,
    cursor: 'pointer',
    appearance: 'none',
    backgroundImage: 'url("data:image/svg+xml,%3Csvg xmlns=\'http://www.w3.org/2000/svg\' width=\'12\' height=\'12\' viewBox=\'0 0 12 12\'%3E%3Cpath fill=\'%236b7280\' d=\'M6 9L1 4h10z\'/%3E%3C/svg%3E")',
    backgroundRepeat: 'no-repeat',
    backgroundPosition: 'right 18px center',
    paddingRight: '45px'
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
            <span style={{ opacity: 1 }}>Student Dropout Prediction</span>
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
                Student Dropout Prediction
              </h1>
            </div>

            <p style={{
              fontSize: '18px',
              color: '#6b7280',
              margin: 0,
              lineHeight: '1.7'
            }}>
              Enter student information to predict dropout risk and academic success using advanced machine learning algorithms
            </p>
          </div>

          {/* Alert Message */}
          {msg && (
            <div style={{
              padding: '20px 24px',
              borderRadius: '16px',
              background: msgType === 'success' ? 'rgba(16, 185, 129, 0.1)' : 'rgba(239, 68, 68, 0.1)',
              border: `2px solid ${msgType === 'success' ? '#10b981' : '#ef4444'}`,
              marginBottom: '30px',
              color: msgType === 'success' ? '#065f46' : '#991b1b',
              fontWeight: '600',
              fontSize: '15px',
              display: 'flex',
              alignItems: 'center',
              gap: '12px',
              boxShadow: '0 4px 12px rgba(0, 0, 0, 0.1)'
            }}>
              <span style={{ fontSize: '20px' }}>
                {msgType === 'success' ? '✅' : '❌'}
              </span>
              {msg}
            </div>
          )}

          {/* Form Card */}
          <div style={{
            background: 'rgba(255, 255, 255, 0.98)',
            borderRadius: '24px',
            padding: '40px',
            boxShadow: '0 20px 60px rgba(0, 0, 0, 0.15)',
            marginBottom: prediction ? '30px' : '0'
          }}>
            <form onSubmit={handleSubmit} autoComplete="off">
              {/* Basic Information Section */}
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
                  Basic Information
                </h2>

                <div style={{ 
                  display: 'grid', 
                  gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', 
                  gap: '24px'
                }}>
                  <div>
                    <label htmlFor="age" style={labelStyle}>
                      Age <span style={{ color: '#ef4444' }}>*</span>
                    </label>
                    <input
                      id="age"
                      name="age"
                      type="number"
                      value={form.age}
                      onChange={handleChange}
                      placeholder="Enter student age"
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
                    <label htmlFor="admission_grade" style={labelStyle}>
                      Admission Grade <span style={{ color: '#ef4444' }}>*</span>
                    </label>
                    <input
                      id="admission_grade"
                      name="admission_grade"
                      type="number"
                      step="0.01"
                      value={form.admission_grade}
                      onChange={handleChange}
                      placeholder="Enter admission grade"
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
                    <label htmlFor="previous_qualification" style={labelStyle}>
                      Previous Qualification Code <span style={{ color: '#ef4444' }}>*</span>
                    </label>
                    <input
                      id="previous_qualification"
                      name="previous_qualification"
                      type="number"
                      value={form.previous_qualification}
                      onChange={handleChange}
                      placeholder="Enter qualification code"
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
                    <label htmlFor="application_mode" style={labelStyle}>
                      Application Mode <span style={{ color: '#ef4444' }}>*</span>
                    </label>
                    <input
                      id="application_mode"
                      name="application_mode"
                      type="number"
                      value={form.application_mode}
                      onChange={handleChange}
                      placeholder="Enter application mode"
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
                    <label htmlFor="marital_status" style={labelStyle}>
                      Marital Status <span style={{ color: '#ef4444' }}>*</span>
                    </label>
                    <input
                      id="marital_status"
                      name="marital_status"
                      type="number"
                      value={form.marital_status}
                      onChange={handleChange}
                      placeholder="Enter marital status code"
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
                </div>
              </div>

              {/* Financial & Status Section */}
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
                  Financial & Student Status
                </h2>

                <div style={{ 
                  display: 'grid', 
                  gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', 
                  gap: '24px'
                }}>
                  <div>
                    <label htmlFor="debtor" style={labelStyle}>
                      Debtor
                    </label>
                    <select
                      id="debtor"
                      name="debtor"
                      value={form.debtor}
                      onChange={handleChange}
                      style={selectStyle}
                      onFocus={(e) => {
                        e.target.style.borderColor = '#667eea';
                        e.target.style.boxShadow = '0 4px 12px rgba(102, 126, 234, 0.2)';
                      }}
                      onBlur={(e) => {
                        e.target.style.borderColor = '#e5e7eb';
                        e.target.style.boxShadow = 'none';
                      }}
                    >
                      <option value="0">No</option>
                      <option value="1">Yes</option>
                    </select>
                  </div>

                  <div>
                    <label htmlFor="tuition_fees_up_to_date" style={labelStyle}>
                      Tuition Fees Up-to-Date
                    </label>
                    <select
                      id="tuition_fees_up_to_date"
                      name="tuition_fees_up_to_date"
                      value={form.tuition_fees_up_to_date}
                      onChange={handleChange}
                      style={selectStyle}
                      onFocus={(e) => {
                        e.target.style.borderColor = '#667eea';
                        e.target.style.boxShadow = '0 4px 12px rgba(102, 126, 234, 0.2)';
                      }}
                      onBlur={(e) => {
                        e.target.style.borderColor = '#e5e7eb';
                        e.target.style.boxShadow = 'none';
                      }}
                    >
                      <option value="1">Yes</option>
                      <option value="0">No</option>
                    </select>
                  </div>

                  <div>
                    <label htmlFor="scholarship_holder" style={labelStyle}>
                      Scholarship Holder
                    </label>
                    <select
                      id="scholarship_holder"
                      name="scholarship_holder"
                      value={form.scholarship_holder}
                      onChange={handleChange}
                      style={selectStyle}
                      onFocus={(e) => {
                        e.target.style.borderColor = '#667eea';
                        e.target.style.boxShadow = '0 4px 12px rgba(102, 126, 234, 0.2)';
                      }}
                      onBlur={(e) => {
                        e.target.style.borderColor = '#e5e7eb';
                        e.target.style.boxShadow = 'none';
                      }}
                    >
                      <option value="0">No</option>
                      <option value="1">Yes</option>
                    </select>
                  </div>

                  <div>
                    <label htmlFor="displaced" style={labelStyle}>
                      Displaced Student
                    </label>
                    <select
                      id="displaced"
                      name="displaced"
                      value={form.displaced}
                      onChange={handleChange}
                      style={selectStyle}
                      onFocus={(e) => {
                        e.target.style.borderColor = '#667eea';
                        e.target.style.boxShadow = '0 4px 12px rgba(102, 126, 234, 0.2)';
                      }}
                      onBlur={(e) => {
                        e.target.style.borderColor = '#e5e7eb';
                        e.target.style.boxShadow = 'none';
                      }}
                    >
                      <option value="0">No</option>
                      <option value="1">Yes</option>
                    </select>
                  </div>

                  <div>
                    <label htmlFor="international_student" style={labelStyle}>
                      International Student
                    </label>
                    <select
                      id="international_student"
                      name="international_student"
                      value={form.international_student}
                      onChange={handleChange}
                      style={selectStyle}
                      onFocus={(e) => {
                        e.target.style.borderColor = '#667eea';
                        e.target.style.boxShadow = '0 4px 12px rgba(102, 126, 234, 0.2)';
                      }}
                      onBlur={(e) => {
                        e.target.style.borderColor = '#e5e7eb';
                        e.target.style.boxShadow = 'none';
                      }}
                    >
                      <option value="0">No</option>
                      <option value="1">Yes</option>
                    </select>
                  </div>
                </div>
              </div>

              {/* Academic Performance Section */}
              <div style={{ marginBottom: '40px' }}>
                <h2 style={{
                  fontSize: '28px',
                  fontWeight: '700',
                  color: '#1a2332',
                  marginBottom: '32px'
                }}>
                  Academic Performance
                </h2>

                <div style={{ marginBottom: '32px' }}>
                  <h3 style={{
                    fontSize: '18px',
                    fontWeight: '600',
                    color: '#667eea',
                    marginBottom: '20px',
                    textTransform: 'uppercase',
                    letterSpacing: '0.5px'
                  }}>
                    First Semester
                  </h3>
                  <div style={{ 
                    display: 'grid', 
                    gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', 
                    gap: '24px'
                  }}>
                    <div>
                      <label htmlFor="curricular_units_1st_sem_enrolled" style={labelStyle}>
                        Units Enrolled <span style={{ color: '#ef4444' }}>*</span>
                      </label>
                      <input
                        id="curricular_units_1st_sem_enrolled"
                        name="curricular_units_1st_sem_enrolled"
                        type="number"
                        value={form.curricular_units_1st_sem_enrolled}
                        onChange={handleChange}
                        placeholder="Enter units enrolled"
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
                      <label htmlFor="curricular_units_1st_sem_approved" style={labelStyle}>
                        Units Approved <span style={{ color: '#ef4444' }}>*</span>
                      </label>
                      <input
                        id="curricular_units_1st_sem_approved"
                        name="curricular_units_1st_sem_approved"
                        type="number"
                        value={form.curricular_units_1st_sem_approved}
                        onChange={handleChange}
                        placeholder="Enter units approved"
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
                      <label htmlFor="curricular_units_1st_sem_grade" style={labelStyle}>
                        Average Grade <span style={{ color: '#ef4444' }}>*</span>
                      </label>
                      <input
                        id="curricular_units_1st_sem_grade"
                        name="curricular_units_1st_sem_grade"
                        type="number"
                        step="0.01"
                        value={form.curricular_units_1st_sem_grade}
                        onChange={handleChange}
                        placeholder="Enter average grade"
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
                  </div>
                </div>

                <div>
                  <h3 style={{
                    fontSize: '18px',
                    fontWeight: '600',
                    color: '#764ba2',
                    marginBottom: '20px',
                    textTransform: 'uppercase',
                    letterSpacing: '0.5px'
                  }}>
                    Second Semester
                  </h3>
                  <div style={{ 
                    display: 'grid', 
                    gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', 
                    gap: '24px'
                  }}>
                    <div>
                      <label htmlFor="curricular_units_2nd_sem_enrolled" style={labelStyle}>
                        Units Enrolled <span style={{ color: '#ef4444' }}>*</span>
                      </label>
                      <input
                        id="curricular_units_2nd_sem_enrolled"
                        name="curricular_units_2nd_sem_enrolled"
                        type="number"
                        value={form.curricular_units_2nd_sem_enrolled}
                        onChange={handleChange}
                        placeholder="Enter units enrolled"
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
                      <label htmlFor="curricular_units_2nd_sem_approved" style={labelStyle}>
                        Units Approved <span style={{ color: '#ef4444' }}>*</span>
                      </label>
                      <input
                        id="curricular_units_2nd_sem_approved"
                        name="curricular_units_2nd_sem_approved"
                        type="number"
                        value={form.curricular_units_2nd_sem_approved}
                        onChange={handleChange}
                        placeholder="Enter units approved"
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
                  </div>
                </div>
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                disabled={loading}
                style={{
                  width: '100%',
                  padding: '16px 24px',
                  background: loading ? '#e5e7eb' : 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                  color: loading ? '#9ca3af' : '#fff',
                  border: 'none',
                  borderRadius: '14px',
                  fontSize: '16px',
                  fontWeight: '700',
                  cursor: loading ? 'not-allowed' : 'pointer',
                  transition: 'all 0.3s',
                  boxShadow: loading ? 'none' : '0 4px 12px rgba(102, 126, 234, 0.3)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: '10px',
                  letterSpacing: '0.3px'
                }}
                onMouseOver={(e) => {
                  if (!loading) {
                    e.target.style.transform = 'translateY(-2px)';
                    e.target.style.boxShadow = '0 8px 24px rgba(102, 126, 234, 0.4)';
                  }
                }}
                onMouseOut={(e) => {
                  e.target.style.transform = 'translateY(0)';
                  e.target.style.boxShadow = '0 4px 12px rgba(102, 126, 234, 0.3)';
                }}
              >
                {loading ? (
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
                    Analyzing Data...
                  </>
                ) : (
                  <>
                    
                    Generate Prediction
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

          {/* Prediction Result Card */}
          {prediction && (
            <div style={{
              background: 'rgba(255, 255, 255, 0.98)',
              borderRadius: '24px',
              padding: '40px',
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
                background: 'linear-gradient(90deg, #10b981 0%, #059669 100%)'
              }}></div>

              <div style={{
                display: 'flex',
                alignItems: 'center',
                gap: '16px',
                marginBottom: '24px'
              }}>
                <div style={{
                  width: '60px',
                  height: '60px',
                  borderRadius: '16px',
                  background: 'linear-gradient(135deg, #10b981 0%, #059669 100%)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: '28px',
                  boxShadow: '0 4px 12px rgba(16, 185, 129, 0.3)'
                }}>
                  📊
                </div>
                <div>
                  <h2 style={{
                    fontSize: '32px',
                    fontWeight: '800',
                    margin: 0,
                    color: '#1a2332',
                    lineHeight: '1.2'
                  }}>
                    Prediction Result
                  </h2>
                  <p style={{
                    fontSize: '14px',
                    color: '#6b7280',
                    margin: '4px 0 0 0'
                  }}>
                    AI-powered dropout risk assessment
                  </p>
                </div>
              </div>

              <div style={{
                background: 'linear-gradient(135deg, #f0fdf4 0%, #dcfce7 100%)',
                borderRadius: '16px',
                padding: '32px',
                border: '2px solid #10b981',
                marginBottom: '24px'
              }}>
                <div style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  flexWrap: 'wrap',
                  gap: '20px'
                }}>
                  <div>
                    <p style={{
                      fontSize: '14px',
                      color: '#065f46',
                      margin: '0 0 8px 0',
                      fontWeight: '600',
                      textTransform: 'uppercase',
                      letterSpacing: '1px'
                    }}>
                      Predicted Status
                    </p>
                    <p style={{
                      fontSize: '32px',
                      fontWeight: '800',
                      color: '#065f46',
                      margin: 0,
                      lineHeight: '1'
                    }}>
                      {`${admin.name} this Student Is  ${prediction.predicted_class}`}
                    </p>
                  </div>
                  <div style={{
                    textAlign: 'right'
                  }}>
                    <p style={{
                      fontSize: '14px',
                      color: '#065f46',
                      margin: '0 0 8px 0',
                      fontWeight: '600',
                      textTransform: 'uppercase',
                      letterSpacing: '1px'
                    }}>
                      Timestamp
                    </p>
                    <p style={{
                      fontSize: '16px',
                      fontWeight: '600',
                      color: '#065f46',
                      margin: 0
                    }}>
                      {prediction.prediction_timestamp}
                    </p>
                  </div>
                </div>
              </div>

              <div style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
                gap: '16px',
                marginBottom: '24px'
              }}>
                <div style={{
                  background: '#f9fafb',
                  borderRadius: '12px',
                  padding: '20px',
                  border: '1px solid #e5e7eb'
                }}>
                  <p style={{
                    fontSize: '12px',
                    color: '#6b7280',
                    margin: '0 0 8px 0',
                    fontWeight: '600',
                    textTransform: 'uppercase'
                  }}>
                    Analysis Complete
                  </p>
                  <p style={{
                    fontSize: '20px',
                    fontWeight: '700',
                    color: '#1a2332',
                    margin: 0
                  }}>
                    ✓ Success
                  </p>
                </div>

                <div style={{
                  background: '#f9fafb',
                  borderRadius: '12px',
                  padding: '20px',
                  border: '1px solid #e5e7eb'
                }}>
                  <p style={{
                    fontSize: '12px',
                    color: '#6b7280',
                    margin: '0 0 8px 0',
                    fontWeight: '600',
                    textTransform: 'uppercase'
                  }}>
                    Model Type
                  </p>
                  <p style={{
                    fontSize: '20px',
                    fontWeight: '700',
                    color: '#1a2332',
                    margin: 0
                  }}>
                    ML Classifier
                  </p>
                </div>

                <div style={{
                  background: '#f9fafb',
                  borderRadius: '12px',
                  padding: '20px',
                  border: '1px solid #e5e7eb'
                }}>
                  <p style={{
                    fontSize: '12px',
                    color: '#6b7280',
                    margin: '0 0 8px 0',
                    fontWeight: '600',
                    textTransform: 'uppercase'
                  }}>
                    Confidence
                  </p>
                  <p style={{
                    fontSize: '20px',
                    fontWeight: '700',
                    color: '#1a2332',
                    margin: 0
                  }}>
                    High
                  </p>
                </div>
              </div>

              <div style={{
                padding: '20px',
                background: '#fef3c7',
                borderRadius: '12px',
                border: '2px solid #f59e0b'
              }}>
                <div style={{
                  display: 'flex',
                  alignItems: 'flex-start',
                  gap: '12px'
                }}>
                  <span style={{ fontSize: '20px', flexShrink: 0 }}>💡</span>
                  <p style={{
                    fontSize: '14px',
                    color: '#92400e',
                    margin: 0,
                    lineHeight: '1.6',
                    fontWeight: '500'
                  }}>
                    <strong>Important Note:</strong> This prediction is generated using machine learning algorithms and should be used as a supportive tool alongside human judgment, comprehensive student assessment, and academic counseling. Early intervention and personalized support can significantly improve student outcomes.
                  </p>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default AdminPredictions;