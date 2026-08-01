import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Users,
  Layers,
  BookOpen,
  Clock,
  ArrowRight,
  TrendingUp,
  Building,
  ShieldCheck,
} from 'lucide-react';
import { ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip, CartesianGrid } from 'recharts';
import { studentService } from '../services/api';

const Dashboard = ({ setToast }) => {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const data = await studentService.getDashboardStats();
        setStats(data);
      } catch (err) {
        console.error(err);
        setToast({ message: 'Failed to load dashboard metrics', type: 'error' });
      } finally {
        setLoading(false);
      }
    };

    fetchStats();
  }, [setToast]);

  if (loading) {
    return (
      <div className="flex-col gap-6" style={{ display: 'flex' }}>
        <div className="dashboard-grid">
          {[1, 2, 3].map((i) => (
            <div key={i} className="glass-card skeleton" style={{ height: '120px' }}></div>
          ))}
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(400px, 1fr))', gap: '24px' }}>
          <div className="glass-card skeleton" style={{ height: '400px' }}></div>
          <div className="glass-card skeleton" style={{ height: '400px' }}></div>
        </div>
      </div>
    );
  }

  // Format data for Recharts
  const departmentData = stats?.departmentBreakdown || {};
  const chartData = Object.entries(departmentData).map(([name, value]) => ({
    name,
    value
  }));

  return (
    <div className="animate-fade-in flex-col gap-6" style={{ display: 'flex' }}>
      {/* Metrics Row */}
      <div className="dashboard-grid">
        <div className="glass-card flex items-center justify-between">
          <div>
            <span style={{ fontSize: '0.75rem', fontWeight: 'bold', textTransform: 'uppercase', letterSpacing: '0.05em', color: 'var(--text-muted)' }}>Total Students</span>
            <h3 style={{ fontSize: '2rem', fontWeight: '800', marginTop: '0.5rem', color: 'var(--text-primary)' }}>{stats?.totalStudents || 0}</h3>
            <span style={{ fontSize: '0.7rem', color: 'var(--accent-emerald)', fontWeight: 'bold', display: 'flex', alignItems: 'center', gap: '4px', marginTop: '0.5rem' }}>
              <TrendingUp size={14} /> +12% this month
            </span>
          </div>
          <div style={{ width: '48px', height: '48px', borderRadius: '12px', background: 'rgba(99, 102, 241, 0.1)', border: '1px solid rgba(99, 102, 241, 0.2)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--primary)' }}>
            <Users size={24} />
          </div>
        </div>

        <div className="glass-card flex items-center justify-between">
          <div>
            <span style={{ fontSize: '0.75rem', fontWeight: 'bold', textTransform: 'uppercase', letterSpacing: '0.05em', color: 'var(--text-muted)' }}>Departments</span>
            <h3 style={{ fontSize: '2rem', fontWeight: '800', marginTop: '0.5rem', color: 'var(--text-primary)' }}>{stats?.totalDepartments || 0}</h3>
            <span style={{ fontSize: '0.7rem', color: 'var(--text-muted)', fontWeight: '500', display: 'flex', alignItems: 'center', gap: '4px', marginTop: '0.5rem' }}>
              Active engineering & science
            </span>
          </div>
          <div style={{ width: '48px', height: '48px', borderRadius: '12px', background: 'rgba(6, 182, 212, 0.1)', border: '1px solid rgba(6, 182, 212, 0.2)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--accent-cyan)' }}>
            <Layers size={24} />
          </div>
        </div>

        <div className="glass-card flex items-center justify-between">
          <div>
            <span style={{ fontSize: '0.75rem', fontWeight: 'bold', textTransform: 'uppercase', letterSpacing: '0.05em', color: 'var(--text-muted)' }}>Academic Courses</span>
            <h3 style={{ fontSize: '2rem', fontWeight: '800', marginTop: '0.5rem', color: 'var(--text-primary)' }}>{stats?.totalCourses || 0}</h3>
            <span style={{ fontSize: '0.7rem', color: 'var(--text-muted)', fontWeight: '500', display: 'flex', alignItems: 'center', gap: '4px', marginTop: '0.5rem' }}>
              Specialized curricula
            </span>
          </div>
          <div style={{ width: '48px', height: '48px', borderRadius: '12px', background: 'rgba(16, 185, 129, 0.1)', border: '1px solid rgba(16, 185, 129, 0.2)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--accent-emerald)' }}>
            <BookOpen size={24} />
          </div>
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(400px, 1fr))', gap: '24px' }}>
        
        {/* Left Column: Department Breakdown (Recharts) */}
        <div className="glass-card flex-col justify-between" style={{ display: 'flex', height: '100%' }}>
          <div>
            <h4 style={{ fontSize: '1rem', fontWeight: 'bold', marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '8px' }}>
              <Building size={20} style={{ color: 'var(--primary)' }} />
              Enrollment by Department
            </h4>
            <div style={{ height: '300px', width: '100%' }}>
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={chartData} margin={{ top: 5, right: 30, left: -20, bottom: 5 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="var(--border-glass)" vertical={false} />
                  <XAxis dataKey="name" stroke="var(--text-secondary)" fontSize={12} tickLine={false} axisLine={false} />
                  <YAxis stroke="var(--text-secondary)" fontSize={12} tickLine={false} axisLine={false} />
                  <Tooltip 
                    contentStyle={{ backgroundColor: 'var(--bg-secondary)', border: '1px solid var(--border-color)', borderRadius: '8px' }}
                    itemStyle={{ color: 'var(--text-primary)' }}
                  />
                  <Bar dataKey="value" fill="var(--primary)" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>

        {/* Right Column: Recent Registrations */}
        <div className="glass-card">
          <div className="flex items-center justify-between" style={{ marginBottom: '1.5rem' }}>
            <h4 style={{ fontSize: '1rem', fontWeight: 'bold', display: 'flex', alignItems: 'center', gap: '8px' }}>
              <Clock size={20} style={{ color: 'var(--accent-cyan)' }} />
              Recent Registrations
            </h4>
            <button 
              onClick={() => navigate('/students')}
              style={{ fontSize: '0.75rem', fontWeight: 'bold', color: 'var(--primary)', display: 'flex', alignItems: 'center', gap: '4px', cursor: 'pointer', background: 'none', border: 'none' }}
            >
              View Directory <ArrowRight size={14} />
            </button>
          </div>

          <div className="table-container">
            <table className="custom-table">
              <thead>
                <tr>
                  <th>Student</th>
                  <th>Department</th>
                  <th>Course</th>
                </tr>
              </thead>
              <tbody>
                {stats?.recentRegistrations && stats.recentRegistrations.length > 0 ? (
                  stats.recentRegistrations.map((student) => (
                    <tr key={student.id}>
                      <td>
                        <div className="flex items-center gap-3">
                          <div style={{ width: '32px', height: '32px', borderRadius: '50%', background: 'rgba(99, 102, 241, 0.1)', border: '1px solid rgba(99, 102, 241, 0.2)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '0.75rem', fontWeight: 'bold', color: 'var(--primary)' }}>
                            {student.firstName[0]}
                          </div>
                          <div>
                            <span style={{ display: 'block', fontWeight: '600', fontSize: '0.875rem' }}>
                              {student.firstName} {student.lastName}
                            </span>
                            <span style={{ display: 'block', fontSize: '0.7rem', color: 'var(--text-muted)' }}>
                              {student.email}
                            </span>
                          </div>
                        </div>
                      </td>
                      <td>
                        <span className="badge badge-indigo">
                          {student.department}
                        </span>
                      </td>
                      <td style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>
                        {student.course}
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan="3" style={{ textAlign: 'center', padding: '2rem 0', color: 'var(--text-muted)' }}>
                      No recent student registrations found.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>

      </div>
    </div>
  );
};

export default Dashboard;
