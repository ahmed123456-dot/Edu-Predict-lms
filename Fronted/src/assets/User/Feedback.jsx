import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router';

export default function Feedback() {
    const navigate = useNavigate();

    const [form, setForm] = useState({ feedback: '' });
    const [myFeedback, setFeedback] = useState([]);
    const [msg, setMsg] = useState('');
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [loading, setLoading] = useState(true);

    // Carousel state
    const [currentIndex, setCurrentIndex] = useState(0);
    const feedbacksToShow = 3;

    const [user, setUser] = useState({
        id: '',
        name: '',
        email: '',
        role: '',
        category: '',
        age: '',
        status: ''
    });

    // Load user session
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
            setUser({ id, name, email, role, category, age, status });
        }
    }, [navigate]);

    // Fetch Feedbacks
    const getFeedbackList = async () => {
        setLoading(true);
        try {
            const response = await fetch("https://edu-predict-backend.vercel.app/api/Feedback/");
            const data = await response.json();

            const filteredFeedback = (data.Feedbacks || [])
                .filter((item) => item.category === user.category)
                .sort((a, b) => new Date(b.Current_Date) - new Date(a.Current_Date));

            setFeedback(filteredFeedback);
        } catch (error) {
            console.log("Error fetching feedback:", error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        if (user.category) getFeedbackList();
    }, [user.category]);

    // Carousel navigation
    const handlePrevious = () => {
        setCurrentIndex(prev => Math.max(0, prev - feedbacksToShow));
    };

    const handleNext = () => {
        setCurrentIndex(prev => Math.min(myFeedback.length - feedbacksToShow, prev + feedbacksToShow));
    };

    // Get current feedbacks to display
    const currentFeedbacks = myFeedback.slice(currentIndex, currentIndex + feedbacksToShow);
    const canGoPrevious = currentIndex > 0;
    const canGoNext = currentIndex + feedbacksToShow < myFeedback.length;

    // Handle Feedback submission
    const AddFeedback = async () => {
        if (!form.feedback.trim()) {
            setMsg("Please enter your feedback.");
            return;
        }

        setIsSubmitting(true);
        setMsg('');

        const payload = {
            Student_ID: user.id,
            Student_Name: user.name,
            category: user.category,
            feedback: form.feedback
        };

        try {
            const response = await fetch("https://edu-predict-backend.vercel.app/api/Feedback", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(payload)
            });

            const data = await response.json();

            if (!response.ok) {
                const errorMessage = data.detail || data.message || JSON.stringify(data);
                throw new Error(errorMessage);
            }

            // Send notification
            await fetch("https://edu-predict-backend.vercel.app/api/Notification/", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    user_id: user.id,
                    category: user.category,
                    message: `${user.name} Your Feedback Send successfully`
                })
            });

            setMsg("Feedback sent successfully!");
            setForm({ feedback: "" });

            // Reload feedbacks after successful submission
            await getFeedbackList();
            setCurrentIndex(0); // Reset to beginning to see new feedback

        } catch (error) {
            console.error("Failed to Add Feedback:", error);
            setMsg(error.message);
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <div style={{
            minHeight: '100vh',
            background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
            fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif',
            paddingBottom: '80px'
        }}>
            {/* Hero Header */}
            <div style={{ padding: '60px 0 40px 0' }}>
                <div style={{ maxWidth: '1400px', margin: '0 auto', padding: '0 30px', textAlign: 'center' }}>
                    <h1 style={{
                        fontSize: '48px',
                        fontWeight: '800',
                        color: 'white',
                        margin: '0 0 16px 0',
                        letterSpacing: '-1px',
                        textShadow: '0 4px 20px rgba(0, 0, 0, 0.2)'
                    }}>
                        💬 Student Feedback
                    </h1>
                    <p style={{
                        fontSize: '20px',
                        color: 'rgba(255, 255, 255, 0.9)',
                        margin: 0,
                        fontWeight: '500'
                    }}>
                        Share your thoughts and see what others are saying
                    </p>
                </div>
            </div>

            {/* Main Content */}
            <div style={{ padding: '0 0 50px 0' }}>
                <div style={{ maxWidth: '1400px', margin: '0 auto', padding: '0 30px' }}>

                    {/* Recent Feedbacks Section */}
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

                        <div style={{ textAlign: 'center', marginBottom: '40px' }}>
                            <span style={{
                                color: '#667eea',
                                fontSize: '14px',
                                fontWeight: '700',
                                textTransform: 'uppercase',
                                letterSpacing: '2px'
                            }}>
                                Recent Feedbacks
                            </span>
                            <h2 style={{
                                fontSize: '36px',
                                fontWeight: '800',
                                color: '#1a2332',
                                margin: '12px 0 8px 0',
                                letterSpacing: '-1px'
                            }}>
                                What Students Are Saying
                            </h2>
                            
                        </div>

                        {loading ? (
                            <div style={{ textAlign: 'center', padding: '60px 0' }}>
                                <div style={{
                                    width: '50px',
                                    height: '50px',
                                    border: '4px solid #e5e7eb',
                                    borderTop: '4px solid #667eea',
                                    borderRadius: '50%',
                                    animation: 'spin 1s linear infinite',
                                    margin: '0 auto'
                                }}></div>
                                <style>{`@keyframes spin { 0% { transform: rotate(0deg); } 100% { transform: rotate(360deg); } }`}</style>
                                <p style={{ marginTop: '20px', color: '#6b7280', fontSize: '16px', fontWeight: '500' }}>
                                    Loading feedbacks...
                                </p>
                            </div>
                        ) : myFeedback.length === 0 ? (
                            <div style={{
                                textAlign: 'center',
                                padding: '80px 40px',
                                background: '#f9fafb',
                                borderRadius: '16px',
                                border: '2px dashed #e5e7eb'
                            }}>
                                <div style={{ fontSize: '64px', marginBottom: '20px' }}>📭</div>
                                <h3 style={{ color: '#1a2332', fontSize: '24px', fontWeight: '700', marginBottom: '8px' }}>
                                    No Feedbacks Yet
                                </h3>
                                <p style={{ color: '#6b7280', fontSize: '16px', margin: 0 }}>
                                    Be the first to share your thoughts!
                                </p>
                            </div>
                        ) : (
                            <>
                                <div style={{
                                    display: 'grid',
                                    gridTemplateColumns: 'repeat(auto-fit, minmax(350px, 1fr))',
                                    gap: '24px',
                                    marginBottom: '30px'
                                }}>
                                    {currentFeedbacks.map((item, index) => (
                                        <div key={item.id || index} style={{
                                            background: 'linear-gradient(135deg, #f9fafb 0%, #ffffff 100%)',
                                            borderRadius: '20px',
                                            padding: '28px',
                                            border: '2px solid #e5e7eb',
                                            transition: 'all 0.3s',
                                            cursor: 'default'
                                        }}
                                            onMouseOver={(e) => {
                                                e.currentTarget.style.transform = 'translateY(-4px)';
                                                e.currentTarget.style.boxShadow = '0 12px 40px rgba(102, 126, 234, 0.15)';
                                                e.currentTarget.style.borderColor = '#667eea';
                                            }}
                                            onMouseOut={(e) => {
                                                e.currentTarget.style.transform = 'translateY(0)';
                                                e.currentTarget.style.boxShadow = 'none';
                                                e.currentTarget.style.borderColor = '#e5e7eb';
                                            }}>
                                            <div style={{ display: 'flex', alignItems: 'start', gap: '16px' }}>
                                                <div style={{
                                                    width: '56px',
                                                    height: '56px',
                                                    borderRadius: '50%',
                                                    background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                                                    display: 'flex',
                                                    alignItems: 'center',
                                                    justifyContent: 'center',
                                                    fontSize: '24px',
                                                    boxShadow: '0 4px 12px rgba(102, 126, 234, 0.3)',
                                                    flexShrink: 0
                                                }}>
                                                    
                                                </div>
                                                <div style={{ flex: 1, minWidth: 0 }}>
                                                    <h5 style={{
                                                        color: '#1a2332',
                                                        fontSize: '18px',
                                                        fontWeight: '700',
                                                        margin: '0 0 6px 0'
                                                    }}>
                                                        {item.Student_Name}
                                                    </h5>
                                                    <div style={{
                                                        color: '#9ca3af',
                                                        fontSize: '13px',
                                                        marginBottom: '16px',
                                                        fontWeight: '500'
                                                    }}>
                                                        📅 {item.Current_Date?.split("T")[0] || 'N/A'}
                                                    </div>
                                                    <p style={{
                                                        color: '#4a5568',
                                                        fontSize: '15px',
                                                        lineHeight: '1.7',
                                                        margin: 0
                                                    }}>
                                                        {item.feedback}
                                                    </p>
                                                </div>
                                            </div>
                                        </div>
                                    ))}
                                </div>

                                {/* Carousel Navigation */}
                                {myFeedback.length > feedbacksToShow && (
                                    <div style={{
                                        display: 'flex',
                                        justifyContent: 'center',
                                        alignItems: 'center',
                                        gap: '20px',
                                        padding: '20px 0 10px 0'
                                    }}>
                                        {/* Previous Button */}
                                        <button
                                            onClick={handlePrevious}
                                            disabled={!canGoPrevious}
                                            style={{
                                                padding: '14px 32px',
                                                border: '2px solid #e5e7eb',
                                                borderRadius: '14px',
                                                background: !canGoPrevious ? '#f9fafb' : '#fff',
                                                color: !canGoPrevious ? '#9ca3af' : '#1a2332',
                                                fontSize: '16px',
                                                fontWeight: '700',
                                                cursor: !canGoPrevious ? 'not-allowed' : 'pointer',
                                                transition: 'all 0.3s',
                                                opacity: !canGoPrevious ? 0.5 : 1,
                                                display: 'flex',
                                                alignItems: 'center',
                                                gap: '10px',
                                                boxShadow: canGoPrevious ? '0 4px 12px rgba(0, 0, 0, 0.08)' : 'none'
                                            }}
                                            onMouseOver={(e) => {
                                                if (canGoPrevious) {
                                                    e.currentTarget.style.borderColor = '#667eea';
                                                    e.currentTarget.style.background = 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)';
                                                    e.currentTarget.style.color = '#fff';
                                                    e.currentTarget.style.transform = 'translateX(-4px)';
                                                    e.currentTarget.style.boxShadow = '0 8px 20px rgba(102, 126, 234, 0.3)';
                                                }
                                            }}
                                            onMouseOut={(e) => {
                                                if (canGoPrevious) {
                                                    e.currentTarget.style.borderColor = '#e5e7eb';
                                                    e.currentTarget.style.background = '#fff';
                                                    e.currentTarget.style.color = '#1a2332';
                                                    e.currentTarget.style.transform = 'translateX(0)';
                                                    e.currentTarget.style.boxShadow = '0 4px 12px rgba(0, 0, 0, 0.08)';
                                                }
                                            }}
                                        >
                                            <span style={{ fontSize: '20px' }}>←</span>
                                            Previous
                                        </button>

                                        {/* Progress Indicator */}
                                        <div style={{
                                            display: 'flex',
                                            gap: '8px',
                                            alignItems: 'center'
                                        }}>
                                            {Array.from({ length: Math.ceil(myFeedback.length / feedbacksToShow) }).map((_, idx) => (
                                                <div
                                                    key={idx}
                                                    style={{
                                                        width: Math.floor(currentIndex / feedbacksToShow) === idx ? '32px' : '10px',
                                                        height: '10px',
                                                        borderRadius: '5px',
                                                        background: Math.floor(currentIndex / feedbacksToShow) === idx
                                                            ? 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)'
                                                            : '#e5e7eb',
                                                        transition: 'all 0.3s',
                                                        boxShadow: Math.floor(currentIndex / feedbacksToShow) === idx
                                                            ? '0 2px 8px rgba(102, 126, 234, 0.4)'
                                                            : 'none'
                                                    }}
                                                />
                                            ))}
                                        </div>

                                        {/* Next Button */}
                                        <button
                                            onClick={handleNext}
                                            disabled={!canGoNext}
                                            style={{
                                                padding: '14px 32px',
                                                border: '2px solid #e5e7eb',
                                                borderRadius: '14px',
                                                background: !canGoNext ? '#f9fafb' : '#fff',
                                                color: !canGoNext ? '#9ca3af' : '#1a2332',
                                                fontSize: '16px',
                                                fontWeight: '700',
                                                cursor: !canGoNext ? 'not-allowed' : 'pointer',
                                                transition: 'all 0.3s',
                                                opacity: !canGoNext ? 0.5 : 1,
                                                display: 'flex',
                                                alignItems: 'center',
                                                gap: '10px',
                                                boxShadow: canGoNext ? '0 4px 12px rgba(0, 0, 0, 0.08)' : 'none'
                                            }}
                                            onMouseOver={(e) => {
                                                if (canGoNext) {
                                                    e.currentTarget.style.borderColor = '#667eea';
                                                    e.currentTarget.style.background = 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)';
                                                    e.currentTarget.style.color = '#fff';
                                                    e.currentTarget.style.transform = 'translateX(4px)';
                                                    e.currentTarget.style.boxShadow = '0 8px 20px rgba(102, 126, 234, 0.3)';
                                                }
                                            }}
                                            onMouseOut={(e) => {
                                                if (canGoNext) {
                                                    e.currentTarget.style.borderColor = '#e5e7eb';
                                                    e.currentTarget.style.background = '#fff';
                                                    e.currentTarget.style.color = '#1a2332';
                                                    e.currentTarget.style.transform = 'translateX(0)';
                                                    e.currentTarget.style.boxShadow = '0 4px 12px rgba(0, 0, 0, 0.08)';
                                                }
                                            }}
                                        >
                                            Next
                                            <span style={{ fontSize: '20px' }}>→</span>
                                        </button>
                                    </div>
                                )}
                            </>
                        )}
                    </div>

                    {/* Add Feedback Form */}
                    <div style={{
                        background: 'rgba(255, 255, 255, 0.95)',
                        borderRadius: '24px',
                        padding: '50px',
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
                            background: 'linear-gradient(90deg, #667eea 0%, #764ba2 100%)'
                        }}></div>

                        <div style={{ maxWidth: '800px', margin: '0 auto' }}>
                            <div style={{ textAlign: 'center', marginBottom: '40px' }}>
                                <h2 style={{
                                    fontSize: '36px',
                                    fontWeight: '800',
                                    color: '#1a2332',
                                    margin: '0 0 12px 0',
                                    letterSpacing: '-1px',
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                    gap: '12px',
                                    textTransform:'uppercase'
                                }}>
                                    
                                    Share Your Feedback
                                </h2>
                                <p style={{ color: '#6b7280', fontSize: '16px', margin: 0 }}>
                                    Your thoughts help us improve the learning experience
                                </p>
                            </div>

                            {msg && (
                                <div style={{
                                    padding: '16px 20px',
                                    backgroundColor: msg.includes('success') ? '#d1fae5' : '#fed7d7',
                                    color: msg.includes('success') ? '#065f46' : '#c53030',
                                    borderRadius: '12px',
                                    marginBottom: '24px',
                                    fontWeight: '600',
                                    fontSize: '15px',
                                    border: `2px solid ${msg.includes('success') ? '#10b981' : '#ef4444'}`,
                                    display: 'flex',
                                    alignItems: 'center',
                                    gap: '12px'
                                }}>
                                    <span style={{ fontSize: '20px' }}>
                                        {msg.includes('success') ? '✓' : '⚠️'}
                                    </span>
                                    {msg}
                                </div>
                            )}

                            <div>
                                <div style={{ marginBottom: '24px' }}>
                                    <label style={{
                                        display: 'block',
                                        color: '#1a2332',
                                        fontSize: '15px',
                                        fontWeight: '700',
                                        marginBottom: '12px',
                                        textTransform: 'uppercase',
                                        letterSpacing: '1px'
                                    }}>
                                        Your Feedback
                                    </label>
                                    <textarea
                                        value={form.feedback}
                                        onChange={(e) => setForm({ ...form, feedback: e.target.value })}
                                        rows={6}
                                        placeholder="Share your thoughts, suggestions, or experiences..."
                                        style={{
                                            width: '100%',
                                            border: '2px solid #e5e7eb',
                                            borderRadius: '16px',
                                            padding: '20px',
                                            fontSize: '16px',
                                            transition: 'all 0.3s',
                                            resize: 'vertical',
                                            fontFamily: 'inherit',
                                            lineHeight: '1.6',
                                            boxSizing: 'border-box'
                                        }}
                                        onFocus={(e) => {
                                            e.target.style.borderColor = '#667eea';
                                            e.target.style.boxShadow = '0 0 0 4px rgba(102, 126, 234, 0.1)';
                                        }}
                                        onBlur={(e) => {
                                            e.target.style.borderColor = '#e5e7eb';
                                            e.target.style.boxShadow = 'none';
                                        }}
                                    />
                                </div>

                                <div style={{ textAlign: 'center' }}>
                                    <button
                                        onClick={AddFeedback}
                                        disabled={isSubmitting}
                                        style={{
                                            background: isSubmitting
                                                ? '#9ca3af'
                                                : 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                                            color: '#fff',
                                            padding: '18px 48px',
                                            borderRadius: '16px',
                                            border: 'none',
                                            fontSize: '18px',
                                            fontWeight: '700',
                                            cursor: isSubmitting ? 'not-allowed' : 'pointer',
                                            boxShadow: isSubmitting
                                                ? 'none'
                                                : '0 8px 24px rgba(102, 126, 234, 0.4)',
                                            transition: 'all 0.3s',
                                            minWidth: '200px',
                                            textTransform: 'uppercase',
                                            letterSpacing: '1px'
                                        }}
                                        onMouseOver={(e) => {
                                            if (!isSubmitting) {
                                                e.currentTarget.style.transform = 'translateY(-3px)';
                                                e.currentTarget.style.boxShadow = '0 12px 32px rgba(102, 126, 234, 0.5)';
                                            }
                                        }}
                                        onMouseOut={(e) => {
                                            if (!isSubmitting) {
                                                e.currentTarget.style.transform = 'translateY(0)';
                                                e.currentTarget.style.boxShadow = '0 8px 24px rgba(102, 126, 234, 0.4)';
                                            }
                                        }}
                                    >
                                        {isSubmitting ? ' Sending...' : 'Send Feedback'}
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}