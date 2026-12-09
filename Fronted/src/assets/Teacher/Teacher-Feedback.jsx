
import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router";

export const TeacherFeedback = () => {
    const [Feedbacks, setFeedbacks] = useState([]);
    const [loading, setLoading] = useState(true);
    const [msg, setMsg] = useState("");
    const [searchTerm, setSearchTerm] = useState("");
    const [currentPage, setCurrentPage] = useState(1);
    const [itemsPerPage, setItemsPerPage] = useState(9);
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

    useEffect(() => {
        if (!teacher.Category) return;

        const fetchFeedbacks = async () => {
            try {
                const response = await fetch("https://edu-predict-backend.vercel.app/api/Feedback/");
                if (!response.ok) throw new Error("Failed to fetch Feedbacks");

                const data = await response.json();

                const filteredFeedback = (data.Feedbacks || [])
                    .filter((item) => item.category === teacher.Category)
                    .sort((a, b) => new Date(b.Current_Date) - new Date(a.Current_Date));

                setFeedbacks(filteredFeedback);
            } catch (error) {
                setMsg(error.message);
            } finally {
                setLoading(false);
            }
        };

        fetchFeedbacks();
    }, [teacher.Category]);

    const deleteFeedback = async (id) => {
        if (!window.confirm("Are you sure you want to delete this feedback?")) return;

        try {
            const res = await fetch(`https://edu-predict-backend.vercel.app/api/Feedback/${id}`, {
                method: "DELETE",
            });

            if (!res.ok) throw new Error("Failed to delete User");

            alert("Feedback deleted successfully!");
            setFeedbacks(Feedbacks.filter(f => (f._id || f.id) !== id));
        } catch (err) {
            console.error("Error deleting Feedback:", err);
            alert("Failed to delete Feedback. Please try again.");
        }
    };

    const filteredFeedbacks = Feedbacks.filter(lec =>
        lec.Student_Name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        lec.category.toLowerCase().includes(searchTerm.toLowerCase())
    );

    const totalPages = Math.ceil(filteredFeedbacks.length / itemsPerPage);
    const indexOfLastItem = currentPage * itemsPerPage;
    const indexOfFirstItem = indexOfLastItem - itemsPerPage;
    const currentFeedback = filteredFeedbacks.slice(indexOfFirstItem, indexOfLastItem);

    useEffect(() => {
        setCurrentPage(1);
    }, [searchTerm]);

    const handlePageChange = (pageNumber) => {
        setCurrentPage(pageNumber);
        window.scrollTo({ top: 0, behavior: 'smooth' });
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
            <style>{`
                @keyframes gradientShift {
                    0%, 100% { background-position: 0% 50%; }
                    50% { background-position: 100% 50%; }
                }
                @keyframes spin { 
                    0% { transform: rotate(0deg); } 
                    100% { transform: rotate(360deg); } 
                }
                @keyframes float {
                    0%, 100% { transform: translateY(0px); }
                    50% { transform: translateY(-10px); }
                }
                @keyframes pulse {
                    0%, 100% { opacity: 1; }
                    50% { opacity: 0.5; }
                }
            `}</style>

            <div style={{ padding: '50px 0' }}>
                <div style={{ maxWidth: '1400px', margin: '0 auto', padding: '0 30px' }}>
                    {/* Header Card */}
                    <div style={{
                        background: 'rgba(255, 255, 255, 0.98)',
                        borderRadius: '28px',
                        padding: '45px 50px',
                        boxShadow: '0 25px 70px rgba(0, 0, 0, 0.2)',
                        marginBottom: '35px',
                        position: 'relative',
                        overflow: 'hidden',
                        backdropFilter: 'blur(10px)'
                    }}>
                        <div style={{
                            position: 'absolute',
                            top: 0,
                            left: 0,
                            right: 0,
                            height: '5px',
                            background: 'linear-gradient(90deg, #667eea 0%, #764ba2 50%, #667eea 100%)',
                            backgroundSize: '200% 100%',
                            animation: 'gradientShift 3s ease infinite'
                        }}></div>

                        <div style={{
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'space-between',
                            flexWrap: 'wrap',
                            gap: '35px'
                        }}>
                            <div style={{ flex: 1, minWidth: '280px' }}>
                                <div style={{
                                    display: 'flex',
                                    alignItems: 'center',
                                    gap: '16px',
                                    marginBottom: '14px'
                                }}>
                                    <div style={{
                                        width: '58px',
                                        height: '58px',
                                        background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                                        borderRadius: '16px',
                                        display: 'flex',
                                        alignItems: 'center',
                                        justifyContent: 'center',
                                        fontSize: '30px',
                                        boxShadow: '0 8px 20px rgba(102, 126, 234, 0.35)',
                                        transform: 'rotate(-5deg)',
                                        transition: 'transform 0.3s'
                                    }}
                                        onMouseOver={(e) => e.currentTarget.style.transform = 'rotate(0deg) scale(1.05)'}
                                        onMouseOut={(e) => e.currentTarget.style.transform = 'rotate(-5deg) scale(1)'}>
                                        💬
                                    </div>
                                    <h1 style={{
                                        fontSize: '40px',
                                        fontWeight: '800',
                                        color: '#1a2332',
                                        margin: 0,
                                        letterSpacing: '-1.8px',
                                        background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                                        WebkitBackgroundClip: 'text',
                                        WebkitTextFillColor: 'transparent',
                                        backgroundClip: 'text'
                                    }}>
                                        Student Feedback
                                    </h1>
                                </div>

                                <div style={{ paddingLeft: '74px' }}>
                                    <p style={{
                                        fontSize: '16px',
                                        color: '#6b7280',
                                        margin: 0,
                                        fontWeight: '500',
                                        lineHeight: '1.5'
                                    }}>
                                        Browse and manage feedback from all students • Total Feedbacks: <span style={{
                                            fontWeight: '700',
                                            color: '#667eea'
                                        }}>{Feedbacks.length}</span>
                                    </p>
                                </div>
                            </div>

                            <div style={{ flex: 1, maxWidth: '450px', minWidth: '300px' }}>
                                <div style={{ position: 'relative' }}>
                                    <input
                                        type="text"
                                        placeholder="Search by student name or category..."
                                        value={searchTerm}
                                        onChange={(e) => setSearchTerm(e.target.value)}
                                        style={{
                                            width: '100%',
                                            padding: '16px 52px 16px 52px',
                                            border: '2px solid #e5e7eb',
                                            borderRadius: '16px',
                                            fontSize: '15px',
                                            outline: 'none',
                                            transition: 'all 0.3s',
                                            backgroundColor: '#f9fafb',
                                            fontWeight: '500',
                                            color: '#1a2332'
                                        }}
                                        onFocus={(e) => {
                                            e.target.style.borderColor = '#667eea';
                                            e.target.style.backgroundColor = '#fff';
                                            e.target.style.boxShadow = '0 6px 24px rgba(102, 126, 234, 0.2)';
                                        }}
                                        onBlur={(e) => {
                                            e.target.style.borderColor = '#e5e7eb';
                                            e.target.style.backgroundColor = '#f9fafb';
                                            e.target.style.boxShadow = 'none';
                                        }}
                                    />

                                    <div style={{
                                        position: 'absolute',
                                        left: '20px',
                                        top: '50%',
                                        transform: 'translateY(-50%)',
                                        fontSize: '22px',
                                        pointerEvents: 'none'
                                    }}>
                                        🔍
                                    </div>

                                    {searchTerm && (
                                        <button
                                            onClick={() => setSearchTerm('')}
                                            style={{
                                                position: 'absolute',
                                                right: '16px',
                                                top: '50%',
                                                transform: 'translateY(-50%)',
                                                background: '#ef4444',
                                                border: 'none',
                                                borderRadius: '10px',
                                                width: '32px',
                                                height: '32px',
                                                cursor: 'pointer',
                                                fontSize: '16px',
                                                display: 'flex',
                                                alignItems: 'center',
                                                justifyContent: 'center',
                                                transition: 'all 0.2s',
                                                color: '#fff',
                                                fontWeight: '700',
                                                boxShadow: '0 2px 8px rgba(239, 68, 68, 0.3)'
                                            }}
                                            onMouseOver={(e) => {
                                                e.target.style.background = '#dc2626';
                                                e.target.style.transform = 'translateY(-50%) scale(1.1)';
                                            }}
                                            onMouseOut={(e) => {
                                                e.target.style.background = '#ef4444';
                                                e.target.style.transform = 'translateY(-50%) scale(1)';
                                            }}
                                        >
                                            ✕
                                        </button>
                                    )}
                                </div>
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
                            <p style={{ marginTop: '24px', color: '#6b7280', fontSize: '18px', fontWeight: '500' }}>
                                Loading Feedbacks...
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
                                Error Loading Feedbacks
                            </h3>
                            <p style={{ color: '#6b7280', fontSize: '16px' }}>{msg}</p>
                        </div>
                    ) : filteredFeedbacks.length === 0 ? (
                        <div style={{
                            textAlign: 'center',
                            padding: '100px 40px',
                            background: 'rgba(255, 255, 255, 0.95)',
                            borderRadius: '24px',
                            boxShadow: '0 20px 60px rgba(0, 0, 0, 0.15)'
                        }}>
                            <div style={{ fontSize: '64px', marginBottom: '20px' }}>📚</div>
                            <h3 style={{ color: '#1a2332', fontSize: '28px', fontWeight: '700', marginBottom: '12px' }}>
                                No Feedbacks Found
                            </h3>
                            <p style={{ color: '#6b7280', fontSize: '16px' }}>
                                {searchTerm ? 'Try adjusting your search terms' : 'No feedback available for your category yet'}
                            </p>
                        </div>
                    ) : (
                        <>
                            <div style={{
                                display: 'grid',
                                gridTemplateColumns: 'repeat(auto-fill, minmax(380px, 1fr))',
                                gap: '32px',
                                marginBottom: '40px'
                            }}>
                                {currentFeedback.map((feedback, index) => (
                                    <div
                                        key={feedback._id}
                                        style={{
                                            background: '#fff',
                                            borderRadius: '24px',
                                            overflow: 'hidden',
                                            boxShadow: '0 10px 40px rgba(0, 0, 0, 0.08)',
                                            transition: 'all 0.4s cubic-bezier(0.4, 0, 0.2, 1)',
                                            cursor: 'pointer',
                                            position: 'relative',
                                            border: '1px solid rgba(102, 126, 234, 0.1)'
                                        }}
                                        onMouseOver={(e) => {
                                            e.currentTarget.style.transform = 'translateY(-12px)';
                                            e.currentTarget.style.boxShadow = '0 20px 60px rgba(102, 126, 234, 0.2)';
                                            e.currentTarget.style.borderColor = 'rgba(102, 126, 234, 0.3)';
                                        }}
                                        onMouseOut={(e) => {
                                            e.currentTarget.style.transform = 'translateY(0)';
                                            e.currentTarget.style.boxShadow = '0 10px 40px rgba(0, 0, 0, 0.08)';
                                            e.currentTarget.style.borderColor = 'rgba(102, 126, 234, 0.1)';
                                        }}
                                    >
                                        <div style={{
                                            position: 'absolute',
                                            top: 0,
                                            right: 0,
                                            width: '100px',
                                            height: '100px',
                                            background: 'linear-gradient(135deg, rgba(102, 126, 234, 0.1) 0%, transparent 100%)',
                                            borderRadius: '0 24px 0 100%'
                                        }}></div>

                                        <div style={{
                                            background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                                            padding: '32px 28px',
                                            position: 'relative',
                                            overflow: 'hidden'
                                        }}>
                                            <div style={{
                                                position: 'absolute',
                                                top: 0,
                                                left: 0,
                                                right: 0,
                                                bottom: 0,
                                                backgroundImage: 'radial-gradient(circle at 20% 50%, rgba(255,255,255,0.1) 0%, transparent 50%)',
                                                pointerEvents: 'none'
                                            }}></div>

                                            <div style={{
                                                position: 'absolute',
                                                top: '20px',
                                                right: '20px',
                                                background: 'rgba(255, 255, 255, 0.25)',
                                                padding: '8px 16px',
                                                borderRadius: '12px',
                                                fontSize: '13px',
                                                fontWeight: '800',
                                                color: '#fff',
                                                backdropFilter: 'blur(10px)',
                                                border: '1px solid rgba(255, 255, 255, 0.3)',
                                                boxShadow: '0 4px 12px rgba(0, 0, 0, 0.1)'
                                            }}>
                                                #{indexOfFirstItem + index + 1}
                                            </div>

                                            

                                            <h3 style={{
                                                fontSize: '24px',
                                                fontWeight: '800',
                                                color: '#fff',
                                                margin: '0 0 16px 0',
                                                lineHeight: '1.2',
                                                position: 'relative',
                                                zIndex: 1
                                            }}>
                                                {feedback.Student_Name}
                                            </h3>

                                            <div style={{
                                                display: 'flex',
                                                gap: '10px',
                                                flexWrap: 'wrap',
                                                position: 'relative',
                                                zIndex: 1
                                            }}>
                                                <span style={{
                                                    padding: '8px 16px',
                                                    background: 'rgba(255, 255, 255, 0.25)',
                                                    borderRadius: '10px',
                                                    fontSize: '13px',
                                                    fontWeight: '700',
                                                    color: '#fff',
                                                    backdropFilter: 'blur(10px)',
                                                    border: '1px solid rgba(255, 255, 255, 0.2)',
                                                    display: 'flex',
                                                    alignItems: 'center',
                                                    gap: '6px'
                                                }}>
                                                     {feedback.category}
                                                </span>
                                                <span style={{
                                                    padding: '8px 16px',
                                                    background: 'rgba(255, 255, 255, 0.25)',
                                                    borderRadius: '10px',
                                                    fontSize: '13px',
                                                    fontWeight: '700',
                                                    color: '#fff',
                                                    backdropFilter: 'blur(10px)',
                                                    border: '1px solid rgba(255, 255, 255, 0.2)',
                                                    display: 'flex',
                                                    alignItems: 'center',
                                                    gap: '6px'
                                                }}>
                                                    {new Date(feedback.Current_Date).toLocaleDateString("en-GB")}
                                                </span>
                                            </div>
                                        </div>

                                        <div style={{ padding: '28px' }}>
                                            {feedback.feedback && (
                                                <div style={{
                                                    background: 'linear-gradient(135deg, #f8f9ff 0%, #f0f3ff 100%)',
                                                    borderRadius: '18px',
                                                    padding: '24px',
                                                    marginBottom: '24px',
                                                    border: '2px solid #e8ecff',
                                                    position: 'relative',
                                                    minHeight: '140px'
                                                }}>
                                                    <div style={{
                                                        position: 'absolute',
                                                        top: '20px',
                                                        left: '20px',
                                                        fontSize: '48px',
                                                        opacity: '0.1',
                                                        lineHeight: 1
                                                    }}>❝</div>

                                                    <div style={{
                                                        position: 'absolute',
                                                        bottom: '20px',
                                                        right: '20px',
                                                        fontSize: '48px',
                                                        opacity: '0.1',
                                                        lineHeight: 1
                                                    }}>❞</div>

                                                    <p style={{
                                                        fontSize: '15px',
                                                        color: '#4b5563',
                                                        lineHeight: '1.8',
                                                        margin: 0,
                                                        fontWeight: '500',
                                                        position: 'relative',
                                                        zIndex: 1,
                                                        fontStyle: 'italic'
                                                    }}>
                                                        {feedback.feedback}
                                                    </p>
                                                </div>
                                            )}

                                            <button
                                                onClick={() => deleteFeedback(feedback._id || feedback.id)}
                                                style={{
                                                    width: '100%',
                                                    padding: '16px 24px',
                                                    background: 'linear-gradient(135deg, #ef4444 0%, #dc2626 100%)',
                                                    color: '#fff',
                                                    border: 'none',
                                                    borderRadius: '14px',
                                                    fontSize: '15px',
                                                    fontWeight: '700',
                                                    cursor: 'pointer',
                                                    transition: 'all 0.3s',
                                                    textTransform: 'uppercase',
                                                    letterSpacing: '0.5px',
                                                    boxShadow: '0 6px 20px rgba(239, 68, 68, 0.3)',
                                                    display: 'flex',
                                                    alignItems: 'center',
                                                    justifyContent: 'center',
                                                    gap: '10px'
                                                }}
                                                onMouseOver={(e) => {
                                                    e.target.style.transform = 'translateY(-3px)';
                                                    e.target.style.boxShadow = '0 12px 32px rgba(239, 68, 68, 0.4)';
                                                    e.target.style.background = 'linear-gradient(135deg, #dc2626 0%, #b91c1c 100%)';
                                                }}
                                                onMouseOut={(e) => {
                                                    e.target.style.transform = 'translateY(0)';
                                                    e.target.style.boxShadow = '0 6px 20px rgba(239, 68, 68, 0.3)';
                                                    e.target.style.background = 'linear-gradient(135deg, #ef4444 0%, #dc2626 100%)';
                                                }}
                                            >
                                                <span style={{ fontSize: '18px' }}></span>
                                                Delete Feedback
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