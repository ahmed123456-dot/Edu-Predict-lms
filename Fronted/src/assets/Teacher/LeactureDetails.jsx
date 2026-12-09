import React, { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router';

export const LeactureDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [lecture, setLecture] = useState(null);
  const [loading, setLoading] = useState(true);
  const [msg, setMsg] = useState('');

  useEffect(() => {
    const fetchLecture = async () => {
      try {
        const res = await fetch(`https://edu-predict-backend.vercel.app/api/Teachers/Leacture/${id}`);
        if (!res.ok) throw new Error('Lecture not found');
        const data = await res.json();
        setLecture(data.lecture || null);
      } catch (err) {
        console.error(err);
        setMsg('Failed to load lecture data');
      } finally {
        setLoading(false);
      }
    };

    fetchLecture();
  }, [id]);

  const handleDelete = async () => {
    if (!lecture?._id) return;

    const confirmed = window.confirm('Are you sure you want to delete this lecture?');
    if (!confirmed) return;

    try {
      const res = await fetch(`https://edu-predict-backend.vercel.app/api/Teachers/Lecture/${lecture._id}`, {
        method: 'DELETE',
      });
      if (!res.ok) throw new Error('Failed to delete lecture');
      alert('Lecture deleted successfully');
      navigate('/Teacher-Leacture');
    } catch (error) {
      alert(error.message);
      console.error(error);
    }
  };

  const getEmbedUrl = (url) => {
    if (!url) return null;
    if (url.includes("embed")) return url;
    const youtubeRegex = /(?:youtube\.com\/watch\?v=|youtu\.be\/)([^&\s]+)/;
    const match = url.match(youtubeRegex);
    if (match && match[1]) return `https://www.youtube.com/embed/${match[1]}`;
    return url;
  };

  return (
    <div style={{
      minHeight: '100vh',
      background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
      fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif',
      paddingBottom: '80px'
    }}>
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
                  Lecture Details
                </h1>
                <p style={{
                  fontSize: '16px',
                  color: '#6b7280',
                  margin: 0,
                  fontWeight: '500'
                }}>
                  View and manage lecture information
                </p>
              </div>
            </div>
          </div>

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
                Loading lecture details...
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
                Error Loading Lecture
              </h3>
              <p style={{ color: '#6b7280', fontSize: '16px' }}>{msg}</p>
              <button
                onClick={() => navigate('/Teacher-Leacture')}
                style={{
                  marginTop: '24px',
                  padding: '14px 32px',
                  background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                  color: '#fff',
                  border: 'none',
                  borderRadius: '12px',
                  fontSize: '16px',
                  fontWeight: '600',
                  cursor: 'pointer',
                  boxShadow: '0 6px 20px rgba(102, 126, 234, 0.4)',
                  transition: 'all 0.3s'
                }}
                onMouseOver={(e) => e.currentTarget.style.transform = 'translateY(-2px)'}
                onMouseOut={(e) => e.currentTarget.style.transform = 'translateY(0)'}
              >
                ← Back to Lectures
              </button>
            </div>
          ) : !lecture ? (
            <div style={{
              textAlign: 'center',
              padding: '100px 40px',
              background: 'rgba(255, 255, 255, 0.95)',
              borderRadius: '24px',
              boxShadow: '0 20px 60px rgba(0, 0, 0, 0.15)'
            }}>
              <div style={{ fontSize: '64px', marginBottom: '20px' }}>📭</div>
              <h3 style={{ color: '#1a2332', fontSize: '28px', fontWeight: '700', marginBottom: '12px' }}>
                No Lecture Found
              </h3>
              <p style={{ color: '#6b7280', fontSize: '16px' }}>
                The lecture you're looking for doesn't exist or has been removed.
              </p>
              <button
                onClick={() => navigate('/Teacher-Leacture')}
                style={{
                  marginTop: '24px',
                  padding: '14px 32px',
                  background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                  color: '#fff',
                  border: 'none',
                  borderRadius: '12px',
                  fontSize: '16px',
                  fontWeight: '600',
                  cursor: 'pointer',
                  boxShadow: '0 6px 20px rgba(102, 126, 234, 0.4)',
                  transition: 'all 0.3s'
                }}
                onMouseOver={(e) => e.currentTarget.style.transform = 'translateY(-2px)'}
                onMouseOut={(e) => e.currentTarget.style.transform = 'translateY(0)'}
              >
                ← Back to Lectures
              </button>
            </div>
          ) : (
            <>
              {/* Lecture Header Card */}
              <div style={{
                background: 'rgba(255, 255, 255, 0.95)',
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

                <div style={{ display: 'flex', alignItems: 'center', gap: '16px', marginBottom: '24px', flexWrap: 'wrap' }}>
                  <span style={{
                    padding: '10px 20px',
                    background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                    color: '#fff',
                    borderRadius: '12px',
                    fontSize: '14px',
                    fontWeight: '700',
                    textTransform: 'uppercase',
                    letterSpacing: '1px',
                    boxShadow: '0 4px 12px rgba(102, 126, 234, 0.3)'
                  }}>
                    {lecture.Category || 'General'}
                  </span>
                  <span style={{
                    padding: '10px 20px',
                    background: '#f3f4f6',
                    color: '#4b5563',
                    borderRadius: '12px',
                    fontSize: '14px',
                    fontWeight: '700',
                    textTransform: 'uppercase',
                    letterSpacing: '1px'
                  }}>
                    {lecture.Subject}
                  </span>
                </div>

                <h1 style={{
                  fontSize: '42px',
                  fontWeight: '800',
                  margin: '0 0 16px 0',
                  color: '#1a2332',
                  lineHeight: '1.2',
                  letterSpacing: '-1px'
                }}>
                  {lecture.Title}
                </h1>

                <p style={{
                  fontSize: '18px',
                  color: '#6b7280',
                  margin: 0,
                  lineHeight: '1.7'
                }}>
                  {lecture.Description || 'No description available for this lecture.'}
                </p>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '30px' }}>
                {/* Video Section */}
                <div style={{
                  background: 'rgba(255, 255, 255, 0.95)',
                  borderRadius: '24px',
                  padding: '30px',
                  boxShadow: '0 20px 60px rgba(0, 0, 0, 0.15)'
                }}>
                  <div style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    marginBottom: '24px'
                  }}>
                    <h2 style={{
                      fontSize: '24px',
                      fontWeight: '700',
                      color: '#1a2332',
                      margin: 0,
                      display: 'flex',
                      alignItems: 'center',
                      gap: '12px'
                    }}>
                    
                      Lecture Video
                    </h2>
                  </div>

                  {lecture.Link ? (
                    <>
                      <div style={{
                        position: 'relative',
                        paddingBottom: '56.25%',
                        height: 0,
                        overflow: 'hidden',
                        borderRadius: '16px',
                        boxShadow: '0 10px 30px rgba(0, 0, 0, 0.2)',
                        background: '#000'
                      }}>
                        <iframe
                          src={getEmbedUrl(lecture.Link)}
                          style={{
                            position: 'absolute',
                            top: 0,
                            left: 0,
                            width: '100%',
                            height: '100%',
                            border: 'none',
                            borderRadius: '16px'
                          }}
                          title={lecture.Title}
                          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                          allowFullScreen
                        ></iframe>
                      </div>

                      <div style={{
                        marginTop: '20px',
                        padding: '20px',
                        background: '#f9fafb',
                        borderRadius: '16px',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        gap: '16px',
                        flexWrap: 'wrap'
                      }}>
                        <span style={{
                          fontSize: '14px',
                          color: '#6b7280',
                          flex: 1
                        }}>
                          💡 Having trouble? Try opening in a new tab
                        </span>
                        <a
                          href={lecture.Link}
                          target="_blank"
                          rel="noreferrer"
                          style={{
                            padding: '10px 20px',
                            background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                            color: '#fff',
                            textDecoration: 'none',
                            borderRadius: '10px',
                            fontSize: '14px',
                            fontWeight: '600',
                            boxShadow: '0 4px 12px rgba(102, 126, 234, 0.3)',
                            transition: 'all 0.3s',
                            whiteSpace: 'nowrap'
                          }}
                          onMouseOver={(e) => {
                            e.currentTarget.style.transform = 'translateY(-2px)';
                            e.currentTarget.style.boxShadow = '0 6px 16px rgba(102, 126, 234, 0.4)';
                          }}
                          onMouseOut={(e) => {
                            e.currentTarget.style.transform = 'translateY(0)';
                            e.currentTarget.style.boxShadow = '0 4px 12px rgba(102, 126, 234, 0.3)';
                          }}
                        >
                          Open in New Tab ↗
                        </a>
                      </div>
                    </>
                  ) : (
                    <div style={{
                      padding: '80px 40px',
                      textAlign: 'center',
                      background: '#f9fafb',
                      borderRadius: '16px',
                      border: '2px dashed #e5e7eb'
                    }}>
                      <div style={{ fontSize: '48px', marginBottom: '16px' }}>🎬</div>
                      <p style={{ color: '#6b7280', fontSize: '16px', margin: 0, fontWeight: '500' }}>
                        No video link available for this lecture
                      </p>
                    </div>
                  )}
                </div>

                {/* Sidebar */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: '30px' }}>
                  {/* Teacher Information */}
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
                      margin: '0 0 24px 0',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '10px'
                    }}>
                    
                      Teacher Info
                    </h3>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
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
                          Name
                        </p>
                        <p style={{
                          fontSize: '16px',
                          color: '#1a2332',
                          margin: 0,
                          fontWeight: '600'
                        }}>
                          {lecture.Teacher_Name}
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
                          Email
                        </p>
                        <p style={{
                          fontSize: '14px',
                          color: '#1a2332',
                          margin: 0,
                          fontWeight: '600',
                          wordBreak: 'break-word'
                        }}>
                          {lecture.Teacher_Email}
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Lecture Details */}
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
                      margin: '0 0 24px 0',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '10px'
                    }}>
                     
                      Details
                    </h3>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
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
                          Subject
                        </p>
                        <p style={{
                          fontSize: '16px',
                          color: '#1a2332',
                          margin: 0,
                          fontWeight: '600'
                        }}>
                          {lecture.Subject}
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
                          Category
                        </p>
                        <p style={{
                          fontSize: '16px',
                          color: '#1a2332',
                          margin: 0,
                          fontWeight: '600'
                        }}>
                          {lecture.Category || 'N/A'}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div style={{
                marginTop: '30px',
                background: 'rgba(255, 255, 255, 0.95)',
                borderRadius: '24px',
                padding: '40px',
                boxShadow: '0 20px 60px rgba(0, 0, 0, 0.15)',
                display: 'flex',
                gap: '16px',
                justifyContent: 'center',
                flexWrap: 'wrap'
              }}>
                <button
                  onClick={() => navigate(`/Edit-Leacture/${lecture._id}`)}
                  style={{
                    padding: '16px 32px',
                    background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                    color: '#fff',
                    border: 'none',
                    borderRadius: '14px',
                    fontSize: '16px',
                    fontWeight: '700',
                    cursor: 'pointer',
                    boxShadow: '0 4px 12px rgba(102, 126, 234, 0.3)',
                    transition: 'all 0.3s',
                    minWidth: '180px'
                  }}
                  onMouseOver={(e) => {
                    e.target.style.transform = 'translateY(-2px)';
                    e.target.style.boxShadow = '0 8px 24px rgba(102, 126, 234, 0.4)';
                  }}
                  onMouseOut={(e) => {
                    e.target.style.transform = 'translateY(0)';
                    e.target.style.boxShadow = '0 4px 12px rgba(102, 126, 234, 0.3)';
                  }}
                >
                  Edit Lecture
                </button>

                <button
                  onClick={handleDelete}
                  style={{
                    padding: '16px 32px',
                    background: 'linear-gradient(135deg, #ef4444 0%, #dc2626 100%)',
                    color: '#fff',
                    border: 'none',
                    borderRadius: '14px',
                    fontSize: '16px',
                    fontWeight: '700',
                    cursor: 'pointer',
                    boxShadow: '0 4px 12px rgba(239, 68, 68, 0.3)',
                    transition: 'all 0.3s',
                    minWidth: '180px'
                  }}
                  onMouseOver={(e) => {
                    e.target.style.transform = 'translateY(-2px)';
                    e.target.style.boxShadow = '0 8px 24px rgba(239, 68, 68, 0.4)';
                  }}
                  onMouseOut={(e) => {
                    e.target.style.transform = 'translateY(0)';
                    e.target.style.boxShadow = '0 4px 12px rgba(239, 68, 68, 0.3)';
                  }}
                >
                  Delete Lecture
                </button>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
};