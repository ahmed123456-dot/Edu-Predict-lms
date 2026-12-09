import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router";

export const TeacherLeacture = () => {
  const navigate = useNavigate();

  const [teacher, setTeachers] = useState({
    id: "",
    Name: "",
    Email: "",
    Category: "",
    Description: "",
    Status: "",
    Start_Date: "",
    End_Date: "",
  });

  useEffect(() => {
    const id = sessionStorage.getItem("id");
    const Name = sessionStorage.getItem("name");
    const Email = sessionStorage.getItem("email");
    const Category = sessionStorage.getItem("category");
    const Description = sessionStorage.getItem("description");
    const Status = sessionStorage.getItem("status");
    const Start_Date = sessionStorage.getItem("start_date");
    const End_Date = sessionStorage.getItem("end_date");

    if (!Email) {
      navigate("/Teacher-Login");
    } else {
      setTeachers({
        id,
        Name,
        Email,
        Category,
        Description,
        Status,
        Start_Date,
        End_Date,
      });
    }
  }, [navigate]);

  const [lectures, setLectures] = useState([]);
  const [loading, setLoading] = useState(true);
  const [msg, setMsg] = useState("");
  const [searchTerm, setSearchTerm] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 6;

  useEffect(() => {
    const fetchLectures = async () => {
      try {
        const response = await fetch("https://edu-predict-backend.vercel.app/api/Teachers/Leacture/");
        if (!response.ok) {
          throw new Error("Failed to fetch lectures");
        }

        const data = await response.json();

        // FILTER LECTURES FOR LOGGED-IN TEACHER
        const filteredLectures = data.Lectures.filter(
          (lec) =>
            lec.Teacher_ID === teacher.id &&
            lec.Teacher_Email === teacher.Email
        );

        setLectures(filteredLectures);
      } catch (error) {
        setMsg(error.message);
      } finally {
        setLoading(false);
      }
    };

    if (teacher.Email) {
      fetchLectures();
    }
  }, [teacher]);

  const handleEdit = (lectureId) => {
    navigate(`/Edit-Lecture/${lectureId}`);
  };

  const handleDelete = async (lectureId) => {
    if (!window.confirm("Are you sure you want to delete this lecture?")) return;

    try {
      const response = await fetch(`https://edu-predict-backend.vercel.app/api/Teachers/Lecture/${lectureId}`, {
        method: "DELETE",
      });

      if (!response.ok) throw new Error("Failed to delete lecture");

      alert("Lecture deleted successfully!");
      setLectures(lectures.filter(lec => lec._id !== lectureId));
    } catch (error) {
      console.error("Error deleting lecture:", error);
      alert("Failed to delete lecture. Please try again.");
    }
  };

  const filteredLectures = lectures.filter(lec =>
    lec.Title.toLowerCase().includes(searchTerm.toLowerCase()) ||
    lec.Subject.toLowerCase().includes(searchTerm.toLowerCase()) ||
    lec.Category.toLowerCase().includes(searchTerm.toLowerCase())
  );

  // Pagination logic
  const totalPages = Math.ceil(filteredLectures.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const endIndex = startIndex + itemsPerPage;
  const currentLectures = filteredLectures.slice(startIndex, endIndex);

  const handlePageChange = (pageNumber) => {
    setCurrentPage(pageNumber);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Reset to page 1 when search term changes
  useEffect(() => {
    setCurrentPage(1);
  }, [searchTerm]);

  const getPageNumbers = () => {
    const pages = [];
    const maxVisible = 5;

    if (totalPages <= maxVisible) {
      for (let i = 1; i <= totalPages; i++) {
        pages.push(i);
      }
    } else {
      if (currentPage <= 3) {
        for (let i = 1; i <= 4; i++) pages.push(i);
        pages.push('...');
        pages.push(totalPages);
      } else if (currentPage >= totalPages - 2) {
        pages.push(1);
        pages.push('...');
        for (let i = totalPages - 3; i <= totalPages; i++) pages.push(i);
      } else {
        pages.push(1);
        pages.push('...');
        pages.push(currentPage - 1);
        pages.push(currentPage);
        pages.push(currentPage + 1);
        pages.push('...');
        pages.push(totalPages);
      }
    }
    return pages;
  };

  return (
    <div style={{ 
      minHeight: '100vh', 
      background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
      fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
      paddingBottom: '80px'
    }}>
      {/* Content */}
      <div style={{ padding: '50px 0' }}>
        <div style={{ maxWidth: '1400px', margin: '0 auto', padding: '0 30px' }}>
          {/* Header Card */}
          <div style={{
            background: 'rgba(255, 255, 255, 0.95)',
            borderRadius: '24px',
            padding: '40px 50px',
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
            
            <div style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              flexWrap: 'wrap',
              gap: '30px'
            }}>
              <div style={{ flex: 1, minWidth: '250px' }}>
                <h1 style={{
                  fontSize: '36px',
                  fontWeight: '800',
                  color: '#1a2332',
                  margin: '0 0 8px 0',
                  letterSpacing: '-1px'
                }}>
                  My Lectures
                </h1>
                <p style={{
                  fontSize: '16px',
                  color: '#6b7280',
                  margin: 0,
                  fontWeight: '500'
                }}>
                  Manage and view all your lecture content • Total Lectures: <span style={{
                                            fontWeight: '700',
                                            color: '#667eea'
                                        }}>{filteredLectures.length}</span>
                </p>
              </div>

              {/* Search Box */}
              <div style={{ flex: 1, maxWidth: '400px', minWidth: '280px' }}>
                <div style={{ position: 'relative' }}>
                  <input
                    type="text"
                    placeholder="Search lectures..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    style={{
                      width: '100%',
                      padding: '14px 20px 14px 48px',
                      border: '2px solid #e5e7eb',
                      borderRadius: '16px',
                      fontSize: '15px',
                      outline: 'none',
                      transition: 'all 0.3s',
                      backgroundColor: '#f9fafb',
                      fontWeight: '500'
                    }}
                    onFocus={(e) => {
                      e.target.style.borderColor = '#667eea';
                      e.target.style.backgroundColor = '#fff';
                      e.target.style.boxShadow = '0 4px 20px rgba(102, 126, 234, 0.15)';
                    }}
                    onBlur={(e) => {
                      e.target.style.borderColor = '#e5e7eb';
                      e.target.style.backgroundColor = '#f9fafb';
                      e.target.style.boxShadow = 'none';
                    }}
                  />
                  <div style={{
                    position: 'absolute',
                    left: '18px',
                    top: '50%',
                    transform: 'translateY(-50%)',
                    fontSize: '20px',
                    color: '#9ca3af'
                  }}>
                    🔍
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Loading State */}
          {loading ? (
            <div style={{
              textAlign: 'center',
              padding: '100px 40px',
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
                Loading your lectures...
              </p>
            </div>
          ) : msg ? (
            <div style={{
              textAlign: 'center',
              padding: '100px 40px',
              background: 'rgba(255, 255, 255, 0.95)',
              borderRadius: '24px',
              boxShadow: '0 20px 60px rgba(0, 0, 0, 0.15)'
            }}>
              <div style={{ fontSize: '64px', marginBottom: '20px' }}>❌</div>
              <h3 style={{ color: '#ef4444', fontSize: '28px', fontWeight: '700', marginBottom: '12px' }}>
                Error Loading Lectures
              </h3>
              <p style={{ color: '#6b7280', fontSize: '16px' }}>{msg}</p>
            </div>
          ) : filteredLectures.length === 0 ? (
            <div style={{
              textAlign: 'center',
              padding: '100px 40px',
              background: 'rgba(255, 255, 255, 0.95)',
              borderRadius: '24px',
              boxShadow: '0 20px 60px rgba(0, 0, 0, 0.15)'
            }}>
              <div style={{ fontSize: '64px', marginBottom: '20px' }}>📚</div>
              <h3 style={{ color: '#1a2332', fontSize: '28px', fontWeight: '700', marginBottom: '12px' }}>
                No Lectures Found
              </h3>
              <p style={{ color: '#6b7280', fontSize: '16px', marginBottom: '30px' }}>
                {searchTerm ? 'Try adjusting your search terms' : 'You don\'t have any lectures yet'}
              </p>
              {!searchTerm && (
                <button
                  onClick={() => navigate('/Add-Lecture')}
                  style={{
                    display: 'inline-block',
                    padding: '14px 32px',
                    background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                    color: '#fff',
                    border: 'none',
                    borderRadius: '14px',
                    fontSize: '15px',
                    fontWeight: '700',
                    cursor: 'pointer',
                    boxShadow: '0 4px 12px rgba(102, 126, 234, 0.3)',
                    transition: 'all 0.3s'
                  }}
                >
                  ➕ Add First Lecture
                </button>
              )}
            </div>
          ) : (
            <>
              <div style={{
                background: 'rgba(255, 255, 255, 0.95)',
                borderRadius: '24px',
                boxShadow: '0 20px 60px rgba(0, 0, 0, 0.15)',
                overflow: 'hidden',
                marginBottom: '30px'
              }}>
                <div style={{ overflowX: 'auto' }}>
                  <table style={{
                    width: '100%',
                    borderCollapse: 'separate',
                    borderSpacing: 0
                  }}>
                    <thead>
                      <tr style={{
                        background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)'
                      }}>
                        <th style={{
                          padding: '20px 24px',
                          textAlign: 'left',
                          fontWeight: '700',
                          fontSize: '13px',
                          letterSpacing: '1px',
                          textTransform: 'uppercase',
                          color: '#fff'
                        }}>#</th>
                        <th style={{
                          padding: '20px 24px',
                          textAlign: 'left',
                          fontWeight: '700',
                          fontSize: '13px',
                          letterSpacing: '1px',
                          textTransform: 'uppercase',
                          color: '#fff'
                        }}>Lecture Title</th>
                        <th style={{
                          padding: '20px 24px',
                          textAlign: 'left',
                          fontWeight: '700',
                          fontSize: '13px',
                          letterSpacing: '1px',
                          textTransform: 'uppercase',
                          color: '#fff'
                        }}>Subject</th>
                        <th style={{
                          padding: '20px 24px',
                          textAlign: 'left',
                          fontWeight: '700',
                          fontSize: '13px',
                          letterSpacing: '1px',
                          textTransform: 'uppercase',
                          color: '#fff'
                        }}>Teacher Name</th>
                        <th style={{
                          padding: '20px 24px',
                          textAlign: 'left',
                          fontWeight: '700',
                          fontSize: '13px',
                          letterSpacing: '1px',
                          textTransform: 'uppercase',
                          color: '#fff'
                        }}>Cousre</th>
                        <th style={{
                          padding: '20px 24px',
                          textAlign: 'center',
                          fontWeight: '700',
                          fontSize: '13px',
                          letterSpacing: '1px',
                          textTransform: 'uppercase',
                          color: '#fff'
                        }}>Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {currentLectures.map((lecture, index) => (
                        <tr key={lecture._id} style={{
                          borderBottom: '1px solid #f0f4f8',
                          transition: 'all 0.3s'
                        }}
                        onMouseOver={(e) => {
                          e.currentTarget.style.background = '#f9fafb';
                        }}
                        onMouseOut={(e) => {
                          e.currentTarget.style.background = 'transparent';
                        }}>
                          <td style={{
                            padding: '24px',
                            fontSize: '16px',
                            fontWeight: '700',
                            color: '#667eea'
                          }}>
                            {startIndex + index + 1}
                          </td>
                          <td style={{
                            padding: '24px',
                            fontSize: '16px',
                            fontWeight: '700',
                            color: '#1a2332'
                          }}>
                            {lecture.Title.split(' ').slice(0, 4).join(' ')}
                            {lecture.Title.split(' ').length > 4 ? '...' : ''}
                          </td>
                          <td style={{
                            padding: '24px',
                            fontSize: '14px'
                          }}>
                            <span style={{
                              display: 'inline-block',
                              padding: '8px 16px',
                              background: 'linear-gradient(135deg, #f0f3ff 0%, #e5e7ff 100%)',
                              borderRadius: '10px',
                              fontSize: '13px',
                              fontWeight: '700',
                              color: '#667eea'
                            }}>
                              {lecture.Subject}
                            </span>
                          </td>
                          <td style={{
                            padding: '24px',
                            fontSize: '14px',
                            color: '#6b7280',
                            fontWeight: '500'
                          }}>
                            {lecture.Teacher_Name}
                          </td>
                             <td style={{
                            padding: '24px',
                            fontSize: '14px',

                          }}>
                            <span style={{
                              display: 'inline-block',
                              padding: '8px 16px',
                              background: 'linear-gradient(135deg, #fef3c7 0%, #fde68a 100%)',
                              borderRadius: '10px',
                              fontSize: '13px',
                              fontWeight: '700',
                              color: '#92400e'
                            }}>
                              {lecture.Category}
                            </span>
                          </td>
                          <td style={{
                            padding: '24px',
                            textAlign: 'center'
                          }}>
                            <div style={{ display: 'flex', gap: '8px', justifyContent: 'center', flexWrap: 'wrap' }}>
                              <a
                                onClick={() => navigate(`/Leacture-Details/${lecture._id}`)}
                            style={{
                                display: 'inline-block',
                                padding: '10px 20px',
                                background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                                color: '#fff',
                                borderRadius: '10px',
                                fontSize: '13px',
                                fontWeight: '700',
                                textDecoration: 'none',
                                transition: 'all 0.3s',
                                textTransform: 'uppercase',
                                letterSpacing: '0.5px'
                              }}
                                onMouseOver={(e) => {
                                e.target.style.transform = 'translateY(-2px)';
                                e.target.style.boxShadow = '0 4px 12px rgba(102, 126, 234, 0.3)';
                              }}
                              onMouseOut={(e) => {
                                e.target.style.transform = 'translateY(0)';
                                e.target.style.boxShadow = 'none';
                              }}
                              >
                                View
                              </a>
                             
                            
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>

              {/* Pagination */}
              {totalPages > 1 && (
                <div style={{
                  background: 'rgba(255, 255, 255, 0.95)',
                  borderRadius: '24px',
                  padding: '30px',
                  boxShadow: '0 20px 60px rgba(0, 0, 0, 0.15)',
                  display: 'flex',
                  justifyContent: 'center',
                  alignItems: 'center',
                  gap: '12px',
                  flexWrap: 'wrap'
                }}>
                  {/* Previous Button */}
                  <button
                    onClick={() => handlePageChange(currentPage - 1)}
                    disabled={currentPage === 1}
                    style={{
                      padding: '12px 20px',
                      border: '2px solid #e5e7eb',
                      borderRadius: '12px',
                      background: currentPage === 1 ? '#f9fafb' : '#fff',
                      color: currentPage === 1 ? '#9ca3af' : '#1a2332',
                      fontSize: '14px',
                      fontWeight: '700',
                      cursor: currentPage === 1 ? 'not-allowed' : 'pointer',
                      transition: 'all 0.3s',
                      opacity: currentPage === 1 ? 0.5 : 1
                    }}
                    onMouseOver={(e) => {
                      if (currentPage !== 1) {
                        e.target.style.borderColor = '#667eea';
                        e.target.style.background = '#f0f3ff';
                      }
                    }}
                    onMouseOut={(e) => {
                      if (currentPage !== 1) {
                        e.target.style.borderColor = '#e5e7eb';
                        e.target.style.background = '#fff';
                      }
                    }}
                  >
                    ← Previous
                  </button>

                  {/* Page Numbers */}
                  {getPageNumbers().map((pageNum, idx) => (
                    pageNum === '...' ? (
                      <span
                        key={`ellipsis-${idx}`}
                        style={{
                          padding: '12px 16px',
                          color: '#9ca3af',
                          fontSize: '14px',
                          fontWeight: '700'
                        }}
                      >
                        ...
                      </span>
                    ) : (
                      <button
                        key={pageNum}
                        onClick={() => handlePageChange(pageNum)}
                        style={{
                          padding: '12px 18px',
                          border: currentPage === pageNum ? 'none' : '2px solid #e5e7eb',
                          borderRadius: '12px',
                          background: currentPage === pageNum 
                            ? 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)' 
                            : '#fff',
                          color: currentPage === pageNum ? '#fff' : '#1a2332',
                          fontSize: '14px',
                          fontWeight: '700',
                          cursor: 'pointer',
                          transition: 'all 0.3s',
                          minWidth: '48px',
                          boxShadow: currentPage === pageNum 
                            ? '0 4px 12px rgba(102, 126, 234, 0.3)' 
                            : 'none'
                        }}
                        onMouseOver={(e) => {
                          if (currentPage !== pageNum) {
                            e.target.style.borderColor = '#667eea';
                            e.target.style.background = '#f0f3ff';
                          }
                        }}
                        onMouseOut={(e) => {
                          if (currentPage !== pageNum) {
                            e.target.style.borderColor = '#e5e7eb';
                            e.target.style.background = '#fff';
                          }
                        }}
                      >
                        {pageNum}
                      </button>
                    )
                  ))}

                  {/* Next Button */}
                  <button
                    onClick={() => handlePageChange(currentPage + 1)}
                    disabled={currentPage === totalPages}
                    style={{
                      padding: '12px 20px',
                      border: '2px solid #e5e7eb',
                      borderRadius: '12px',
                      background: currentPage === totalPages ? '#f9fafb' : '#fff',
                      color: currentPage === totalPages ? '#9ca3af' : '#1a2332',
                      fontSize: '14px',
                      fontWeight: '700',
                      cursor: currentPage === totalPages ? 'not-allowed' : 'pointer',
                      transition: 'all 0.3s',
                      opacity: currentPage === totalPages ? 0.5 : 1
                    }}
                    onMouseOver={(e) => {
                      if (currentPage !== totalPages) {
                        e.target.style.borderColor = '#667eea';
                        e.target.style.background = '#f0f3ff';
                      }
                    }}
                    onMouseOut={(e) => {
                      if (currentPage !== totalPages) {
                        e.target.style.borderColor = '#e5e7eb';
                        e.target.style.background = '#fff';
                      }
                    }}
                  >
                    Next →
                  </button>
                </div>
              )}
            </>
          )}
        </div>
      </div>
    </div>
  );
};