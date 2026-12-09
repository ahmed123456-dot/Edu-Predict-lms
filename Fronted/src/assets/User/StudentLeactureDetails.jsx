import axios from "axios";
import React, { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router";

export const StudentLeactureDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [lecture, setLecture] = useState(null);
  const [loading, setLoading] = useState(true);
  const [msg, setMsg] = useState("");
  const [done, setDone] = useState(false);
  const [doneLectureId, setDoneLectureId] = useState(null);
  const [loadingDone, setLoadingDone] = useState(false);

  const [user, setUser] = useState({
    id: "",
    name: "",
    email: "",
    role: "",
    category: "",
    age: "",
    status: "",
  });

  // --------------------------
  // Load user from session
  // --------------------------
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

  // --------------------------
  // Fetch lecture details
  // --------------------------
  useEffect(() => {
    const fetchLecture = async () => {
      try {
        const res = await fetch(
          `https://edu-predict-backend.vercel.app/api/Teachers/Leacture/${id}`
        );
        if (!res.ok) throw new Error("Lecture not found");
        const data = await res.json();
        setLecture(data.lecture || data); // adjust based on your backend
      } catch (err) {
        console.error(err);
        setMsg("Failed to load lecture data");
      } finally {
        setLoading(false);
      }
    };

    fetchLecture();
  }, [id]);

  // --------------------------
  // Check if lecture already completed
  // --------------------------
  // ---------------------------
// useEffect to check completion
// ---------------------------
useEffect(() => {
  const checkCompleted = async () => {
    // Skip if lecture or user not loaded yet
    if (!lecture || !user?.id) return;

    try {
      // Fetch all completions
      const res = await fetch(`https://edu-predict-backend.vercel.app/api/Teachers/Leacture/complete/`);
      if (!res.ok) {
        console.error("Failed to fetch completion status");
        return;
      }

      const data = await res.json();
      console.log(data)
      console.log("All completions fetched:", data);

      // Find if this user already completed this lecture
      const completion = data.Completed?.find(
        (c) =>
          String(c.User_ID) === String(user.id) &&
          String(c.Lecture_ID) === String(lecture._id)
      );

      if (completion) {
        setDone(true);
        setDoneLectureId(completion._id);
        console.log("Lecture already completed:", completion);
      } else {
        console.log("No completion found for this lecture and user");
      }
    } catch (error) {
      console.error("Error checking completion:", error);
    }
  };

  checkCompleted();
}, [lecture, user?.id]);

  // --------------------------
  // Handle mark as complete
  // --------------------------
  const handleDone = async () => {
    if (!lecture || done) return;
    setLoadingDone(true);

    try {
      const bodyData = {
        User_ID: user.id,
        User_Name: user.name,
        Teacher_ID: lecture.Teacher_ID,
        Lecture_ID: lecture._id,
      };

      const res = await fetch(
        "https://edu-predict-backend.vercel.app/api/Teachers/Leacture/complete/",
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(bodyData),
        }
      );

      if (!res.ok) {
        const errData = await res.json();
        throw new Error(errData.detail || "Failed to complete lecture");
      }

      const data = await res.json();
      setDone(true);
      setDoneLectureId(data.completion._id); // store completion id

      // Send notification
      await axios.post("https://edu-predict-backend.vercel.app/api/Notification/", {
        user_id: user.id,
        category: user.category,
        teacher_id: lecture.Teacher_ID,
        message: `${user.name} completed ${lecture.Title} lecture successfully`,
      });

      alert(data.message || "Lecture completed successfully");
    } catch (error) {
      console.error(error);
      alert(error.message || "Something went wrong.");
    } finally {
      setLoadingDone(false);
    }
  };

  // --------------------------
  // Convert YouTube URL to embed
  // --------------------------
  const getEmbedUrl = (url) => {
    if (!url) return null;
    if (url.includes("embed")) return url;
    const youtubeRegex = /(?:youtube\.com\/watch\?v=|youtu\.be\/)([^&\s]+)/;
    const match = url.match(youtubeRegex);
    if (match && match[1]) return `https://www.youtube.com/embed/${match[1]}`;
    return url;
  };

  // --------------------------
  // Render
  // --------------------------
  if (loading) return <p>Loading lecture...</p>;
  if (msg) return <p>{msg}</p>;
  if (!lecture) return <p>No lecture found</p>;

  return (
    <div style={{
      minHeight: '100vh',
      background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
      fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif',
      paddingBottom: '80px'
    }}>
      {/* Navigation */}
     

      {/* Content */}
      <div style={{ padding: '50px 0' }}>
        <div style={{ maxWidth: '1400px', margin: '0 auto', padding: '0 30px' }}>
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

                <div style={{ display: 'flex', alignItems: 'center', gap: '16px', marginBottom: '24px' }}>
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
                  {done && (
                    <span style={{
                      padding: '10px 20px',
                      background: 'linear-gradient(135deg, #10b981 0%, #059669 100%)',
                      color: '#fff',
                      borderRadius: '12px',
                      fontSize: '14px',
                      fontWeight: '700',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '6px'
                    }}>
                      ✓ Completed
                    </span>
                  )}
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
                {/* Video Section - Takes 2/3 width */}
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
                        gap: '16px'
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

                {/* Sidebar - Takes 1/3 width */}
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

              {/* Action Button */}
              <div
                style={{
                  marginTop: "30px",
                  background: "rgba(255, 255, 255, 0.95)",
                  borderRadius: "24px",
                  padding: "40px",
                  boxShadow: "0 20px 60px rgba(0, 0, 0, 0.15)",
                  textAlign: "center",
                }}
              >
                <button
                  onClick={handleDone}
                  disabled={done || loadingDone}
                  style={{
                    padding: "18px 48px",
                    background: done
                      ? "linear-gradient(135deg, #10b981 0%, #059669 100%)"
                      : "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
                    color: "#fff",
                    border: "none",
                    borderRadius: "16px",
                    fontSize: "18px",
                    fontWeight: "700",
                    cursor: done ? "not-allowed" : "pointer",
                    boxShadow: done
                      ? "0 8px 24px rgba(16, 185, 129, 0.4)"
                      : "0 8px 24px rgba(102, 126, 234, 0.4)",
                    transition: "all 0.3s",
                    minWidth: "220px",
                    textTransform: "uppercase",
                    letterSpacing: "1px",
                  }}
                  onMouseOver={(e) => {
                    if (!done && !loadingDone) {
                      e.currentTarget.style.transform = "translateY(-3px)";
                      e.currentTarget.style.boxShadow =
                        "0 12px 32px rgba(102, 126, 234, 0.5)";
                    }
                  }}
                  onMouseOut={(e) => {
                    if (!done && !loadingDone) {
                      e.currentTarget.style.transform = "translateY(0)";
                      e.currentTarget.style.boxShadow =
                        "0 8px 24px rgba(102, 126, 234, 0.4)";
                    }
                  }}
                >
                  {done ? "Lecture Completed" : loadingDone ? "Completing..." : "Mark as Complete"}
                </button>

                {!done && (
                  <p
                    style={{
                      marginTop: "16px",
                      color: "#6b7280",
                      fontSize: "14px",
                      fontWeight: "500",
                    }}
                  >
                    Click the button above once you've finished watching
                  </p>
                )}
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
};