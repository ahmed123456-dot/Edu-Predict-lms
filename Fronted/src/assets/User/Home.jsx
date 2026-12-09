import React, { useState, useEffect } from 'react';

export const HomePage = () => {
    const [users, setUsers] = useState([]);
    const [teachers, setTeachers] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchUsers();
        fetchTeachers();
    }, []);

    const fetchTeachers = async () => {
        try {
            const res = await fetch("https://edu-predict-backend.vercel.app/api/teachers/");
            const data = await res.json();
            setTeachers(data.teachers || []);
        } catch (err) {
            console.error("Error fetching teachers:", err);
        } finally {
            setLoading(false);
        }
    };

    const fetchUsers = async () => {
        try {
            const res = await fetch("https://edu-predict-backend.vercel.app/api/users/");
            const data = await res.json();
            setUsers(data.users || []);
        } catch (err) {
            console.error("Error fetching users:", err);
        } finally {
            setLoading(false);
        }
    };

    const features = [
        { title: 'Expert Instructors', description: 'Learn from industry professionals with years of experience', icon: '🎓' },
        { title: 'Flexible Learning', description: 'Study at your own pace with 24/7 access to course materials', icon: '⏰' },
        { title: 'Interactive Content', description: 'Engage with video lectures, quizzes, and hands-on projects', icon: '🎯' },
        { title: 'Certification', description: 'Earn recognized certificates upon course completion', icon: '📜' }
    ];

    return (
        <div style={{
            minHeight: '100vh',
            background: '#fafbfc',
            fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif'
        }}>
            {/* Hero Section */}
            <section style={{
                background: 'linear-gradient(135deg, #6366f1 0%, #8b5cf6 50%, #d946ef 100%)',
                padding: '120px 50px 100px',
                position: 'relative',
                overflow: 'hidden'
            }}>
                <div style={{
                    position: 'absolute',
                    top: 0,
                    left: 0,
                    right: 0,
                    bottom: 0,
                    background: 'radial-gradient(circle at 20% 50%, rgba(255, 255, 255, 0.1) 0%, transparent 50%), radial-gradient(circle at 80% 80%, rgba(255, 255, 255, 0.1) 0%, transparent 50%)',
                    opacity: 0.6
                }}></div>
                <div style={{ maxWidth: '1400px', margin: '0 auto', position: 'relative', zIndex: 1 }}>
                    <div style={{ maxWidth: '750px' }}>
                        <h1 style={{
                            fontSize: '64px',
                            fontWeight: '800',
                            color: 'white',
                            margin: '0 0 28px 0',
                            lineHeight: '1.1',
                            letterSpacing: '-2px'
                        }}>
                            Transform Your Future with Quality Education
                        </h1>
                        <p style={{
                            fontSize: '21px',
                            color: 'rgba(255, 255, 255, 0.95)',
                            margin: '0 0 44px 0',
                            lineHeight: '1.7',
                            fontWeight: '400'
                        }}>
                            Access world-class courses from expert instructors. Learn at your own pace and achieve your goals with our comprehensive learning platform.
                        </p>
                        <div style={{ display: 'flex', gap: '18px', flexWrap: 'wrap' }}>
                            <a href="/courses" style={{
                                textDecoration: 'none',
                                background: 'white',
                                color: '#6366f1',
                                padding: '18px 44px',
                                borderRadius: '12px',
                                fontSize: '17px',
                                fontWeight: '600',
                                boxShadow: '0 8px 30px rgba(0, 0, 0, 0.2)',
                                transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
                                display: 'inline-block'
                            }}
                                onMouseOver={(e) => {
                                    e.currentTarget.style.transform = 'translateY(-3px)';
                                    e.currentTarget.style.boxShadow = '0 12px 40px rgba(0, 0, 0, 0.25)';
                                }}
                                onMouseOut={(e) => {
                                    e.currentTarget.style.transform = 'translateY(0)';
                                    e.currentTarget.style.boxShadow = '0 8px 30px rgba(0, 0, 0, 0.2)';
                                }}
                            >
                                Explore Courses
                            </a>
                            <a href="/about" style={{
                                textDecoration: 'none',
                                background: 'rgba(255, 255, 255, 0.15)',
                                color: 'white',
                                padding: '18px 44px',
                                borderRadius: '12px',
                                fontSize: '17px',
                                fontWeight: '600',
                                border: '2px solid rgba(255, 255, 255, 0.4)',
                                backdropFilter: 'blur(10px)',
                                transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
                                display: 'inline-block'
                            }}
                                onMouseOver={(e) => {
                                    e.currentTarget.style.background = 'rgba(255, 255, 255, 0.25)';
                                    e.currentTarget.style.transform = 'translateY(-3px)';
                                    e.currentTarget.style.borderColor = 'rgba(255, 255, 255, 0.6)';
                                }}
                                onMouseOut={(e) => {
                                    e.currentTarget.style.background = 'rgba(255, 255, 255, 0.15)';
                                    e.currentTarget.style.transform = 'translateY(0)';
                                    e.currentTarget.style.borderColor = 'rgba(255, 255, 255, 0.4)';
                                }}
                            >
                                Learn More
                            </a>
                        </div>
                    </div>
                </div>
            </section>

            {/* Stats Section */}
            <section style={{
                background: 'white',
                padding: '70px 50px',
                boxShadow: '0 1px 3px rgba(0, 0, 0, 0.05)'
            }}>
                <div style={{ maxWidth: '1400px', margin: '0 auto' }}>
                    <div style={{
                        display: 'grid',
                        gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
                        gap: '50px'
                    }}>
                        <div style={{ textAlign: 'center' }}>
                            <h3 style={{
                                fontSize: '56px',
                                fontWeight: '800',
                                background: 'linear-gradient(135deg, #6366f1 0%, #8b5cf6 100%)',
                                WebkitBackgroundClip: 'text',
                                WebkitTextFillColor: 'transparent',
                                margin: '0 0 10px 0',
                                letterSpacing: '-1px'
                            }}>
                                {users.length}
                            </h3>
                            <p style={{
                                fontSize: '17px',
                                color: '#64748b',
                                margin: 0,
                                fontWeight: '500',
                                letterSpacing: '0.3px'
                            }}>
                                Active Students
                            </p>
                        </div>

                        <div style={{ textAlign: 'center' }}>
                            <h3 style={{
                                fontSize: '56px',
                                fontWeight: '800',
                                background: 'linear-gradient(135deg, #6366f1 0%, #8b5cf6 100%)',
                                WebkitBackgroundClip: 'text',
                                WebkitTextFillColor: 'transparent',
                                margin: '0 0 10px 0',
                                letterSpacing: '-1px'
                            }}>
                                {teachers.length}
                            </h3>
                            <p style={{
                                fontSize: '17px',
                                color: '#64748b',
                                margin: 0,
                                fontWeight: '500',
                                letterSpacing: '0.3px'
                            }}>
                                Expert Instructors
                            </p>
                        </div>

                        <div style={{ textAlign: 'center' }}>
                            <h3 style={{
                                fontSize: '56px',
                                fontWeight: '800',
                                background: 'linear-gradient(135deg, #6366f1 0%, #8b5cf6 100%)',
                                WebkitBackgroundClip: 'text',
                                WebkitTextFillColor: 'transparent',
                                margin: '0 0 10px 0',
                                letterSpacing: '-1px'
                            }}>
                                {teachers.length}
                            </h3>
                            <p style={{
                                fontSize: '17px',
                                color: '#64748b',
                                margin: 0,
                                fontWeight: '500',
                                letterSpacing: '0.3px'
                            }}>
                                Online Courses
                            </p>
                        </div>

                        <div style={{ textAlign: 'center' }}>
                            <h3 style={{
                                fontSize: '56px',
                                fontWeight: '800',
                                background: 'linear-gradient(135deg, #6366f1 0%, #8b5cf6 100%)',
                                WebkitBackgroundClip: 'text',
                                WebkitTextFillColor: 'transparent',
                                margin: '0 0 10px 0',
                                letterSpacing: '-1px'
                            }}>
                                95%
                            </h3>
                            <p style={{
                                fontSize: '17px',
                                color: '#64748b',
                                margin: 0,
                                fontWeight: '500',
                                letterSpacing: '0.3px'
                            }}>
                                Success Rate
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Popular Instructors */}
            <section style={{ padding: '90px 50px', background: '#fafbfc' }}>
                <div style={{ maxWidth: '1400px', margin: '0 auto' }}>
                    <div style={{ textAlign: 'center', marginBottom: '70px' }}>
                        <h2 style={{
                            fontSize: '48px',
                            fontWeight: '800',
                            color: '#0f172a',
                            margin: '0 0 18px 0',
                            letterSpacing: '-1.5px'
                        }}>
                            Popular Instructors
                        </h2>
                        <p style={{
                            fontSize: '19px',
                            color: '#64748b',
                            margin: 0,
                            fontWeight: '400'
                        }}>
                            Learn from the best educators in their fields
                        </p>
                    </div>

                    <div style={{
                        display: 'grid',
                        gridTemplateColumns: 'repeat(auto-fill, minmax(350px, 2fr))',
                        gap: '32px'
                    }}>
                        {teachers
                            .sort((a, b) => b.rating - a.rating)   // Descending order
                            .slice(0, 3)                            // Limit 3
                            .map((instructor, idx) => (
                                <div key={idx} style={{
                                    background: 'white',
                                    borderRadius: '20px',
                                    padding: '28px',
                                    border: '1px solid #e2e8f0',
                                    transition: 'all 0.4s cubic-bezier(0.4, 0, 0.2, 1)',
                                    cursor: 'pointer',
                                    textAlign: 'center',
                                    boxShadow: '0 1px 3px rgba(0, 0, 0, 0.05)'
                                }}
                                    onMouseOver={(e) => {
                                        e.currentTarget.style.transform = 'translateY(-10px)';
                                        e.currentTarget.style.boxShadow = '0 25px 50px rgba(99, 102, 241, 0.12)';
                                        e.currentTarget.style.borderColor = '#c7d2fe';
                                    }}
                                    onMouseOut={(e) => {
                                        e.currentTarget.style.transform = 'translateY(0)';
                                        e.currentTarget.style.boxShadow = '0 1px 3px rgba(0, 0, 0, 0.05)';
                                        e.currentTarget.style.borderColor = '#e2e8f0';
                                    }}
                                >
                                    <div style={{
                                        width: '100%',
                                        height: '220px',
                                        position: 'relative',
                                        borderRadius: '16px',
                                        marginBottom: '24px',
                                        overflow: 'hidden',
                                        background: 'linear-gradient(135deg, #f0f9ff 0%, #e0e7ff 100%)'
                                    }}>
                                        <img
                                            src="https://thumbs.dreamstime.com/b/teacher-instructor-line-icon-outline-vector-sign-linear-style-pictogram-isolated-white-presenter-symbol-logo-illustration-92665319.jpg"
                                            alt={instructor.Name}
                                            style={{
                                                width: '100%',
                                                height: '100%',
                                                objectFit: 'cover',
                                                objectPosition: 'center'
                                            }}
                                        />
                                    </div>

                                    <h3 style={{
                                        fontSize: '22px',
                                        fontWeight: '700',
                                        color: '#0f172a',
                                        margin: '0 0 10px 0',
                                        letterSpacing: '-0.5px'
                                    }}>
                                        {instructor.Name}
                                    </h3>
                                    <p style={{
                                        fontSize: '16px',
                                        color: '#6366f1',
                                        margin: '0 0 20px 0',
                                        fontWeight: '600'
                                    }}>
                                        {instructor.Category}
                                    </p>
                                    <div style={{
                                        display: 'flex',
                                        justifyContent: 'center',
                                        gap: '32px',
                                        paddingTop: '20px',
                                        borderTop: '1px solid #f1f5f9'
                                    }}>
                                        <div>
                                            <p style={{
                                                fontSize: '13px',
                                                color: '#94a3b8',
                                                margin: '0 0 6px 0',
                                                textTransform: 'uppercase',
                                                letterSpacing: '0.5px',
                                                fontWeight: '600'
                                            }}>
                                                Students
                                            </p>
                                            <p style={{
                                                fontSize: '20px',
                                                fontWeight: '700',
                                                color: '#0f172a',
                                                margin: 0
                                            }}>
                                                {users.filter(u => u.category === instructor.Category).length}
                                            </p>
                                        </div>
                                        <div>
                                            <p style={{
                                                fontSize: '13px',
                                                color: '#94a3b8',
                                                margin: '0 0 6px 0',
                                                textTransform: 'uppercase',
                                                letterSpacing: '0.5px',
                                                fontWeight: '600'
                                            }}>
                                                Rating
                                            </p>
                                            <p style={{
                                                fontSize: '20px',
                                                fontWeight: '700',
                                                color: '#0f172a',
                                                margin: 0
                                            }}>
                                                {instructor.rating} ⭐
                                            </p>
                                        </div>
                                    </div>
                                </div>
                            ))}
                    </div>
                </div>
            </section>

            {/* Popular Courses */}
            <section style={{ padding: '90px 50px', background: 'white' }}>
                <div style={{ maxWidth: '1400px', margin: '0 auto' }}>
                    <div style={{ textAlign: 'center', marginBottom: '70px' }}>
                        <h2 style={{
                            fontSize: '48px',
                            fontWeight: '800',
                            color: '#0f172a',
                            margin: '0 0 18px 0',
                            letterSpacing: '-1.5px'
                        }}>
                            Popular Courses
                        </h2>
                        <p style={{
                            fontSize: '19px',
                            color: '#64748b',
                            margin: 0,
                            fontWeight: '400'
                        }}>
                            Discover our most enrolled courses across various subjects
                        </p>
                    </div>

                    <div style={{
                        display: 'grid',
                        gridTemplateColumns: 'repeat(auto-fill, minmax(350px, 1fr))',
                        gap: '32px'
                    }}>
                        {teachers
                            .sort((a, b) => b.rating - a.rating)   // Descending order
                            .slice(0, 3)                            // Limit 3
                            .map((course, idx) => (
                                <div key={idx} style={{
                                    background: 'white',
                                    borderRadius: '20px',
                                    border: '1px solid #e2e8f0',
                                    overflow: 'hidden',
                                    transition: 'all 0.4s cubic-bezier(0.4, 0, 0.2, 1)',
                                    cursor: 'pointer',
                                    boxShadow: '0 1px 3px rgba(0, 0, 0, 0.05)'
                                }}
                                    onMouseOver={(e) => {
                                        e.currentTarget.style.transform = 'translateY(-10px)';
                                        e.currentTarget.style.boxShadow = '0 25px 50px rgba(99, 102, 241, 0.12)';
                                        e.currentTarget.style.borderColor = '#c7d2fe';
                                    }}
                                    onMouseOut={(e) => {
                                        e.currentTarget.style.transform = 'translateY(0)';
                                        e.currentTarget.style.boxShadow = '0 1px 3px rgba(0, 0, 0, 0.05)';
                                        e.currentTarget.style.borderColor = '#e2e8f0';
                                    }}
                                >
                                    <div style={{
                                        width: '100%',
                                        height: '220px',
                                        position: 'relative',
                                        overflow: 'hidden',
                                        background: 'linear-gradient(135deg, #e0e7ff 0%, #ddd6fe 100%)'
                                    }}>
                                        <img
                                            src="https://cdn.pixabay.com/photo/2022/03/16/09/19/virtual-7071998_1280.png"
                                            alt={course.Category}
                                            style={{
                                                width: '100%',
                                                height: '100%',
                                                objectFit: 'cover',
                                                objectPosition: 'center'
                                            }}
                                        />
                                    </div>

                                    <div style={{ padding: '28px' }}>
                                        <div style={{
                                            display: 'inline-block',
                                            padding: '6px 14px',
                                            background: (() => {
                                                const count = users.filter(u => u.category === course.Category).length;
                                                if (count >= 2) return '#fce7f3';
                                                if (count === 1) return '#dbeafe';
                                                return '#dcfce7';
                                            })(),
                                            color: (() => {
                                                const count = users.filter(u => u.category === course.Category).length;
                                                if (count >= 2) return '#9f1239';
                                                if (count === 1) return '#1e40af';
                                                return '#166534';
                                            })(),
                                            borderRadius: '8px',
                                            fontSize: '13px',
                                            fontWeight: '700',
                                            marginBottom: '16px',
                                            textTransform: 'uppercase',
                                            letterSpacing: '0.5px'
                                        }}>
                                            {(() => {
                                                const count = users.filter(u => u.category === course.Category).length;
                                                if (count >= 2) return "Advanced";
                                                if (count === 1) return "Intermediate";
                                                return "Beginner";
                                            })()}
                                        </div>
                                        <h3 style={{
                                            fontSize: '22px',
                                            fontWeight: '700',
                                            color: '#0f172a',
                                            margin: '0 0 10px 0',
                                            letterSpacing: '-0.5px'
                                        }}>
                                            {course.Category}
                                        </h3>
                                        <p style={{
                                            fontSize: '15px',
                                            color: '#64748b',
                                            margin: '0 0 20px 0',
                                            fontWeight: '500'
                                        }}>
                                            by {course.Name}
                                        </p>
                                        <div style={{
                                            display: 'flex',
                                            justifyContent: 'space-between',
                                            paddingTop: '20px',
                                            borderTop: '1px solid #f1f5f9',
                                            fontSize: '14px',
                                            color: '#64748b',
                                            fontWeight: '500'
                                        }}>
                                            <span>
                                                {users.filter(u => u.category === course.Category).length} students
                                            </span>
                                            <span>
                                                {new Date(course.End_Date).toLocaleDateString('en-US', { month: 'short', year: 'numeric' })}
                                            </span>
                                        </div>
                                    </div>
                                </div>
                            ))}
                    </div>

                    <div style={{ textAlign: 'center', marginTop: '60px' }}>
                        <a href="/courses" style={{
                            textDecoration: 'none',
                            display: 'inline-block',
                            background: 'linear-gradient(135deg, #6366f1 0%, #8b5cf6 100%)',
                            color: 'white',
                            padding: '16px 48px',
                            borderRadius: '12px',
                            fontSize: '17px',
                            fontWeight: '600',
                            boxShadow: '0 8px 24px rgba(99, 102, 241, 0.25)',
                            transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)'
                        }}
                            onMouseOver={(e) => {
                                e.currentTarget.style.transform = 'translateY(-3px)';
                                e.currentTarget.style.boxShadow = '0 12px 32px rgba(99, 102, 241, 0.35)';
                            }}
                            onMouseOut={(e) => {
                                e.currentTarget.style.transform = 'translateY(0)';
                                e.currentTarget.style.boxShadow = '0 8px 24px rgba(99, 102, 241, 0.25)';
                            }}
                        >
                            View All Courses
                        </a>
                    </div>
                </div>
            </section>

            {/* Features */}
            <section style={{ padding: '90px 50px', background: '#fafbfc' }}>
                <div style={{ maxWidth: '1400px', margin: '0 auto' }}>
                    <div style={{ textAlign: 'center', marginBottom: '70px' }}>
                        <h2 style={{
                            fontSize: '48px',
                            fontWeight: '800',
                            color: '#0f172a',
                            margin: '0 0 18px 0',
                            letterSpacing: '-1.5px'
                        }}>
                            Why Choose EduManage
                        </h2>
                        <p style={{
                            fontSize: '19px',
                            color: '#64748b',
                            margin: 0,
                            fontWeight: '400'
                        }}>
                            Everything you need for a successful learning journey
                        </p>
                    </div>

                    <div style={{
                        display: 'grid',
                        gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
                        gap: '32px'
                    }}>
                        {features.map((feature, idx) => (
                            <div key={idx} style={{
                                background: 'white',
                                borderRadius: '20px',
                                padding: '40px 32px',
                                border: '1px solid #e2e8f0',
                                textAlign: 'center',
                                transition: 'all 0.4s cubic-bezier(0.4, 0, 0.2, 1)',
                                boxShadow: '0 1px 3px rgba(0, 0, 0, 0.05)'
                            }}
                                onMouseOver={(e) => {
                                    e.currentTarget.style.transform = 'translateY(-10px)';
                                    e.currentTarget.style.boxShadow = '0 25px 50px rgba(99, 102, 241, 0.12)';
                                    e.currentTarget.style.borderColor = '#c7d2fe';
                                }}
                                onMouseOut={(e) => {
                                    e.currentTarget.style.transform = 'translateY(0)';
                                    e.currentTarget.style.boxShadow = '0 1px 3px rgba(0, 0, 0, 0.05)';
                                    e.currentTarget.style.borderColor = '#e2e8f0';
                                }}
                            >
                                <div style={{
                                    fontSize: '56px',
                                    marginBottom: '24px',
                                    lineHeight: '1'
                                }}>
                                    {feature.icon}
                                </div>
                                <h3 style={{
                                    fontSize: '22px',
                                    fontWeight: '700',
                                    color: '#0f172a',
                                    margin: '0 0 14px 0',
                                    letterSpacing: '-0.5px'
                                }}>
                                    {feature.title}
                                </h3>
                                <p style={{
                                    fontSize: '16px',
                                    color: '#64748b',
                                    margin: 0,
                                    lineHeight: '1.7',
                                    fontWeight: '400'
                                }}>
                                    {feature.description}
                                </p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>


            {/* Footer */}


        </div>
    )
}




export default HomePage;