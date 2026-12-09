import { User } from "lucide-react";
import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router";

export const AdminPredictionHistory = () => {
    const navigate = useNavigate();
    const [predictions, setPredictions] = useState([]);
    const [loading, setLoading] = useState(true);
    const [searchTerm, setSearchTerm] = useState("");

    const [admin, setAdmin] = useState({
        id: '',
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
            setAdmin({ id, name, email, role, category, age, status });
        }
    }, [navigate]);

    // Pagination
    const itemsPerPage = 6;
    const [currentPage, setCurrentPage] = useState(1);

    useEffect(() => {
        if (!admin.id) return;

        const fetchPredictions = async () => {
            try {
                const res = await fetch("https://edu-predict-backend.vercel.app/api/prediction");
                const data = await res.json();
                const all = data.Predictions || [];

                const filtered = all.filter(
                    (item) => item.student_data?.Admin_Id === admin.id
                );

                setPredictions(filtered);
            } catch (error) {
                console.error("Error loading predictions:", error);
            } finally {
                setLoading(false);
            }
        };

        fetchPredictions();
    }, [admin.id]);

    // Filter predictions based on search
    const filteredPredictions = predictions.filter(pred => {
        const studentId = pred.student_data?.Student_Id || "";
        const predictedClass = pred.predicted_class || "";
        const timestamp = new Date(pred.prediction_timestamp).toLocaleString();

        return (
            studentId.toLowerCase().includes(searchTerm.toLowerCase()) ||
            predictedClass.toLowerCase().includes(searchTerm.toLowerCase()) ||
            timestamp.toLowerCase().includes(searchTerm.toLowerCase())
        );
    });

    // Reset to page 1 when search term changes
    useEffect(() => {
        setCurrentPage(1);
    }, [searchTerm]);

    // Pagination logic
    const totalPages = Math.ceil(filteredPredictions.length / itemsPerPage);
    const indexOfLast = currentPage * itemsPerPage;
    const indexOfFirst = indexOfLast - itemsPerPage;
    const currentPredictions = filteredPredictions.slice(indexOfFirst, indexOfLast);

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

    const handleDelete = async (id) => {
        if (!window.confirm("Are you sure you want to delete this lecture?")) return;

        try {
            const response = await fetch(`https://edu-predict-backend.vercel.app/api/prediction/${id}`, {
                method: "DELETE",
            });

            if (!response.ok) throw new Error("Failed to delete lecture");

            alert("Prediction deleted successfully!");
            setPredictions(predictions.filter(lec => lec._id !== id));
        } catch (error) {
            console.error("Error deleting prediction:", error);
            alert("Failed to delete prediction. Please try again.");
        }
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
                                    Prediction History
                                </h1>
                                <p style={{
                                    fontSize: '16px',
                                    color: '#6b7280',
                                    margin: 0,
                                    fontWeight: '500'
                                }}>
                                    View student academic performance predictions • Total Records: <span style={{
                                        fontWeight: '700',
                                        color: '#667eea'
                                    }}>{filteredPredictions.length}</span>
                                </p>
                            </div>

                            {/* Search Box */}
                            <div style={{ flex: 1, maxWidth: '400px', minWidth: '280px' }}>
                                <div style={{ position: 'relative' }}>
                                    <input
                                        type="text"
                                        placeholder="Search predictions..."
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
                                Loading predictions...
                            </p>
                        </div>
                    ) : filteredPredictions.length === 0 ? (
                        <div style={{
                            textAlign: 'center',
                            padding: '100px 40px',
                            background: 'rgba(255, 255, 255, 0.95)',
                            borderRadius: '24px',
                            boxShadow: '0 20px 60px rgba(0, 0, 0, 0.15)'
                        }}>
                            <div style={{ fontSize: '64px', marginBottom: '20px' }}>📊</div>
                            <h3 style={{ color: '#1a2332', fontSize: '28px', fontWeight: '700', marginBottom: '12px' }}>
                                No Predictions Found
                            </h3>
                            <p style={{ color: '#6b7280', fontSize: '16px' }}>
                                {searchTerm ? 'Try adjusting your search terms' : 'No prediction records are available yet'}
                            </p>
                        </div>
                    ) : (
                        <>
                            {/* Predictions Grid */}
                            <div style={{
                                display: 'grid',
                                gridTemplateColumns: 'repeat(auto-fill, minmax(350px, 1fr))',
                                gap: '30px',
                                marginBottom: '40px'
                            }}>
                                {currentPredictions.map((item, index) => (
                                    <div
                                        key={item._id}
                                        style={{
                                            background: 'rgba(255, 255, 255, 0.95)',
                                            borderRadius: '24px',
                                            overflow: 'hidden',
                                            boxShadow: '0 10px 30px rgba(0, 0, 0, 0.1)',
                                            transition: 'all 0.3s',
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
                                    >
                                        {/* Card Header with Gradient */}
                                        <div style={{
                                            background: item.predicted_class === "Dropout"
                                                ? 'linear-gradient(135deg, #ef4444 0%, #dc2626 100%)'
                                                : 'linear-gradient(135deg, #10b981 0%, #059669 100%)',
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
                                                #{indexOfFirst + index + 1}
                                            </div>

                                            <h3 style={{
                                                fontSize: '22px',
                                                fontWeight: '700',
                                                color: '#fff',
                                                margin: '0 0 12px 0',
                                                lineHeight: '1.3'
                                            }}>
                                                Admin Name : {admin.name || "Unknown"}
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
                                                    {item.predicted_class === "Dropout" ? "⚠️ At Risk" : "✅ On Track"}
                                                </span>
                                            </div>
                                        </div>

                                        {/* Card Body */}
                                        <div style={{
                                            padding: '24px 30px 30px 30px',
                                            marginTop: '-50px',
                                            position: 'relative'
                                        }}>
                                            {/* Prediction Info Card */}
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
                                                        background: item.predicted_class === "Dropout"
                                                            ? 'linear-gradient(135deg, #ef4444 0%, #dc2626 100%)'
                                                            : 'linear-gradient(135deg, #10b981 0%, #059669 100%)',
                                                        borderRadius: '12px',
                                                        display: 'flex',
                                                        alignItems: 'center',
                                                        justifyContent: 'center',
                                                        fontSize: '20px'
                                                    }}>
                                                        {item.predicted_class === "Dropout" ? "⚠️" : "✅"}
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
                                                            Prediction Result
                                                        </p>
                                                        <p style={{
                                                            margin: 0,
                                                            fontSize: '15px',
                                                            color: item.predicted_class === "Dropout" ? "#ef4444" : "#10b981",
                                                            fontWeight: '700'
                                                        }}>
                                                            {item.predicted_class}
                                                        </p>
                                                    </div>
                                                </div>

                                                <div style={{
                                                    padding: '10px 12px',
                                                    background: '#f9fafb',
                                                    borderRadius: '10px',
                                                    display: 'flex',
                                                    alignItems: 'center',
                                                    gap: '8px'
                                                }}>
                                                   
                                                    <div>
                                                        <p style={{
                                                            margin: '0 0 2px 0',
                                                            fontSize: '11px',
                                                            color: '#9ca3af',
                                                            fontWeight: '600',
                                                            textTransform: 'uppercase'
                                                        }}>
                                                            Prediction Date
                                                        </p>
                                                        <p style={{
                                                            margin: 0,
                                                            fontSize: '13px',
                                                            color: '#6b7280',
                                                            fontWeight: '600'
                                                        }}>
                                                            {new Date(item.prediction_timestamp).toLocaleString()}
                                                        </p>
                                                    </div>
                                                </div>
                                            </div>

                                            {/* Status Badge */}
                                            
                                               <button
                        onClick={() => handleDelete(item._id)}
                        style={{
                          width: '100%',
                          padding: '14px 20px',
                          background: 'linear-gradient(135deg, #ef4444 0%, #dc2626 100%)',
                          color: '#fff',
                          border: 'none',
                          borderRadius: '12px',
                          fontSize: '13px',
                          fontWeight: '700',
                          textTransform: 'uppercase',
                          letterSpacing: '0.5px',
                          cursor: 'pointer',
                          transition: 'all 0.3s',
                          boxShadow: '0 4px 12px rgba(239, 68, 68, 0.3)',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          gap: '8px'
                        }}
                        onMouseOver={(e) => {
                          e.target.style.transform = 'translateY(-2px)';
                          e.target.style.boxShadow = '0 8px 20px rgba(239, 68, 68, 0.4)';
                        }}
                        onMouseOut={(e) => {
                          e.target.style.transform = 'translateY(0)';
                          e.target.style.boxShadow = '0 4px 12px rgba(239, 68, 68, 0.3)';
                        }}
                      >
                        Delete Prediction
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