import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';

export const YourTeacher = () => {
  const navigate = useNavigate();
  const [teachers, setTeachers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedTeacher, setSelectedTeacher] = useState(null);

  useEffect(() => {
    const userCategory = sessionStorage.getItem('category')?.trim();
    const userStatus = sessionStorage.getItem('status')?.trim();
    console.log("User Category:", userCategory, "User Status:", userStatus);
    fetchTeachers(userCategory, userStatus);
  }, []);

  const fetchTeachers = async (Category, Status) => {
    try {
      const res = await fetch("https://edu-predict-backend.vercel.app/api/teachers/");
      const data = await res.json();
      console.log("All teachers:", data.teachers);

      const filteredTeachers = (data.teachers || []).filter((teacher) => {
        const teacherCategory = String(teacher.Category).trim();
        const teacherStatus = String(teacher.Status).trim();
        console.log("Comparing:", teacherCategory, Category, teacherStatus, Status);
        return teacherCategory === Category
      });

      setTeachers(filteredTeachers);
    } catch (err) {
      console.error("Error fetching teachers:", err);
    } finally {
      setLoading(false);
    }
  };

  const openTeacherDetails = (teacher) => {
    setSelectedTeacher(teacher);
  };

  const closeTeacherDetails = () => {
    setSelectedTeacher(null);
  };

  if (loading) {
    return (
      <div style={{
        minHeight: '100vh',
        background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif'
      }}>
        <div style={{
          textAlign: 'center',
          padding: '60px',
          background: 'rgba(255, 255, 255, 0.98)',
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
            Loading teachers...
          </p>
        </div>
      </div>
    );
  }

  if (selectedTeacher) {
    return (
      <div style={{
        minHeight: '100vh',
        background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
        fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif'
      }}>
        {/* Navigation */}
    

        {/* Teacher Details Content */}
        <div style={{ padding: '50px 0 80px 0' }}>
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
              <span 
                style={{ cursor: 'pointer', opacity: 0.8 }}
                onClick={closeTeacherDetails}
              >
                Your Instructor
              </span>
              <span style={{ opacity: 0.6 }}>›</span>
              <span style={{ opacity: 1 }}>{selectedTeacher.Name}</span>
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

              <div style={{ display: 'flex', alignItems: 'flex-start', gap: '30px' }}>
                <div style={{
                  width: '120px',
                  height: '120px',
                  background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                  borderRadius: '24px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: '56px',
                  boxShadow: '0 10px 30px rgba(102, 126, 234, 0.3)',
                  flexShrink: 0
                }}>
                  👨‍🏫
                </div>

                <div style={{ flex: 1 }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '16px', flexWrap: 'wrap' }}>
                    <h1 style={{
                      fontSize: '42px',
                      fontWeight: '800',
                      margin: 0,
                      color: '#1a2332',
                      lineHeight: '1.2',
                      letterSpacing: '-1px'
                    }}>
                      {selectedTeacher.Name}
                    </h1>
                    <span style={{
                      padding: '8px 16px',
                      background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                      color: '#fff',
                      borderRadius: '10px',
                      fontSize: '13px',
                      fontWeight: '700',
                      textTransform: 'uppercase',
                      letterSpacing: '0.5px'
                    }}>
                      Faculty
                    </span>
                  </div>

                  <p style={{
                    fontSize: '18px',
                    color: '#6b7280',
                    margin: 0,
                    lineHeight: '1.7'
                  }}>
                    Your assigned instructor for {selectedTeacher.Category}
                  </p>
                </div>
              </div>
            </div>

            {/* Teacher Information */}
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
                margin: '0 0 32px 0',
                display: 'flex',
                alignItems: 'center',
                gap: '12px'
              }}>
               
                Instructor Information
              </h2>

              <div style={{ 
                display: 'grid', 
                gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', 
                gap: '24px'
              }}>
                {/* Name */}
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
                    {selectedTeacher.Name}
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
                    {selectedTeacher.Email}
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
                    fontWeight: '600'
                  }}>
                    Faculty
                  </p>
                </div>

                {/* Category */}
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
                    Teaching Category
                  </p>
                  <p style={{
                    fontSize: '18px',
                    color: '#1a2332',
                    margin: 0,
                    fontWeight: '600'
                  }}>
                    {selectedTeacher.Category}
                  </p>
                </div>

                {/* Description - Full Width */}
                <div style={{
                  padding: '24px',
                  background: 'linear-gradient(135deg, #f9fafb 0%, #f3f4f6 100%)',
                  borderRadius: '16px',
                  border: '1px solid #e5e7eb',
                  gridColumn: '1 / -1'
                }}>
                  <p style={{
                    fontSize: '12px',
                    color: '#9ca3af',
                    margin: '0 0 8px 0',
                    textTransform: 'uppercase',
                    fontWeight: '700',
                    letterSpacing: '1px'
                  }}>
                    Course Description
                  </p>
                  <p style={{
                    fontSize: '16px',
                    color: '#4b5563',
                    margin: 0,
                    lineHeight: '1.7'
                  }}>
                    {selectedTeacher.Description || 'No description available.'}
                  </p>
                </div>

                <div style={{
                  padding: '24px',
                  background: 'linear-gradient(135deg, #f9fafb 0%, #f3f4f6 100%)',
                  borderRadius: '16px',
                  border: '1px solid #e5e7eb',
                  gridColumn: '1 /-3'
                }}>
                  <p style={{
                    fontSize: '12px',
                    color: '#9ca3af',
                    margin: '0 0 8px 0',
                    textTransform: 'uppercase',
                    fontWeight: '700',
                    letterSpacing: '1px'
                  }}>
                    Start Date
                  </p>
                  <p style={{
                    fontSize: '18px',
                    color: '#1a2332',
                    margin: 0,
                    fontWeight: '600'
                  }}>
                    {selectedTeacher.Start_Date}
                  </p>
                </div>

                {/* Email */}
                <div style={{
                  padding: '24px',
                  background: 'linear-gradient(135deg, #f9fafb 0%, #f3f4f6 100%)',
                  borderRadius: '16px',
                  border: '1px solid #e5e7eb',
                  gridColumn: '-2 / -2'
                }}>
                  <p style={{
                    fontSize: '12px',
                    color: '#9ca3af',
                    margin: '0 0 8px 0',
                    textTransform: 'uppercase',
                    fontWeight: '700',
                    letterSpacing: '1px'
                  }}>
                    End Date
                  </p>
                  <p style={{
                    fontSize: '18px',
                    color: '#1a2332',
                    margin: 0,
                    fontWeight: '600',
                    wordBreak: 'break-word'
                  }}>
                    {selectedTeacher.End_Date}
                  </p>
                </div>

                
               
                
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div style={{
      minHeight: '100vh',
      background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
      fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif'
    }}>
      {/* Navigation */}
     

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
            👨‍🏫
          </div>
          <h1 style={{
            fontSize: '48px',
            fontWeight: '800',
            color: '#fff',
            margin: '0 0 16px 0',
            letterSpacing: '-1px',
            textShadow: '0 2px 10px rgba(0, 0, 0, 0.1)'
          }}>
            Your Instructor
          </h1>
          <p style={{
            fontSize: '18px',
            color: 'rgba(255, 255, 255, 0.9)',
            margin: 0,
            lineHeight: '1.6'
          }}>
            View your assigned faculty member for your category
          </p>
        </div>
      </div>

      {/* Teachers List */}
      <div style={{ padding: '0 0 80px 0' }}>
        <div style={{ maxWidth: '1000px', margin: '0 auto', padding: '0 30px' }}>
          {!teachers.length ? (
            <div style={{
              textAlign: 'center',
              padding: '100px 40px',
              background: 'rgba(255, 255, 255, 0.98)',
              borderRadius: '24px',
              boxShadow: '0 20px 60px rgba(0, 0, 0, 0.15)'
            }}>
              <div style={{ fontSize: '64px', marginBottom: '20px' }}>🔍</div>
              <h3 style={{
                color: '#1a2332',
                fontSize: '28px',
                fontWeight: '700',
                marginBottom: '12px'
              }}>
                No Instructor Assigned
              </h3>
              <p style={{ color: '#6b7280', fontSize: '16px', margin: 0 }}>
                There is no instructor assigned to your category at the moment.
              </p>
            </div>
          ) : (
            <div style={{
              display: 'flex',
              flexDirection: 'column',
              gap: '20px'
            }}>
              {teachers.map((teacher) => (
                <div
                  key={teacher._id || teacher.Email}
                  onClick={() => openTeacherDetails(teacher)}
                  style={{
                    background: 'rgba(255, 255, 255, 0.98)',
                    borderRadius: '20px',
                    padding: '32px',
                    cursor: 'pointer',
                    transition: 'all 0.3s',
                    boxShadow: '0 4px 20px rgba(0, 0, 0, 0.06)',
                    position: 'relative',
                    overflow: 'hidden',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '24px'
                  }}
                  onMouseOver={(e) => {
                    e.currentTarget.style.transform = 'translateY(-2px)';
                    e.currentTarget.style.boxShadow = '0 12px 40px rgba(0, 0, 0, 0.12)';
                  }}
                  onMouseOut={(e) => {
                    e.currentTarget.style.transform = 'translateY(0)';
                    e.currentTarget.style.boxShadow = '0 4px 20px rgba(0, 0, 0, 0.06)';
                  }}
                >
                  <div style={{
                    position: 'absolute',
                    top: 0,
                    left: 0,
                    right: 0,
                    height: '4px',
                    background: 'linear-gradient(90deg, #667eea 0%, #764ba2 100%)'
                  }}></div>

                  {/* Teacher Avatar */}
                  <div style={{
                    width: '80px',
                    height: '80px',
                    background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                    borderRadius: '16px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontSize: '40px',
                    boxShadow: '0 8px 20px rgba(102, 126, 234, 0.3)',
                    flexShrink: 0
                  }}>
                    👨‍🏫
                  </div>

                  {/* Teacher Info */}
                  <div style={{ flex: 1 }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '8px', flexWrap: 'wrap' }}>
                      <h3 style={{
                        fontSize: '24px',
                        fontWeight: '700',
                        color: '#1a2332',
                        margin: 0
                      }}>
                        {teacher.Name}
                      </h3>
                      <span style={{
                        padding: '6px 12px',
                        background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                        color: '#fff',
                        borderRadius: '8px',
                        fontSize: '12px',
                        fontWeight: '700',
                        textTransform: 'uppercase',
                        letterSpacing: '0.5px'
                      }}>
                        Faculty
                      </span>
                    </div>

                    <p style={{
                      fontSize: '15px',
                      color: '#6b7280',
                      margin: '0 0 12px 0',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '6px'
                    }}>
                      <span>📧</span> {teacher.Email}
                    </p>

                    <p style={{
                      fontSize: '15px',
                      color: '#6b7280',
                      margin: 0,
                      display: 'flex',
                      alignItems: 'center',
                      gap: '6px'
                    }}>
                      <span>📚</span> Teaching: {teacher.Category}
                    </p>
                    
                  </div>
                  

                  {/* View Arrow */}
                  <div style={{
                    fontSize: '24px',
                    color: '#667eea',
                    flexShrink: 0
                  }}>
                    →
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};