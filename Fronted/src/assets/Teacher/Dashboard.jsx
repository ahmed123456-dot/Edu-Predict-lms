import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router';
import { BarChart, Bar, LineChart, Line, PieChart, Pie, Cell, AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';

const TeacherDashboard = () => {
  const navigate = useNavigate();
  const [teacher, setTeacher] = useState({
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
      setTeacher({ id, Name, Email, Category, Description, Status, Start_Date, End_Date });
      fetchData(Category, id);
    }
  }, [navigate]);

  const [students, setStudents] = useState([]);
  const [lectures, setLectures] = useState([]);
  const [completedLectures, setCompletedLectures] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchData = async (category, teacherId) => {
    try {
      // ============================
      // Fetch ALL LECTURES for this teacher & category
      // ============================
      const lecturesRes = await fetch(`https://edu-predict-backend.vercel.app/api/Teachers/Leacture/`);
      const lecturesData = await lecturesRes.json();
      const allLectures = lecturesData.Lectures || [];

      const filteredLec = allLectures.filter(
        (lec) => lec.Category === category 
      );
      setLectures(filteredLec);

      // ============================
      // Fetch COMPLETED LECTURES for this teacher
      // ============================
      const completedRes = await fetch(`https://edu-predict-backend.vercel.app/api/Teachers/Leacture/complete/`);
      const completedData = await completedRes.json();
      const completedLec = completedData.Completed || [];
      const filteredleccomplete = completedLec.filter(
        (lec) => lec.Teacher_ID === teacherId
      );
      setCompletedLectures(filteredleccomplete);

      // ============================
      // Fetch STUDENTS filtered by category
      // ============================
      const studentsRes = await fetch("https://edu-predict-backend.vercel.app/api/users/");
      const studentsData = await studentsRes.json();
      const allStudents = studentsData.users || [];
      const filteredStu = allStudents.filter(stu => stu.category === category);
      setStudents(filteredStu);

      setLoading(false);
    } catch (error) {
      console.error("Error fetching data:", error);
      setLoading(false);
    }
  };

  const totalStudents = students.length;
  const totalLectures = lectures.length;
  const totalCompletedLectures = completedLectures.length;
  const pendingAssignments = Math.floor(totalStudents * 0.4);

  // Calculate monthly lecture completion data from actual dates
  const getLectureProgress = () => {
    const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
    const currentYear = new Date().getFullYear();
    const currentMonth = new Date().getMonth();
    
    // Get last 6 months
    const last6Months = [];
    for (let i = 5; i >= 0; i--) {
      const monthIndex = (currentMonth - i + 12) % 12;
      last6Months.push({
        month: months[monthIndex],
        monthIndex: monthIndex,
        completed: 0,
        total: 0
      });
    }

    // Count completed lectures by month
    completedLectures.forEach(lecture => {
      if (lecture.Completed_Date || lecture.completed_date || lecture.date) {
        const date = new Date(lecture.Completed_Date || lecture.completed_date || lecture.date);
        const monthIndex = date.getMonth();
        const monthData = last6Months.find(m => m.monthIndex === monthIndex);
        if (monthData) {
          monthData.completed++;
        }
      }
    });

    // Count total lectures by month (from lecture creation/start dates)
    lectures.forEach(lecture => {
      if (lecture.Start_Date || lecture.start_date || lecture.created_at || lecture.date) {
        const date = new Date(lecture.Start_Date || lecture.start_date || lecture.created_at || lecture.date);
        const monthIndex = date.getMonth();
        const monthData = last6Months.find(m => m.monthIndex === monthIndex);
        if (monthData) {
          monthData.total++;
        }
      }
    });

    // If no date data available, distribute evenly
    const hasData = last6Months.some(m => m.completed > 0 || m.total > 0);
    if (!hasData && (totalCompletedLectures > 0 || totalLectures > 0)) {
      return last6Months.map((m, idx) => ({
        month: m.month,
        completed: Math.floor((totalCompletedLectures / 6) * (idx + 1) / 6 * 6),
        total: Math.floor(totalLectures / 6)
      }));
    }

    return last6Months.map(m => ({
      month: m.month,
      completed: m.completed,
      total: m.total > 0 ? m.total : Math.ceil(totalLectures / 6)
    }));
  };

  const lectureProgress = getLectureProgress();

  // Calculate student performance based on lecture completion
  const getStudentPerformance = () => {
    if (students.length === 0 || totalLectures === 0) {
      return [
        { name: 'Excellent', value: 0, color: '#10b981' },
        { name: 'Good', value: 0, color: '#667eea' },
        { name: 'Average', value: 0, color: '#f59e0b' }
      ];
    }

    const studentPerformance = students.map(student => {
      // Count how many lectures this student has completed
      const studentCompletedCount = completedLectures.filter(lecture => 
        lecture.Student_ID === student.id || 
        lecture.student_id === student.id ||
        lecture.studentId === student.id
      ).length;

      // Calculate completion percentage
      const completionPercentage = totalLectures > 0 
        ? (studentCompletedCount / totalLectures) * 100 
        : 0;

      return {
        studentId: student.id,
        studentName: student.name,
        completedCount: studentCompletedCount,
        completionPercentage: completionPercentage
      };
    });

    // Categorize students by performance
    let excellent = 0;
    let good = 0;
    let average = 0;

    studentPerformance.forEach(perf => {
      if (perf.completionPercentage >= 80) {
        excellent++;
      } else if (perf.completionPercentage >= 50) {
        good++;
      } else {
        average++;
      }
    });

    return [
      { name: 'Excellent', value: excellent, color: '#10b981', subtitle: '≥80% completed' },
      { name: 'Good', value: good, color: '#667eea', subtitle: '50-79% completed' },
      { name: 'Average', value: average, color: '#f59e0b', subtitle: '<50% completed' }
    ];
  };

  const performanceData = getStudentPerformance();

  // Weekly activity
  const weeklyActivity = [
    { day: 'Mon', students: Math.floor(totalStudents * 0.7) },
    { day: 'Tue', students: Math.floor(totalStudents * 0.8) },
    { day: 'Wed', students: Math.floor(totalStudents * 0.85) },
    { day: 'Thu', students: Math.floor(totalStudents * 0.9) },
    { day: 'Fri', students: Math.floor(totalStudents * 0.95) },
    { day: 'Sat', students: Math.floor(totalStudents * 0.6) },
    { day: 'Sun', students: Math.floor(totalStudents * 0.5) }
  ];

  const COLORS = ['#10b981', '#667eea', '#f59e0b'];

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
          }}>📚</div>
          <p style={{ fontSize: '20px', fontWeight: '500' }}>Loading Dashboard...</p>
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
          <h1 style={{
            fontSize: '48px',
            fontWeight: '800',
            margin: '0 0 12px 0',
            letterSpacing: '-1.5px'
          }}>
            Teacher Dashboard
          </h1>
          <p style={{
            fontSize: '18px',
            opacity: 0.95,
            margin: 0,
            fontWeight: '400'
          }}>
            Track your classroom performance and student engagement
          </p>
        </div>
      </div>

      <div style={{ padding: '50px' }}>
        <div style={{ maxWidth: '1600px', margin: '0 auto' }}>
          {/* Stats Grid */}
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
              title="Total Lectures" 
              value={totalLectures} 
              subtitle="Course modules"
              
              trend={8.3}
            />
            <StatCard 
              title="Completed Lectures" 
              value={totalCompletedLectures} 
              subtitle={`${totalLectures > 0 ? Math.round((totalCompletedLectures/totalLectures)*100) : 0}% progress`}
             
              trend={15.7}
            />
            <StatCard 
              title="Pending Assignments" 
              value={pendingAssignments} 
              subtitle="Awaiting review"
             
              trend={-5.2}
            />
          </div>

          {/* Charts Row 1 */}
          <div style={{
            display: 'grid',
            gridTemplateColumns: '2fr 1fr',
            gap: '28px',
            marginBottom: '28px'
          }}>
            {/* Lecture Progress Chart */}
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
                  Lecture Completion Progress
                </h3>
                <p style={{
                  fontSize: '14px',
                  color: '#64748b',
                  margin: 0
                }}>
                  Monthly lecture completion tracking
                </p>
              </div>
              <ResponsiveContainer width="100%" height={350}>
                <BarChart data={lectureProgress}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" vertical={false} />
                  <XAxis 
                    dataKey="month" 
                    tick={{ fontSize: 13, fill: '#64748b', fontWeight: '500' }}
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
                  />
                  <Legend wrapperStyle={{ fontSize: '14px', fontWeight: '500' }} />
                  <Bar dataKey="completed" fill="#10b981" radius={[10, 10, 0, 0]} name="Completed" />
                  <Bar dataKey="total" fill="#e2e8f0" radius={[10, 10, 0, 0]} name="Total" />
                </BarChart>
              </ResponsiveContainer>
            </div>

            {/* Student Performance Pie Chart */}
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
                  Performance
                </h3>
                <p style={{
                  fontSize: '14px',
                  color: '#64748b',
                  margin: 0
                }}>
                  Student distribution
                </p>
              </div>
              <ResponsiveContainer width="100%" height={280}>
                <PieChart>
                  <Pie
                    data={performanceData}
                    cx="50%"
                    cy="50%"
                    labelLine={false}
                    label={({ name, value }) => `${name}: ${value}`}
                    outerRadius={100}
                    fill="#8884d8"
                    dataKey="value"
                  >
                    {performanceData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
              <div style={{ marginTop: '20px' }}>
                {performanceData.map((item, idx) => (
                  <div key={idx} style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    padding: '10px 0',
                    borderBottom: idx < performanceData.length - 1 ? '1px solid #f1f5f9' : 'none'
                  }}>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                        <div style={{
                          width: 12,
                          height: 12,
                          borderRadius: '3px',
                          background: item.color
                        }}></div>
                        <span style={{ fontSize: '13px', color: '#64748b', fontWeight: '500' }}>{item.name}</span>
                      </div>
                      {item.subtitle && (
                        <span style={{ fontSize: '11px', color: '#94a3b8', marginLeft: '20px' }}>
                          {item.subtitle}
                        </span>
                      )}
                    </div>
                    <span style={{ fontSize: '14px', color: '#1e293b', fontWeight: '600' }}>{item.value}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Weekly Activity Chart */}
          <div style={{
            background: 'white',
            borderRadius: '20px',
            padding: '36px',
            border: '1px solid #e2e8f0',
            boxShadow: '0 1px 3px rgba(0, 0, 0, 0.05)',
            marginBottom: '28px'
          }}>
            <div style={{ marginBottom: '28px' }}>
              <h3 style={{
                fontSize: '24px',
                fontWeight: '700',
                color: '#1e293b',
                margin: '0 0 8px 0'
              }}>
                Weekly Student Activity
              </h3>
              <p style={{
                fontSize: '14px',
                color: '#64748b',
                margin: 0
              }}>
                Daily engagement patterns
              </p>
            </div>
            <ResponsiveContainer width="100%" height={300}>
              <AreaChart data={weeklyActivity}>
                <defs>
                  <linearGradient id="activityColor" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#667eea" stopOpacity={0.8}/>
                    <stop offset="95%" stopColor="#667eea" stopOpacity={0.1}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
                <XAxis dataKey="day" tick={{ fontSize: 13, fill: '#64748b' }} />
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
                <Area type="monotone" dataKey="students" stroke="#667eea" strokeWidth={3} fillOpacity={1} fill="url(#activityColor)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>

          {/* Student Directory - Enhanced Table */}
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
                  Student Directory
                </h3>
                <p style={{
                  fontSize: '14px',
                  color: '#64748b',
                  margin: 0
                }}>
                  Complete overview of all students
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
                {totalStudents} Total Students
              </div>
            </div>
            <div style={{ overflowX: 'auto' }}>
              <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                <thead>
                  <tr style={{ 
                    background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                    color: 'white'
                  }}>
                    <th style={{ padding: '16px', textAlign: 'left', fontSize: '14px', fontWeight: '600', borderTopLeftRadius: '12px' }}>Student</th>
                    <th style={{ padding: '16px', textAlign: 'left', fontSize: '14px', fontWeight: '600' }}>Email</th>
                    <th style={{ padding: '16px', textAlign: 'left', fontSize: '14px', fontWeight: '600' }}>Category</th>
                    <th style={{ padding: '16px', textAlign: 'center', fontSize: '14px', fontWeight: '600' }}>Progress</th>
                    <th style={{ padding: '16px', textAlign: 'center', fontSize: '14px', fontWeight: '600', borderTopRightRadius: '12px' }}>Status</th>
                  </tr>
                </thead>
                <tbody>
                  {students.slice(0, 4).map((student, idx) => {
                    const studentCompletedCount = completedLectures.filter(lecture => 
                      lecture.Student_ID === student.id || 
                      lecture.student_id === student.id ||
                      lecture.studentId === student.id
                    ).length;
                    const completionPercentage = totalLectures > 0 
                      ? Math.round((studentCompletedCount / totalLectures) * 100)
                      : 0;
                    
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
                              {student.name.charAt(0)}
                            </div>
                            <span style={{ fontSize: '15px', color: '#1e293b', fontWeight: '600' }}>
                              {student.name}
                            </span>
                          </div>
                        </td>
                        <td style={{ padding: '20px 16px', fontSize: '14px', color: '#64748b' }}>
                          {student.email}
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
                            {student.category || 'N/A'}
                          </span>
                        </td>
                        <td style={{ padding: '20px 16px', textAlign: 'center' }}>
                          <div style={{
                            display: 'inline-flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            width: 50,
                            height: 50,
                            borderRadius: '10px',
                            background: 'linear-gradient(135deg, rgba(102, 126, 234, 0.1) 0%, rgba(118, 75, 162, 0.1) 100%)',
                            color: '#667eea',
                            fontSize: '14px',
                            fontWeight: '700'
                          }}>
                            {completionPercentage}%
                          </div>
                        </td>
                        <td style={{ padding: '20px 16px', textAlign: 'center' }}>
                          <span style={{
                            display: 'inline-block',
                            padding: '6px 14px',
                            background: completionPercentage >= 80 ? '#dcfce7' : completionPercentage >= 50 ? '#fef3c7' : '#fee2e2',
                            color: completionPercentage >= 80 ? '#166534' : completionPercentage >= 50 ? '#92400e' : '#991b1b',
                            borderRadius: '20px',
                            fontSize: '12px',
                            fontWeight: '600'
                          }}>
                            {completionPercentage >= 80 ? '🔥 Excellent' : completionPercentage >= 50 ? '⚡ Good' : '❄️ Average'}
                          </span>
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

export default TeacherDashboard;