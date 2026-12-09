import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';

export const StudentProgress = () => {
    const navigate = useNavigate();
    const [loading, setLoading] = useState(true);
    const [completedLectures, setCompletedLectures] = useState([]);
    const [allLectures, setAllLectures] = useState([]);
    const [user, setUser] = useState({
        id: '',
        name: '',
        email: '',
        category: ''
    });

    useEffect(() => {
        const id = sessionStorage.getItem('_id');
        const name = sessionStorage.getItem('name');
        const email = sessionStorage.getItem('email');
        const category = sessionStorage.getItem('category');

        if (!email) {
            navigate('/login');
        } else {
            setUser({ id, name, email, category });
        }
    }, [navigate]);

    useEffect(() => {
        if (user.id && user.category) {
            fetchProgress();
        }
    }, [user.id, user.category]);

    const fetchProgress = async () => {
        try {
            /* ------------------ COMPLETED LECTURES ------------------ */
            const completedRes = await fetch('https://edu-predict-backend.vercel.app/api/Teachers/Leacture/complete/');
            const completedData = await completedRes.json();

            console.log("Completed API:", completedData);

            // Support multiple possible API formats
            const completedArray =
                completedData.Completed ||
                completedData.completed ||
                completedData.data ||
                completedData.results ||
                [];

            const userCompleted = completedArray.filter((c) => {
                // API may use: User_ID, userId, user_id, UserId
                const userField =
                    c.User_ID ||
                    c.User_id ||
                    c.userId ||
                    c.user_id ||
                    c.UserId ||
                    c.userid;

                return String(userField).trim() === String(user.id).trim();
            });

            setCompletedLectures(userCompleted);

            /* ---------------------- LECTURES LIST ---------------------- */
            const lecturesRes = await fetch('https://edu-predict-backend.vercel.app/api/Teachers/Leacture/');
            const lecturesData = await lecturesRes.json();

            console.log("Lectures API:", lecturesData);

            // Support multiple possible keys: Lectures, lectures, data
            const lecturesArray =
                lecturesData.lectures ||
                lecturesData.Lectures ||
                lecturesData.data ||
                [];

            const categoryLectures = lecturesArray.filter((lecture) => {
                return (
                    String(lecture.Category).trim() ===
                    String(user.category).trim()
                );
            });

            setAllLectures(categoryLectures);
        } catch (error) {
            console.error("Error fetching progress:", error);
        } finally {
            setLoading(false);
        }
    };


    const completionPercentage = allLectures.length > 0
        ? Math.round((completedLectures.length / allLectures.length) * 100)
        : 0;

    const remainingLectures = allLectures.length - completedLectures.length;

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
                        Loading your progress...
                    </p>
                </div>
            </div>
        );
    }

    return (
        <div style={{
            minHeight: '100vh',
            background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
            fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif',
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
                            onClick={() => navigate('/')}
                        >
                            Home
                        </span>
                        <span style={{ opacity: 0.6 }}>›</span>
                        <span style={{ opacity: 1 }}>My Progress</span>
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

                        <h1 style={{
                            fontSize: '42px',
                            fontWeight: '800',
                            margin: '0 0 16px 0',
                            color: '#1a2332',
                            lineHeight: '1.2',
                            letterSpacing: '-1px'
                        }}>
                            My Learning Progress
                        </h1>

                        <p style={{
                            fontSize: '18px',
                            color: '#6b7280',
                            margin: 0,
                            lineHeight: '1.7'
                        }}>
                            Track your completed lectures and overall course progress
                        </p>
                    </div>

                    <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '30px' }}>
                        {/* Main Progress Section */}
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '30px' }}>
                            {/* Progress Overview */}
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
                                    margin: '0 0 32px 0'
                                }}>
                                    Progress Overview
                                </h2>

                                {/* Progress Bar */}
                                <div style={{ marginBottom: '32px' }}>
                                    <div style={{
                                        display: 'flex',
                                        justifyContent: 'space-between',
                                        alignItems: 'center',
                                        marginBottom: '12px'
                                    }}>
                                        <span style={{
                                            fontSize: '16px',
                                            fontWeight: '600',
                                            color: '#1a2332'
                                        }}>
                                            Course Completion
                                        </span>
                                        <span style={{
                                            fontSize: '24px',
                                            fontWeight: '800',
                                            background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                                            WebkitBackgroundClip: 'text',
                                            WebkitTextFillColor: 'transparent'
                                        }}>
                                            {completionPercentage}%
                                        </span>
                                    </div>
                                    <div style={{
                                        width: '100%',
                                        height: '20px',
                                        background: '#e5e7eb',
                                        borderRadius: '10px',
                                        overflow: 'hidden',
                                        position: 'relative'
                                    }}>
                                        <div style={{
                                            width: `${completionPercentage}%`,
                                            height: '100%',
                                            background: 'linear-gradient(90deg, #667eea 0%, #764ba2 100%)',
                                            borderRadius: '10px',
                                            transition: 'width 1s ease-in-out',
                                            boxShadow: '0 2px 8px rgba(102, 126, 234, 0.4)'
                                        }}></div>
                                    </div>
                                </div>

                                {/* Stats Grid */}
                                <div style={{
                                    display: 'grid',
                                    gridTemplateColumns: 'repeat(3, 1fr)',
                                    gap: '20px'
                                }}>
                                    <div style={{
                                        padding: '24px',
                                        background: 'linear-gradient(135deg, #f0f9ff 0%, #e0f2fe 100%)',
                                        borderRadius: '16px',
                                        border: '1px solid #bae6fd',
                                        textAlign: 'center'
                                    }}>
                                        <p style={{
                                            fontSize: '32px',
                                            fontWeight: '800',
                                            color: '#0369a1',
                                            margin: '0 0 8px 0'
                                        }}>
                                            {allLectures.length}
                                        </p>
                                        <p style={{
                                            fontSize: '14px',
                                            color: '#075985',
                                            margin: 0,
                                            fontWeight: '600',
                                            textTransform: 'uppercase',
                                            letterSpacing: '0.5px'
                                        }}>
                                            Total Lectures
                                        </p>
                                    </div>

                                    <div style={{
                                        padding: '24px',
                                        background: 'linear-gradient(135deg, #f0fdf4 0%, #dcfce7 100%)',
                                        borderRadius: '16px',
                                        border: '1px solid #bbf7d0',
                                        textAlign: 'center'
                                    }}>
                                        <p style={{
                                            fontSize: '32px',
                                            fontWeight: '800',
                                            color: '#15803d',
                                            margin: '0 0 8px 0'
                                        }}>
                                            {completedLectures.length}
                                        </p>
                                        <p style={{
                                            fontSize: '14px',
                                            color: '#166534',
                                            margin: 0,
                                            fontWeight: '600',
                                            textTransform: 'uppercase',
                                            letterSpacing: '0.5px'
                                        }}>
                                            Completed
                                        </p>
                                    </div>

                                    <div style={{
                                        padding: '24px',
                                        background: 'linear-gradient(135deg, #fef3c7 0%, #fde68a 100%)',
                                        borderRadius: '16px',
                                        border: '1px solid #fcd34d',
                                        textAlign: 'center'
                                    }}>
                                        <p style={{
                                            fontSize: '32px',
                                            fontWeight: '800',
                                            color: '#b45309',
                                            margin: '0 0 8px 0'
                                        }}>
                                            {remainingLectures}
                                        </p>
                                        <p style={{
                                            fontSize: '14px',
                                            color: '#92400e',
                                            margin: 0,
                                            fontWeight: '600',
                                            textTransform: 'uppercase',
                                            letterSpacing: '0.5px'
                                        }}>
                                            Remaining
                                        </p>
                                    </div>
                                </div>
                            </div>

                            {/* Completed Lectures List */}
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
                                    margin: '0 0 32px 0'
                                }}>
                                    Completed Lectures
                                </h2>

                                {completedLectures.length === 0 ? (
                                    <div style={{
                                        textAlign: 'center',
                                        padding: '60px 20px',
                                        background: '#f9fafb',
                                        borderRadius: '16px',
                                        border: '2px dashed #e5e7eb'
                                    }}>
                                        <p style={{
                                            fontSize: '16px',
                                            color: '#6b7280',
                                            margin: 0,
                                            fontWeight: '500'
                                        }}>
                                            No completed lectures yet. Start learning to track your progress!
                                        </p>
                                    </div>
                                ) : (
                                    <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                                        {completedLectures
                                            .slice(0, 3) // <-- slice here to show only top 3
                                            .map((lecture, index) => {
                                                const matchedLecture = allLectures.find(
                                                    (l) => String(l._id) === String(lecture.Lecture_ID)
                                                );

                                                return (
                                                    <div
                                                        key={lecture._id || index}
                                                        style={{
                                                            padding: '24px',
                                                            background: 'linear-gradient(135deg, #f9fafb 0%, #f3f4f6 100%)',
                                                            borderRadius: '16px',
                                                            border: '1px solid #e5e7eb',
                                                            display: 'flex',
                                                            alignItems: 'center',
                                                            justifyContent: 'space-between',
                                                            gap: '16px',
                                                            transition: 'all 0.3s',
                                                            cursor: 'pointer'
                                                        }}
                                                        onClick={() => navigate(`/Teacher-Leacture/${lecture.Lecture_ID}`)}
                                                        onMouseOver={(e) => {
                                                            e.currentTarget.style.transform = 'translateY(-2px)';
                                                            e.currentTarget.style.boxShadow = '0 8px 24px rgba(0, 0, 0, 0.1)';
                                                        }}
                                                        onMouseOut={(e) => {
                                                            e.currentTarget.style.transform = 'translateY(0)';
                                                            e.currentTarget.style.boxShadow = 'none';
                                                        }}
                                                    >
                                                        <div style={{ flex: 1 }}>
                                                            <h3 style={{
                                                                fontSize: '18px',
                                                                fontWeight: '700',
                                                                color: '#1a2332',
                                                                margin: '0 0 8px 0'
                                                            }}>
                                                                {matchedLecture?.Title || 'Lecture'}
                                                            </h3>
                                                            <p style={{
                                                                fontSize: '14px',
                                                                color: '#6b7280',
                                                                margin: 0
                                                            }}>
                                                                {matchedLecture?.Subject || 'Subject'}
                                                            </p>
                                                        </div>
                                                        <span style={{
                                                            padding: '8px 16px',
                                                            background: 'linear-gradient(135deg, #10b981 0%, #059669 100%)',
                                                            color: '#fff',
                                                            borderRadius: '10px',
                                                            fontSize: '13px',
                                                            fontWeight: '700',
                                                            textTransform: 'uppercase',
                                                            letterSpacing: '0.5px',
                                                            whiteSpace: 'nowrap'
                                                        }}>
                                                            Completed
                                                        </span>
                                                    </div>
                                                );
                                            })}
                                    </div>
                                )}

                            </div>
                        </div>

                        {/* Sidebar */}
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '30px' }}>
                            {/* Course Info */}
                            <div style={{
                                background: 'rgba(255, 255, 255, 0.98)',
                                borderRadius: '24px',
                                padding: '30px',
                                boxShadow: '0 20px 60px rgba(0, 0, 0, 0.15)'
                            }}>
                                <h3 style={{
                                    fontSize: '20px',
                                    fontWeight: '700',
                                    color: '#1a2332',
                                    margin: '0 0 24px 0'
                                }}>
                                    Course Information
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
                                            Student Name
                                        </p>
                                        <p style={{
                                            fontSize: '16px',
                                            color: '#1a2332',
                                            margin: 0,
                                            fontWeight: '600'
                                        }}>
                                            {user.name}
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
                                            {user.category}
                                        </p>
                                    </div>
                                </div>
                            </div>

                            {/* Quick Actions */}
                            <div style={{
                                background: 'rgba(255, 255, 255, 0.98)',
                                borderRadius: '24px',
                                padding: '30px',
                                boxShadow: '0 20px 60px rgba(0, 0, 0, 0.15)'
                            }}>
                                <h3 style={{
                                    fontSize: '20px',
                                    fontWeight: '700',
                                    color: '#1a2332',
                                    margin: '0 0 24px 0'
                                }}>
                                    Quick Actions
                                </h3>

                                <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                                    <button
                                        onClick={() => navigate('/Teacher-Leacture')}
                                        style={{
                                            width: '100%',
                                            padding: '16px 24px',
                                            background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                                            color: '#fff',
                                            border: 'none',
                                            borderRadius: '14px',
                                            fontSize: '16px',
                                            fontWeight: '600',
                                            cursor: 'pointer',
                                            transition: 'all 0.3s',
                                            boxShadow: '0 4px 12px rgba(102, 126, 234, 0.3)'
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
                                        View All Lectures
                                    </button>

                                    <button
                                        onClick={() => navigate('/')}
                                        style={{
                                            width: '100%',
                                            padding: '16px 24px',
                                            background: 'linear-gradient(135deg, #f9fafb 0%, #f3f4f6 100%)',
                                            color: '#1a2332',
                                            border: '1px solid #e5e7eb',
                                            borderRadius: '14px',
                                            fontSize: '16px',
                                            fontWeight: '600',
                                            cursor: 'pointer',
                                            transition: 'all 0.3s'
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
                                        Back to Home
                                    </button>
                                </div>
                            </div>

                            {/* Achievement Badge */}
                            {completionPercentage === 100 && (
                                <div style={{
                                    background: 'linear-gradient(135deg, #fef3c7 0%, #fde68a 100%)',
                                    borderRadius: '24px',
                                    padding: '30px',
                                    boxShadow: '0 20px 60px rgba(245, 158, 11, 0.3)',
                                    border: '2px solid #fbbf24',
                                    textAlign: 'center'
                                }}>
                                    <div style={{
                                        fontSize: '48px',
                                        marginBottom: '16px'
                                    }}>
                                        🏆
                                    </div>
                                    <h3 style={{
                                        fontSize: '20px',
                                        fontWeight: '700',
                                        color: '#92400e',
                                        margin: '0 0 8px 0'
                                    }}>
                                        Congratulations!
                                    </h3>
                                    <p style={{
                                        fontSize: '14px',
                                        color: '#78350f',
                                        margin: 0,
                                        fontWeight: '500'
                                    }}>
                                        You've completed all lectures in this course!
                                    </p>
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};