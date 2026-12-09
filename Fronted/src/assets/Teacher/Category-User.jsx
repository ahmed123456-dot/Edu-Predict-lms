import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router';

export const CategoryUsers = () => {
    const [users, setUsers] = useState([]);
    const [loading, setLoading] = useState(true);
    const [searchTerm, setSearchTerm] = useState('');
    const [currentPage, setCurrentPage] = useState(1);
    const itemsPerPage = 6;
    const navigate = useNavigate();
    
    const [teacher, setTeachers] = useState({
        id: '',
        Name: '',
        Email: '',
        Category: '',
        Description: '',
        Status: '',
        Start_Date: '',
        End_Date: ''
    });

    useEffect(() => {
        const id = sessionStorage.getItem('id');
        const Name = sessionStorage.getItem('name');
        const Email = sessionStorage.getItem('email');
        const Category = sessionStorage.getItem('category');
        const Description = sessionStorage.getItem('description');
        const Status = sessionStorage.getItem('status');
        const Start_Date = sessionStorage.getItem('start_date');
        const End_Date = sessionStorage.getItem('end_date');

        if (!Email) {
            navigate('/Teacher-Login');
        } else {
            setTeachers({ id, Name, Email, Category, Description, Status, Start_Date, End_Date });
        }
    }, [navigate]);

    useEffect(() => {
        if (teacher.Category) {
            fetchusers();
        }
    }, [teacher.Category]);

   const fetchusers = async () => {
    setLoading(true);

    try {
        const res = await fetch("https://edu-predict-backend.vercel.app/api/users/");
        if (!res.ok) throw new Error("Failed to fetch users");

        const data = await res.json();
        let allusers = data.users || [];

        // Filter by category + role = 0
        const filtered = allusers
            .filter(u => u.category === teacher.Category)
            .filter(u => u.role === 0);

        setUsers(filtered);
    } catch (err) {
        console.error("Error fetching users:", err);
    } finally {
        setLoading(false);
    }
};


    const deleteUser = async (id) => {
        if (!window.confirm("Are you sure you want to delete this user?")) return;

        try {
            const res = await fetch(`https://edu-predict-backend.vercel.app/api/users/${id}`, {
                method: "DELETE",
            });

            if (!res.ok) throw new Error("Failed to delete User");

            alert("User deleted successfully!");
            fetchusers();
        } catch (err) {
            console.error("Error deleting user:", err);
            alert("Failed to delete user. Please try again.");
        }
    };

    const filteredUsers = users.filter(user =>
        user.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        user.category.toLowerCase().includes(searchTerm.toLowerCase()) ||
        user.email.toLowerCase().includes(searchTerm.toLowerCase())
    );

    // Pagination logic
    const totalPages = Math.ceil(filteredUsers.length / itemsPerPage);
    const startIndex = (currentPage - 1) * itemsPerPage;
    const endIndex = startIndex + itemsPerPage;
    const currentUsers = filteredUsers.slice(startIndex, endIndex);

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
                                    My Students
                                </h1>
                                <p style={{
                                    fontSize: '16px',
                                    color: '#6b7280',
                                    margin: 0,
                                    fontWeight: '500'
                                }}>
                                    Manage and view students enrolled in {teacher.Category || 'your course'} • Total Students: <span style={{
                                            fontWeight: '700',
                                            color: '#667eea'
                                        }}>{filteredUsers.length}</span>
                                </p>
                            </div>

                            {/* Search Box */}
                            <div style={{ flex: 1, maxWidth: '400px', minWidth: '280px' }}>
                                <div style={{ position: 'relative' }}>
                                    <input
                                        type="text"
                                        placeholder="Search students..."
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
                                Loading students data...
                            </p>
                        </div>
                    ) : filteredUsers.length === 0 ? (
                        <div style={{
                            textAlign: 'center',
                            padding: '100px 40px',
                            background: 'rgba(255, 255, 255, 0.95)',
                            borderRadius: '24px',
                            boxShadow: '0 20px 60px rgba(0, 0, 0, 0.15)'
                        }}>
                            <div style={{ fontSize: '64px', marginBottom: '20px' }}>👥</div>
                            <h3 style={{ color: '#1a2332', fontSize: '28px', fontWeight: '700', marginBottom: '12px' }}>
                                No Students Found
                            </h3>
                            <p style={{ color: '#6b7280', fontSize: '16px' }}>
                                {searchTerm ? 'Try adjusting your search terms' : 'No students are enrolled in this course yet'}
                            </p>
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
                                                }}>Student Name</th>
                                                <th style={{
                                                    padding: '20px 24px',
                                                    textAlign: 'left',
                                                    fontWeight: '700',
                                                    fontSize: '13px',
                                                    letterSpacing: '1px',
                                                    textTransform: 'uppercase',
                                                    color: '#fff'
                                                }}>Email</th>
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
                                                }}>Age</th>
                                                <th style={{
                                                    padding: '20px 24px',
                                                    textAlign: 'left',
                                                    fontWeight: '700',
                                                    fontSize: '13px',
                                                    letterSpacing: '1px',
                                                    textTransform: 'uppercase',
                                                    color: '#fff'
                                                }}>Status</th>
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
                                            {currentUsers.map((user, index) => (
                                                <tr key={user.id || user._id} style={{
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
                                                        {user.name}
                                                    </td>
                                                    <td style={{
                                                        padding: '24px',
                                                        fontSize: '14px',
                                                        color: '#6b7280',
                                                        fontWeight: '500'
                                                    }}>
                                                        {user.email}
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
                                                            {user.category}
                                                        </span>
                                                    </td>
                                                    <td style={{
                                                        padding: '24px',
                                                        fontSize: '14px'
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
                                                            {user.age}
                                                        </span>
                                                    </td>
                                                      <td style={{
                                                        padding: '24px',
                                                        fontSize: '14px'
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
                                                            User
                                                        </span>
                                                    </td>
                                                    <td style={{
                                                        padding: '24px',
                                                        textAlign: 'center'
                                                    }}>
                                                        <button
                                                            onClick={() => deleteUser(user._id || user.id)}
                                                            style={{
                                                                padding: '10px 20px',
                                                                background: '#fff',
                                                                color: '#ef4444',
                                                                border: '2px solid #ef4444',
                                                                borderRadius: '10px',
                                                                fontSize: '13px',
                                                                fontWeight: '700',
                                                                cursor: 'pointer',
                                                                transition: 'all 0.3s',
                                                                textTransform: 'uppercase',
                                                                letterSpacing: '0.5px'
                                                            }}
                                                            onMouseOver={(e) => {
                                                                e.target.style.background = '#ef4444';
                                                                e.target.style.color = '#fff';
                                                                e.target.style.transform = 'translateY(-2px)';
                                                                e.target.style.boxShadow = '0 4px 12px rgba(239, 68, 68, 0.3)';
                                                            }}
                                                            onMouseOut={(e) => {
                                                                e.target.style.background = '#fff';
                                                                e.target.style.color = '#ef4444';
                                                                e.target.style.transform = 'translateY(0)';
                                                                e.target.style.boxShadow = 'none';
                                                            }}
                                                        >
                                                            Delete
                                                        </button>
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