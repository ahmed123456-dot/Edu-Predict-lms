

import axios from "axios";


import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router";

const StudentNotification = () => {
  const [notifications, setNotifications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [deletingId, setDeletingId] = useState(null);
  const navigate = useNavigate();

  // Pagination states
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState(10);

  const [user, setUser] = useState({
    id: "",
    name: "",
    email: "",
    role: "",
    category: "",
    age: "",
    status: "",
  });

  useEffect(() => {
    const id = sessionStorage.getItem("_id");
    const name = sessionStorage.getItem("name");
    const email = sessionStorage.getItem("email");
    const role = sessionStorage.getItem("role");
    const category = sessionStorage.getItem("category");
    const age = sessionStorage.getItem("age");
    const status = sessionStorage.getItem("status");

    if (!email) {
      navigate("/login");
    } else {
      setUser({ id, name, email, role, category, age, status });
    }
  }, [navigate]);

  useEffect(() => {
    const fetchNotifications = async () => {
      try {
        const res = await fetch("https://edu-predict-backend.vercel.app
/api/Notifications");
        const data = await res.json();
        let allNotifications = data.Notifications || [];

        // Filter notifications by user category
        const filtered = allNotifications.filter(
          (notif) => notif.category === user.category
        );

        // Sort descending by date
        filtered.sort(
          (a, b) => new Date(b.Current_Date) - new Date(a.Current_Date)
        );

        setNotifications(filtered);
      } catch (err) {
        console.error("Error fetching notifications:", err);
      } finally {
        setLoading(false);
      }
    };

    if (user.category) fetchNotifications();
  }, [user.category]);

  // Pagination calculations
  const totalPages = Math.ceil(notifications.length / itemsPerPage);
  const indexOfLastItem = currentPage * itemsPerPage;
  const indexOfFirstItem = indexOfLastItem - itemsPerPage;
  const currentNotifications = notifications.slice(indexOfFirstItem, indexOfLastItem);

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

  const handleDelete = async (id) => {
    setDeletingId(id);
    try {
      const res = await fetch(`https://edu-predict-backend.vercel.app
/api/Notifications/${id}`, {
        method: 'DELETE'
      });
      
      if (res.ok) {
        setNotifications((prev) => {
          const newNotifications = prev.filter((notif) => notif._id !== id);
          
          // Adjust current page if needed
          const newTotalPages = Math.ceil(newNotifications.length / itemsPerPage);
          if (currentPage > newTotalPages && newTotalPages > 0) {
            setCurrentPage(newTotalPages);
          }
          
          return newNotifications;
        });
      } else {
        throw new Error('Failed to delete');
      }
    } catch (err) {
      console.error("Error deleting notification:", err);
      alert("Failed to delete notification. Please try again.");
    } finally {
      setDeletingId(null);
    }
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    const now = new Date();
    const diffMs = now - date;
    const diffMins = Math.floor(diffMs / 60000);
    const diffHours = Math.floor(diffMs / 3600000);
    const diffDays = Math.floor(diffMs / 86400000);

    if (diffMins < 1) return "Just now";
    if (diffMins < 60) return `${diffMins} minute${diffMins > 1 ? 's' : ''} ago`;
    if (diffHours < 24) return `${diffHours} hour${diffHours > 1 ? 's' : ''} ago`;
    if (diffDays < 7) return `${diffDays} day${diffDays > 1 ? 's' : ''} ago`;
    
    return date.toLocaleDateString('en-US', { 
      month: 'short', 
      day: 'numeric', 
      year: date.getFullYear() !== now.getFullYear() ? 'numeric' : undefined 
    });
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
        <div style={{ maxWidth: '900px', margin: '0 auto', padding: '0 30px' }}>
          {/* Page Header */}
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
            
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '20px' }}>
              <div>
                <h1 style={{
                  fontSize: '36px',
                  fontWeight: '800',
                  margin: '0 0 8px 0',
                  color: '#1a2332',
                  letterSpacing: '-1px',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '12px'
                }}>
                  <span style={{ fontSize: '40px' }}>🔔</span>
                  Notifications
                </h1>
                <p style={{
                  fontSize: '16px',
                  color: '#6b7280',
                  margin: 0
                }}>
                   Stay updated with your learning activities
                </p>
              </div>
                {notifications.length > 0 && (
                <div style={{
                  padding: '12px 24px',
                  background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                  color: '#fff',
                  borderRadius: '16px',
                  fontSize: '18px',
                  fontWeight: '700',
                  boxShadow: '0 4px 12px rgba(102, 126, 234, 0.3)'
                }}>
                  {notifications.length}
                </div>
              )}
             
            </div>

            
          </div>

          {/* Loading State */}
          {loading && (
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
                Loading notifications...
              </p>
            </div>
          )}

          {/* Empty State */}
          {!loading && notifications.length === 0 && (
            <div style={{
              textAlign: 'center',
              padding: '100px 40px',
              background: 'rgba(255, 255, 255, 0.95)',
              borderRadius: '24px',
              boxShadow: '0 20px 60px rgba(0, 0, 0, 0.15)'
            }}>
              <div style={{ fontSize: '64px', marginBottom: '20px' }}>📭</div>
              <h3 style={{ color: '#1a2332', fontSize: '28px', fontWeight: '700', marginBottom: '12px' }}>
                No Notifications Yet
              </h3>
              <p style={{ color: '#6b7280', fontSize: '16px', margin: 0 }}>
                You'll receive updates here when there are important announcements
              </p>
            </div>
          )}

          {/* Notifications List */}
          {!loading && notifications.length > 0 && (
            <>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '16px', marginBottom: '30px' }}>
                {currentNotifications.map((notif) => (
                  <div
                    key={notif._id}
                    style={{
                      background: 'rgba(255, 255, 255, 0.95)',
                      borderRadius: '20px',
                      padding: '24px 30px',
                      boxShadow: '0 10px 30px rgba(0, 0, 0, 0.1)',
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                      gap: '20px',
                      transition: 'all 0.3s',
                      border: '2px solid transparent'
                    }}
                    onMouseOver={(e) => {
                      e.currentTarget.style.transform = 'translateY(-2px)';
                      e.currentTarget.style.boxShadow = '0 12px 40px rgba(0, 0, 0, 0.15)';
                      e.currentTarget.style.borderColor = '#667eea';
                    }}
                    onMouseOut={(e) => {
                      e.currentTarget.style.transform = 'translateY(0)';
                      e.currentTarget.style.boxShadow = '0 10px 30px rgba(0, 0, 0, 0.1)';
                      e.currentTarget.style.borderColor = 'transparent';
                    }}
                  >
                    <div style={{ display: 'flex', alignItems: 'flex-start', gap: '16px', flex: 1 }}>
                      <div style={{
                        width: '48px',
                        height: '48px',
                        background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                        borderRadius: '14px',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        fontSize: '24px',
                        flexShrink: 0,
                        boxShadow: '0 4px 12px rgba(102, 126, 234, 0.3)'
                      }}>
                        ✓
                      </div>
                      <div style={{ flex: 1 }}>
                        <p style={{
                          margin: '0 0 8px 0',
                          fontSize: '16px',
                          fontWeight: '600',
                          color: '#1a2332',
                          lineHeight: '1.5'
                        }}>
                          {notif.message}
                        </p>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '12px', flexWrap: 'wrap' }}>
                          <span style={{
                            fontSize: '13px',
                            color: '#6b7280',
                            fontWeight: '500',
                            display: 'flex',
                            alignItems: 'center',
                            gap: '6px'
                          }}>
                            <span style={{ fontSize: '14px' }}>🕐</span>
                            {formatDate(notif.Current_Date)}
                          </span>
                          {notif.category && (
                            <span style={{
                              padding: '4px 12px',
                              background: '#f3f4f6',
                              color: '#4b5563',
                              borderRadius: '8px',
                              fontSize: '12px',
                              fontWeight: '600',
                              textTransform: 'uppercase',
                              letterSpacing: '0.5px'
                            }}>
                              {notif.category}
                            </span>
                          )}
                        </div>
                      </div>
                    </div>
                    <button
                      onClick={() => handleDelete(notif._id)}
                      disabled={deletingId === notif._id}
                      style={{
                        background: deletingId === notif._id 
                          ? '#9ca3af' 
                          : 'linear-gradient(135deg, #ef4444 0%, #dc2626 100%)',
                        color: '#fff',
                        border: 'none',
                        borderRadius: '50%',
                        width: '40px',
                        height: '40px',
                        cursor: deletingId === notif._id ? 'not-allowed' : 'pointer',
                        fontSize: '24px',
                        fontWeight: '400',
                        transition: 'all 0.3s',
                        boxShadow: '0 4px 12px rgba(239, 68, 68, 0.3)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        flexShrink: 0,
                        lineHeight: '1'
                      }}
                      onMouseOver={(e) => {
                        if (deletingId !== notif._id) {
                          e.currentTarget.style.transform = 'scale(1.1) rotate(90deg)';
                          e.currentTarget.style.boxShadow = '0 6px 16px rgba(239, 68, 68, 0.4)';
                        }
                      }}
                      onMouseOut={(e) => {
                        if (deletingId !== notif._id) {
                          e.currentTarget.style.transform = 'scale(1) rotate(0deg)';
                          e.currentTarget.style.boxShadow = '0 4px 12px rgba(239, 68, 68, 0.3)';
                        }
                      }}
                      title={deletingId === notif._id ? 'Deleting...' : 'Delete notification'}
                    >
                      ×
                    </button>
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

export default StudentNotification;