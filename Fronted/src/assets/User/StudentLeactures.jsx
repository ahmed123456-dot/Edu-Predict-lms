import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router";

export const StudentLeacture = () => {
  const navigate = useNavigate();
  const [user, setUser] = useState({
    name: '',
    email: '',
    role: '',
    category: '',
    age: '',
    status: ''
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
      setUser({ name, email, role, category, age, status });
    }
  }, [navigate]);

  const [lectures, setLectures] = useState([]);
  const [loading, setLoading] = useState(true);
  const [msg, setMsg] = useState("");
  const [searchTerm, setSearchTerm] = useState("");
  
  // Pagination states
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState(6);

  useEffect(() => {
    const fetchLectures = async () => {
      try {
        const response = await fetch("https://edu-predict-backend.vercel.app/api/Teachers/Leacture/");
        if (!response.ok) {
          throw new Error("Failed to fetch lectures");
        }

        const data = await response.json();

        const filteredLectures = data.Lectures.filter(
          (lec) => lec.Category === user.category 
        );

        setLectures(filteredLectures);
      } catch (error) {
        setMsg(error.message);
      } finally {
        setLoading(false);
      }
    };

    if (user.email) {
      fetchLectures();
    }
  }, [user]);

  const filteredLectures = lectures.filter(lec =>
    lec.Title.toLowerCase().includes(searchTerm.toLowerCase()) ||
    lec.Subject.toLowerCase().includes(searchTerm.toLowerCase()) ||
    lec.Category.toLowerCase().includes(searchTerm.toLowerCase())
  );

  // Pagination calculations
  const totalPages = Math.ceil(filteredLectures.length / itemsPerPage);
  const indexOfLastItem = currentPage * itemsPerPage;
  const indexOfFirstItem = indexOfLastItem - itemsPerPage;
  const currentLectures = filteredLectures.slice(indexOfFirstItem, indexOfLastItem);

  // Reset to page 1 when search term changes
  useEffect(() => {
    setCurrentPage(1);
  }, [searchTerm]);

  const handlePageChange = (pageNumber) => {
    setCurrentPage(pageNumber);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleItemsPerPageChange = (e) => {
    setItemsPerPage(Number(e.target.value));
    setCurrentPage(1);
  };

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
      fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif',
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
                  Available Lectures
                </h1>
                <p style={{
                  fontSize: '16px',
                  color: '#6b7280',
                  margin: 0,
                  fontWeight: '500'
                }}>
                  Browse and watch lectures from your course • Total Lectures: <span style={{
                                            fontWeight: '700',
                                            color: '#667eea'
                                        }}>{currentLectures.length}</span>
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
                Loading lectures...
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
              <div style={{ fontSize: '64px', marginBottom: '20px' }}>⚠️</div>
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
              <p style={{ color: '#6b7280', fontSize: '16px' }}>
                {searchTerm ? 'Try adjusting your search terms' : 'No lectures are available for your category yet'}
              </p>
            </div>
          ) : (
            <>
              {/* Lectures Grid */}
              <div style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fill, minmax(350px, 1fr))',
                gap: '30px',
                marginBottom: '40px'
              }}>
                {currentLectures.map((lecture, index) => (
                  <div
                    key={lecture._id}
                    style={{
                      background: 'rgba(255, 255, 255, 0.95)',
                      borderRadius: '24px',
                      overflow: 'hidden',
                      boxShadow: '0 10px 30px rgba(0, 0, 0, 0.1)',
                      transition: 'all 0.3s',
                      cursor: 'pointer',
                      position: 'relative'
                    }}
                    onMouseOver={(e) => {
                      e.currentTarget.style.transform = 'translateY(-8px)';
                      e.currentTarget.style.boxShadow = '0 20px 50px rgba(0, 0, 0, 0.15)';
                    }}
                    onMouseOut={(e) => {
                      e.currentTarget.style.transform = 'translateY(0)';
                      e.currentTarget.style.boxShadow = '0 10px 30px rgba(0, 0, 0, 0.1)';
                    }}
                    onClick={() => navigate(`/Student-Leactures-Details/${lecture._id}`)}
                  >
                    {/* Card Header with Gradient */}
                    <div style={{
                      background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                      padding: '30px 30px 80px 30px',
                      position: 'relative'
                    }}>
                      <div style={{
                        position: 'absolute',
                        top: '20px',
                        right: '20px',
                        background: 'rgba(255, 255, 255, 0.2)',
                        padding: '8px 16px',
                        borderRadius: '12px',
                        fontSize: '13px',
                        fontWeight: '700',
                        color: '#fff',
                        backdropFilter: 'blur(10px)'
                      }}>
                        #{indexOfFirstItem + index + 1}
                      </div>
                      
                      <h3 style={{
                        fontSize: '22px',
                        fontWeight: '700',
                        color: '#fff',
                        margin: '0 0 12px 0',
                        lineHeight: '1.3'
                      }}>
                        {lecture.Title}
                      </h3>
                      
                      <div style={{
                        display: 'flex',
                        gap: '8px',
                        flexWrap: 'wrap'
                      }}>
                        <span style={{
                          padding: '6px 14px',
                          background: 'rgba(255, 255, 255, 0.25)',
                          borderRadius: '8px',
                          fontSize: '13px',
                          fontWeight: '600',
                          color: '#fff',
                          backdropFilter: 'blur(10px)'
                        }}>
                          {lecture.Subject}
                        </span>
                        <span style={{
                          padding: '6px 14px',
                          background: 'rgba(255, 255, 255, 0.25)',
                          borderRadius: '8px',
                          fontSize: '13px',
                          fontWeight: '600',
                          color: '#fff',
                          backdropFilter: 'blur(10px)'
                        }}>
                          {lecture.Category}
                        </span>
                      </div>
                    </div>

                    {/* Card Body */}
                    <div style={{
                      padding: '24px 30px 30px 30px',
                      marginTop: '-50px',
                      position: 'relative'
                    }}>
                      {/* Teacher Info Card */}
                      <div style={{
                        background: '#fff',
                        borderRadius: '16px',
                        padding: '20px',
                        boxShadow: '0 4px 20px rgba(0, 0, 0, 0.08)',
                        marginBottom: '20px'
                      }}>
                        <div style={{
                          display: 'flex',
                          alignItems: 'center',
                          gap: '12px',
                          marginBottom: '12px'
                        }}>
                          <div style={{
                            width: '40px',
                            height: '40px',
                            background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                            borderRadius: '12px',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            fontSize: '20px'
                          }}>
                            👨‍🏫
                          </div>
                          <div style={{ flex: 1 }}>
                            <p style={{
                              margin: '0 0 2px 0',
                              fontSize: '12px',
                              color: '#9ca3af',
                              fontWeight: '600',
                              textTransform: 'uppercase',
                              letterSpacing: '0.5px'
                            }}>
                              Instructor
                            </p>
                            <p style={{
                              margin: 0,
                              fontSize: '15px',
                              color: '#1a2332',
                              fontWeight: '600'
                            }}>
                              {lecture.Teacher_Name || 'Not specified'}
                            </p>
                          </div>
                        </div>
                        
                        {lecture.Teacher_Email && (
                          <div style={{
                            padding: '10px 12px',
                            background: '#f9fafb',
                            borderRadius: '10px',
                            display: 'flex',
                            alignItems: 'center',
                            gap: '8px'
                          }}>
                            <span style={{ fontSize: '16px' }}>📧</span>
                            <p style={{
                              margin: 0,
                              fontSize: '13px',
                              color: '#6b7280',
                              fontWeight: '500',
                              wordBreak: 'break-word'
                            }}>
                              {lecture.Teacher_Email}
                            </p>
                          </div>
                        )}
                      </div>

                      {/* Description */}
                      {lecture.Description && (
                        <p style={{
                          fontSize: '14px',
                          color: '#6b7280',
                          lineHeight: '1.6',
                          margin: '0 0 20px 0',
                          display: '-webkit-box',
                          WebkitLineClamp: '3',
                          WebkitBoxOrient: 'vertical',
                          overflow: 'hidden'
                        }}>
                          {lecture.Description}
                        </p>
                      )}

                      {/* View Button */}
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          navigate(`/Student-Leactures-Details/${lecture._id}`);
                        }}
                        style={{
                          width: '100%',
                          padding: '14px 24px',
                          background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                          color: '#fff',
                          border: 'none',
                          borderRadius: '12px',
                          fontSize: '15px',
                          fontWeight: '700',
                          cursor: 'pointer',
                          transition: 'all 0.3s',
                          textTransform: 'uppercase',
                          letterSpacing: '0.5px',
                          boxShadow: '0 4px 12px rgba(102, 126, 234, 0.3)'
                        }}
                        onMouseOver={(e) => {
                          e.target.style.transform = 'translateY(-2px)';
                          e.target.style.boxShadow = '0 8px 20px rgba(102, 126, 234, 0.4)';
                        }}
                        onMouseOut={(e) => {
                          e.target.style.transform = 'translateY(0)';
                          e.target.style.boxShadow = '0 4px 12px rgba(102, 126, 234, 0.3)';
                        }}
                      >
                        View Lecture →
                      </button>
                    </div>
                  </div>
                ))}
              </div>

              {/* Pagination Controls */}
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