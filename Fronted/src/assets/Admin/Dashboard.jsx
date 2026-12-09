import React, { useState, useEffect } from 'react';
import { BarChart, Bar, LineChart, Line, PieChart, Pie, Cell, AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';

const AdminDashboard = () => {
  const [users, setUsers] = useState([]);
  const [teachers, setTeachers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [user, setUser] = useState({
    name: "",
    email: "",
    role: "",
  });

  useEffect(() => {
    const name = sessionStorage.getItem("name");
    const email = sessionStorage.getItem("email");
    const role = sessionStorage.getItem("role");
    
    if (email) {
      setUser({ name, email, role });
    }
    
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const [usersRes, teachersRes] = await Promise.all([
        fetch("https://edu-predict-backend.vercel.app/api/users/"),
        fetch("https://edu-predict-backend.vercel.app/api/teachers/")
      ]);
      
      const usersData = await usersRes.json();
      const teachersData = await teachersRes.json();
      
      setUsers(usersData.users || []);
      setTeachers(teachersData.teachers || []);
    } catch (err) {
      console.error("Error fetching data:", err);
    } finally {
      setLoading(false);
    }
  };

  // Calculate statistics
  const totalStudents = users.length;
  const totalTeachers = teachers.length;
  const totalCourses = teachers.length;
  const activeEnrollments = users.reduce((sum, user) => sum + (user.category ? 1 : 0), 0);

  // Teacher vs Students data
  const teacherStudentData = teachers.map(teacher => ({
    teacher: teacher.Name.split(' ')[0], // First name only for readability
    students: users.filter(u => u.category === teacher.Category).length,
    category: teacher.Category
  })).sort((a, b) => b.students - a.students);

  // Category distribution
  const categoryDistribution = teachers.map(teacher => {
    const studentCount = users.filter(u => u.category === teacher.Category).length;
    return {
      name: teacher.Category,
      value: studentCount,
      percentage: totalStudents > 0 ? ((studentCount / totalStudents) * 100).toFixed(1) : 0
    };
  }).filter(cat => cat.value > 0);

  // Enrollment growth (simulated monthly data)
  const enrollmentGrowth = [
    { month: 'Jan', students: Math.floor(totalStudents * 0.4), teachers: Math.floor(totalTeachers * 0.6) },
    { month: 'Feb', students: Math.floor(totalStudents * 0.55), teachers: Math.floor(totalTeachers * 0.7) },
    { month: 'Mar', students: Math.floor(totalStudents * 0.68), teachers: Math.floor(totalTeachers * 0.8) },
    { month: 'Apr', students: Math.floor(totalStudents * 0.78), teachers: Math.floor(totalTeachers * 0.9) },
    { month: 'May', students: Math.floor(totalStudents * 0.88), teachers: totalTeachers },
    { month: 'Jun', students: totalStudents, teachers: totalTeachers }
  ];

  // Course activity levels
  const courseActivity = teachers.map(teacher => {
    const studentCount = users.filter(u => u.category === teacher.Category).length;
    let status = 'Low';
    if (studentCount >= 3) status = 'High';
    else if (studentCount >= 1) status = 'Medium';
    return { status, count: 1 };
  }).reduce((acc, curr) => {
    const existing = acc.find(item => item.status === curr.status);
    if (existing) existing.count += 1;
    else acc.push({ status: curr.status, count: 1 });
    return acc;
  }, []);

  const COLORS = {
    primary: '#667eea',
    secondary: '#764ba2',
    accent1: '#f093fb',
    accent2: '#4facfe',
    success: '#10b981',
    warning: '#f59e0b',
    danger: '#ef4444'
  };

  const CHART_COLORS = ['#667eea', '#764ba2', '#f093fb', '#4facfe', '#a78bfa', '#fb7185'];

  const StatCard = ({ title, value, subtitle, icon, trend }) => (
    <div style={{
      background: 'white',
      borderRadius: '20px',
      padding: '32px',
      border: '1px solid #e2e8f0',
      transition: 'all 0.3s',
      position: 'relative',
      overflow: 'hidden'
    }}
      onMouseOver={(e) => {
        e.currentTarget.style.transform = 'translateY(-6px)';
        e.currentTarget.style.boxShadow = '0 20px 40px rgba(102, 126, 234, 0.2)';
      }}
      onMouseOut={(e) => {
        e.currentTarget.style.transform = 'translateY(0)';
        e.currentTarget.style.boxShadow = 'none';
      }}
    >
      <div style={{
        position: 'absolute',
        top: -20,
        right: -20,
        width: 100,
        height: 100,
        borderRadius: '50%',
        background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
        opacity: 0.05
      }}></div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', position: 'relative', zIndex: 1 }}>
        <div style={{ flex: 1 }}>
          <p style={{
            fontSize: '14px',
            color: '#64748b',
            margin: '0 0 12px 0',
            fontWeight: '600',
            textTransform: 'uppercase',
            letterSpacing: '0.5px'
          }}>
            {title}
          </p>
          <h3 style={{
            fontSize: '42px',
            fontWeight: '800',
            background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            margin: '0 0 8px 0',
            lineHeight: 1
          }}>
            {value}
          </h3>
          {subtitle && (
            <p style={{
              fontSize: '14px',
              color: '#94a3b8',
              margin: 0
            }}>
              {subtitle}
            </p>
          )}
          {trend && (
            <div style={{
              marginTop: '12px',
              display: 'inline-block',
              padding: '4px 12px',
              background: trend > 0 ? '#dcfce7' : '#fee2e2',
              color: trend > 0 ? '#166534' : '#991b1b',
              borderRadius: '20px',
              fontSize: '12px',
              fontWeight: '600'
            }}>
              {trend > 0 ? '↑' : '↓'} {Math.abs(trend)}%
            </div>
          )}
        </div>
        <div style={{
          fontSize: '48px',
          opacity: 0.8,
          filter: 'grayscale(20%)'
        }}>
          {icon}
        </div>
      </div>
    </div>
  );

  if (loading) {
    return (
      <div style={{
        minHeight: '100vh',
        background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        fontFamily: 'system-ui, -apple-system, sans-serif'
      }}>
        <div style={{ textAlign: 'center', color: 'white' }}>
          <div style={{
            fontSize: '64px',
            marginBottom: '24px',
            animation: 'pulse 2s ease-in-out infinite'
          }}>📊</div>
          <p style={{ fontSize: '20px', fontWeight: '500' }}>Loading Analytics...</p>
        </div>
      </div>
    );
  }

  return (
    <div style={{
      minHeight: '100vh',
      background: '#f8fafc',
      fontFamily: 'system-ui, -apple-system, sans-serif'
    }}>
      {/* Navbar */}
     
      {/* Enhanced Header */}
      <div style={{
        background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
        padding: '60px 50px',
        color: 'white',
        position: 'relative',
        overflow: 'hidden'
      }}>
        <div style={{
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          background: 'url("data:image/svg+xml,%3Csvg width="60" height="60" viewBox="0 0 60 60" xmlns="http://www.w3.org/2000/svg"%3E%3Cg fill="none" fill-rule="evenodd"%3E%3Cg fill="%23ffffff" fill-opacity="0.05"%3E%3Cpath d="M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z"/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")',
          opacity: 0.4
        }}></div>
        <div style={{ maxWidth: '1600px', margin: '0 auto', position: 'relative', zIndex: 1 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <div>
              <h1 style={{
                fontSize: '48px',
                fontWeight: '800',
                margin: '0 0 12px 0',
                letterSpacing: '-1.5px'
              }}>
                Admin Dashboard
              </h1>
              <p style={{
                fontSize: '18px',
                opacity: 0.95,
                margin: 0,
                fontWeight: '400'
              }}>
                Real-time insights into your educational platform performance
              </p>
            </div>
           
          </div>
        </div>
      </div>

      <div style={{ padding: '50px' }}>
        <div style={{ maxWidth: '1600px', margin: '0 auto' }}>
          {/* Enhanced Stats Grid */}
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(4, 1fr)',
            gap: '28px',
            marginBottom: '50px'
          }}>
            <StatCard 
              title="Total Students" 
              value={totalStudents} 
              subtitle="Enrolled learners"
              
              trend={12.5}
            />
            <StatCard 
              title="Total Teachers" 
              value={totalTeachers} 
              subtitle="Active instructors"
              
              trend={8.3}
            />
            <StatCard 
              title="Total Courses" 
              value={totalCourses} 
              subtitle="Available programs"
              
              trend={15.7}
            />
            <StatCard 
              title="Enrollments" 
              value={activeEnrollments} 
              subtitle="Active registrations"
              
              trend={22.1}
            />
          </div>

          {/* Main Charts - Top Row */}
          <div style={{
            display: 'grid',
            gridTemplateColumns: '2fr 1fr',
            gap: '28px',
            marginBottom: '28px'
          }}>
            {/* Teachers vs Students Bar Chart */}
            <div style={{
              background: 'white',
              borderRadius: '20px',
              padding: '36px',
              border: '1px solid #e2e8f0',
              boxShadow: '0 1px 3px rgba(0, 0, 0, 0.05)'
            }}>
              <div style={{ marginBottom: '28px' }}>
                <h3 style={{
                  fontSize: '24px',
                  fontWeight: '700',
                  color: '#1e293b',
                  margin: '0 0 8px 0'
                }}>
                  Teacher Performance
                </h3>
                <p style={{
                  fontSize: '14px',
                  color: '#64748b',
                  margin: 0
                }}>
                  Student distribution across instructors
                </p>
              </div>
              <ResponsiveContainer width="100%" height={350}>
                <BarChart data={teacherStudentData} margin={{ top: 10, right: 10, left: 0, bottom: 80 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" vertical={false} />
                  <XAxis 
                    dataKey="teacher" 
                    tick={{ fontSize: 13, fill: '#64748b', fontWeight: '500' }}
                    angle={-45}
                    textAnchor="end"
                    height={80}
                  />
                  <YAxis 
                    tick={{ fontSize: 13, fill: '#64748b' }}
                    axisLine={false}
                    tickLine={false}
                  />
                  <Tooltip 
                    contentStyle={{
                      background: 'white',
                      border: '1px solid #e2e8f0',
                      borderRadius: '12px',
                      fontSize: '14px',
                      padding: '12px 16px',
                      boxShadow: '0 4px 12px rgba(0, 0, 0, 0.1)'
                    }}
                    cursor={{ fill: 'rgba(102, 126, 234, 0.05)' }}
                  />
                  <Bar dataKey="students" fill="url(#colorGradient)" radius={[10, 10, 0, 0]} maxBarSize={60} />
                  <defs>
                    <linearGradient id="colorGradient" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#667eea" />
                      <stop offset="100%" stopColor="#764ba2" />
                    </linearGradient>
                  </defs>
                </BarChart>
              </ResponsiveContainer>
            </div>

            {/* Category Distribution Pie Chart */}
            <div style={{
              background: 'white',
              borderRadius: '20px',
              padding: '36px',
              border: '1px solid #e2e8f0',
              boxShadow: '0 1px 3px rgba(0, 0, 0, 0.05)'
            }}>
              <div style={{ marginBottom: '28px' }}>
                <h3 style={{
                  fontSize: '24px',
                  fontWeight: '700',
                  color: '#1e293b',
                  margin: '0 0 8px 0'
                }}>
                  Category Split
                </h3>
                <p style={{
                  fontSize: '14px',
                  color: '#64748b',
                  margin: 0
                }}>
                  Student distribution
                </p>
              </div>
              <ResponsiveContainer width="100%" height={350}>
                <PieChart>
                  <Pie
                    data={categoryDistribution}
                    cx="50%"
                    cy="50%"
                    labelLine={false}
                    label={({ name, percentage }) => `${percentage}%`}
                    outerRadius={110}
                    fill="#8884d8"
                    dataKey="value"
                    nameKey="name"
                  >
                    {categoryDistribution.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={CHART_COLORS[index % CHART_COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip 
                    contentStyle={{
                      background: 'white',
                      border: '1px solid #e2e8f0',
                      borderRadius: '12px',
                      fontSize: '14px',
                      padding: '12px 16px'
                    }}
                  />
                </PieChart>
              </ResponsiveContainer>
              <div style={{ marginTop: '20px' }}>
                {categoryDistribution.map((cat, idx) => (
                  <div key={idx} style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    padding: '8px 0',
                    borderBottom: idx < categoryDistribution.length - 1 ? '1px solid #f1f5f9' : 'none'
                  }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                      <div style={{
                        width: 12,
                        height: 12,
                        borderRadius: '3px',
                        background: CHART_COLORS[idx % CHART_COLORS.length]
                      }}></div>
                      <span style={{ fontSize: '13px', color: '#64748b', fontWeight: '500' }}>{cat.name}</span>
                    </div>
                    <span style={{ fontSize: '14px', color: '#1e293b', fontWeight: '600' }}>{cat.value}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Bottom Row Charts */}
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(2, 1fr)',
            gap: '28px',
            marginBottom: '28px'
          }}>
            {/* Growth Trend Area Chart */}
            <div style={{
              background: 'white',
              borderRadius: '20px',
              padding: '36px',
              border: '1px solid #e2e8f0',
              boxShadow: '0 1px 3px rgba(0, 0, 0, 0.05)'
            }}>
              <div style={{ marginBottom: '28px' }}>
                <h3 style={{
                  fontSize: '24px',
                  fontWeight: '700',
                  color: '#1e293b',
                  margin: '0 0 8px 0'
                }}>
                  Growth Trend
                </h3>
                <p style={{
                  fontSize: '14px',
                  color: '#64748b',
                  margin: 0
                }}>
                  Monthly student and teacher growth
                </p>
              </div>
              <ResponsiveContainer width="100%" height={300}>
                <AreaChart data={enrollmentGrowth}>
                  <defs>
                    <linearGradient id="colorStudents" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#667eea" stopOpacity={0.8}/>
                      <stop offset="95%" stopColor="#667eea" stopOpacity={0.1}/>
                    </linearGradient>
                    <linearGradient id="colorTeachers" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#764ba2" stopOpacity={0.8}/>
                      <stop offset="95%" stopColor="#764ba2" stopOpacity={0.1}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
                  <XAxis dataKey="month" tick={{ fontSize: 13, fill: '#64748b' }} />
                  <YAxis tick={{ fontSize: 13, fill: '#64748b' }} />
                  <Tooltip 
                    contentStyle={{
                      background: 'white',
                      border: '1px solid #e2e8f0',
                      borderRadius: '12px',
                      fontSize: '14px',
                      padding: '12px 16px'
                    }}
                  />
                  <Legend wrapperStyle={{ fontSize: '14px', fontWeight: '500' }} />
                  <Area type="monotone" dataKey="students" stroke="#667eea" strokeWidth={3} fillOpacity={1} fill="url(#colorStudents)" />
                  <Area type="monotone" dataKey="teachers" stroke="#764ba2" strokeWidth={3} fillOpacity={1} fill="url(#colorTeachers)" />
                </AreaChart>
              </ResponsiveContainer>
            </div>

            {/* Course Activity Levels */}
            <div style={{
              background: 'white',
              borderRadius: '20px',
              padding: '36px',
              border: '1px solid #e2e8f0',
              boxShadow: '0 1px 3px rgba(0, 0, 0, 0.05)'
            }}>
              <div style={{ marginBottom: '28px' }}>
                <h3 style={{
                  fontSize: '24px',
                  fontWeight: '700',
                  color: '#1e293b',
                  margin: '0 0 8px 0'
                }}>
                  Course Activity
                </h3>
                <p style={{
                  fontSize: '14px',
                  color: '#64748b',
                  margin: 0
                }}>
                  Engagement levels by course
                </p>
              </div>
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={courseActivity} layout="vertical">
                  <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
                  <XAxis type="number" tick={{ fontSize: 13, fill: '#64748b' }} />
                  <YAxis dataKey="status" type="category" tick={{ fontSize: 13, fill: '#64748b' }} width={80} />
                  <Tooltip 
                    contentStyle={{
                      background: 'white',
                      border: '1px solid #e2e8f0',
                      borderRadius: '12px',
                      fontSize: '14px',
                      padding: '12px 16px'
                    }}
                  />
                  <Bar dataKey="count" fill="#667eea" radius={[0, 10, 10, 0]} barSize={40}>
                    {courseActivity.map((entry, index) => (
                      <Cell 
                        key={`cell-${index}`} 
                        fill={entry.status === 'High' ? '#10b981' : entry.status === 'Medium' ? '#f59e0b' : '#ef4444'} 
                      />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Enhanced Table */}
          <div style={{
            background: 'white',
            borderRadius: '20px',
            padding: '36px',
            border: '1px solid #e2e8f0',
            boxShadow: '0 1px 3px rgba(0, 0, 0, 0.05)'
          }}>
            <div style={{ marginBottom: '28px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <div>
                <h3 style={{
                  fontSize: '24px',
                  fontWeight: '700',
                  color: '#1e293b',
                  margin: '0 0 8px 0'
                }}>
                  Teacher Directory
                </h3>
                <p style={{
                  fontSize: '14px',
                  color: '#64748b',
                  margin: 0
                }}>
                  Complete overview of all instructors
                </p>
              </div>
              <div style={{
                padding: '10px 20px',
                background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                color: 'white',
                borderRadius: '10px',
                fontSize: '14px',
                fontWeight: '600'
              }}>
                {totalTeachers} Total Instructors
              </div>
            </div>
            <div style={{ overflowX: 'auto' }}>
              <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                <thead>
                  <tr style={{ 
                    background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                    color: 'white'
                  }}>
                    <th style={{ padding: '16px', textAlign: 'left', fontSize: '14px', fontWeight: '600', borderTopLeftRadius: '12px' }}>Instructor</th>
                    <th style={{ padding: '16px', textAlign: 'left', fontSize: '14px', fontWeight: '600' }}>Category</th>
                    <th style={{ padding: '16px', textAlign: 'center', fontSize: '14px', fontWeight: '600' }}>Students</th>
                    <th style={{ padding: '16px', textAlign: 'center', fontSize: '14px', fontWeight: '600' }}>Status</th>
                    <th style={{ padding: '16px', textAlign: 'left', fontSize: '14px', fontWeight: '600', borderTopRightRadius: '12px' }}>Course End</th>
                  </tr>
                </thead>
                <tbody>
                  {teachers.slice(0, 4).map((teacher, idx) => {
                    const studentCount = users.filter(u => u.category === teacher.Category).length;
                    return (
                      <tr key={idx} style={{ 
                        borderBottom: '1px solid #f1f5f9',
                        transition: 'all 0.2s'
                      }}
                        onMouseOver={(e) => e.currentTarget.style.background = '#f8fafc'}
                        onMouseOut={(e) => e.currentTarget.style.background = 'white'}
                      >
                        <td style={{ padding: '20px 16px' }}>
                          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                            <div style={{
                              width: 40,
                              height: 40,
                              borderRadius: '10px',
                              background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                              display: 'flex',
                              alignItems: 'center',
                              justifyContent: 'center',
                              color: 'white',
                              fontWeight: '700',
                              fontSize: '16px'
                            }}>
                              {teacher.Name.charAt(0)}
                            </div>
                            <span style={{ fontSize: '15px', color: '#1e293b', fontWeight: '600' }}>
                              {teacher.Name}
                            </span>
                          </div>
                        </td>
                        <td style={{ padding: '20px 16px' }}>
                          <span style={{
                            display: 'inline-block',
                            padding: '6px 14px',
                            background: '#f1f5f9',
                            color: '#475569',
                            borderRadius: '8px',
                            fontSize: '13px',
                            fontWeight: '600'
                          }}>
                            {teacher.Category}
                          </span>
                        </td>
                        <td style={{ padding: '20px 16px', textAlign: 'center' }}>
                          <div style={{
                            display: 'inline-flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            width: 45,
                            height: 45,
                            borderRadius: '10px',
                            background: 'linear-gradient(135deg, rgba(102, 126, 234, 0.1) 0%, rgba(118, 75, 162, 0.1) 100%)',
                            color: '#667eea',
                            fontSize: '16px',
                            fontWeight: '700'
                          }}>
                            {studentCount}
                          </div>
                        </td>
                        <td style={{ padding: '20px 16px', textAlign: 'center' }}>
                          <span style={{
                            display: 'inline-block',
                            padding: '6px 14px',
                            background: studentCount >= 3 ? '#dcfce7' : studentCount >= 1 ? '#fef3c7' : '#fee2e2',
                            color: studentCount >= 3 ? '#166534' : studentCount >= 1 ? '#92400e' : '#991b1b',
                            borderRadius: '20px',
                            fontSize: '12px',
                            fontWeight: '600'
                          }}>
                            {studentCount >= 3 ? '🔥 High' : studentCount >= 1 ? '⚡ Medium' : '❄️ Low'}
                          </span>
                        </td>
                        <td style={{ padding: '20px 16px', fontSize: '14px', color: '#64748b', fontWeight: '500' }}>
                          {new Date(teacher.End_Date).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>

      
     
    </div>
  );
};

export default AdminDashboard;