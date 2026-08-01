import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, Building, BookOpen, User, Eye } from 'lucide-react';
import { studentService } from '../services/api';

const departmentsList = ['Computer Science', 'Electrical Engineering', 'Mechanical Engineering', 'Business Administration', 'Data Science'];
const coursesList = ['Web Development', 'Machine Learning', 'Power Systems', 'Thermodynamics', 'Financial Accounting', 'Marketing Strategy', 'Data Visualization', 'Control Systems', 'Fluid Mechanics'];

const SearchFilter = ({ setToast }) => {
  const navigate = useNavigate();

  const [search, setSearch] = useState('');
  const [department, setDepartment] = useState('');
  const [course, setCourse] = useState('');
  const [yearOfStudy, setYearOfStudy] = useState('');

  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(false);

  const handleQuery = async () => {
    setLoading(true);
    try {
      const params = {
        page: 0,
        size: 100,
        sortBy: 'firstName',
        sortDir: 'asc',
        search: search || undefined,
        department: department || undefined,
        course: course || undefined,
        yearOfStudy: yearOfStudy || undefined,
      };

      const data = await studentService.getStudents(params);
      setStudents(data.content);
    } catch (err) {
      console.error(err);
      setToast({ message: 'Failed to search students database', type: 'error' });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    handleQuery();
  }, [department, course, yearOfStudy]);

  const handleFormSubmit = (e) => {
    e.preventDefault();
    handleQuery();
  };

  return (
    <div className="animate-fade-in flex flex-col gap-6">
      <div>
        <h3 className="title">Smart Search</h3>
        <p className="subtitle" style={{ fontSize: '0.8rem', marginTop: '0.25rem' }}>
          Perform composite queries and explore student cards
        </p>
      </div>

      <div className="glass-card" style={{ padding: '1.5rem' }}>
        <form onSubmit={handleFormSubmit} style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1rem' }}>
          <div style={{ position: 'relative' }}>
            <Search size={16} style={{ position: 'absolute', left: '14px', top: '14px', color: 'var(--text-muted)' }} />
            <input
              type="text"
              className="form-input text-xs"
              style={{ paddingLeft: '40px' }}
              placeholder="Search name or email..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>

          <select
            className="form-input text-xs"
            value={department}
            onChange={(e) => setDepartment(e.target.value)}
          >
            <option value="">All Departments</option>
            {departmentsList.map(d => <option key={d} value={d}>{d}</option>)}
          </select>

          <select
            className="form-input text-xs"
            value={course}
            onChange={(e) => setCourse(e.target.value)}
          >
            <option value="">All Courses</option>
            {coursesList.map(c => <option key={c} value={c}>{c}</option>)}
          </select>

          <div className="flex gap-2">
            <select
              className="form-input text-xs flex-1"
              style={{ flex: 1 }}
              value={yearOfStudy}
              onChange={(e) => setYearOfStudy(e.target.value)}
            >
              <option value="">All Years</option>
              {[1, 2, 3, 4].map(y => <option key={y} value={y}>Year {y}</option>)}
            </select>

            <button type="submit" className="btn btn-primary text-xs">
              Search
            </button>
          </div>
        </form>
      </div>

      {loading ? (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '1.5rem' }}>
          {[1, 2, 3].map(i => (
            <div key={i} className="glass-card skeleton" style={{ height: '12rem' }}></div>
          ))}
        </div>
      ) : students.length > 0 ? (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '1.5rem' }}>
          {students.map((student) => (
            <div key={student.id} className="glass-card flex flex-col justify-between" style={{ transition: 'transform 0.2s, box-shadow 0.2s', padding: '1.5rem' }}>
              <div>
                <div className="flex items-center justify-between" style={{ marginBottom: '1rem', paddingBottom: '0.75rem', borderBottom: '1px solid var(--border-color)' }}>
                  <div className="flex items-center gap-3">
                    <div style={{ width: '32px', height: '32px', borderRadius: '8px', background: 'rgba(99, 102, 241, 0.1)', border: '1px solid rgba(99, 102, 241, 0.2)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 'bold', color: 'var(--primary)', fontSize: '0.75rem' }}>
                      {student.firstName[0]}
                    </div>
                    <div>
                      <h4 style={{ fontWeight: 'bold', color: 'var(--text-primary)', fontSize: '0.875rem' }}>
                        {student.firstName} {student.lastName}
                      </h4>
                      <span style={{ fontSize: '0.625rem', color: 'var(--text-muted)' }}>ID: #{student.id}</span>
                    </div>
                  </div>
                  <span className="badge badge-indigo" style={{ fontSize: '0.625rem' }}>
                    Yr {student.yearOfStudy}
                  </span>
                </div>

                <div className="flex flex-col gap-2" style={{ margin: '0.5rem 0' }}>
                  <div className="flex items-center gap-2 text-xs" style={{ color: 'var(--text-secondary)' }}>
                    <Building size={16} style={{ color: 'var(--text-muted)', flexShrink: 0 }} />
                    <span style={{ whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{student.department}</span>
                  </div>
                  <div className="flex items-center gap-2 text-xs" style={{ color: 'var(--text-secondary)' }}>
                    <BookOpen size={16} style={{ color: 'var(--text-muted)', flexShrink: 0 }} />
                    <span style={{ whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{student.course}</span>
                  </div>
                  <div className="flex items-center gap-2 text-xs" style={{ color: 'var(--text-secondary)' }}>
                    <User size={16} style={{ color: 'var(--text-muted)', flexShrink: 0 }} />
                    <span>{student.gender || 'Unspecified'}</span>
                  </div>
                </div>
              </div>

              <div style={{ paddingTop: '1rem', marginTop: '1rem', borderTop: '1px solid var(--border-color)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span style={{ fontSize: '0.625rem', color: 'var(--text-muted)', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis', maxWidth: '150px' }}>
                  {student.email}
                </span>
                
                <button
                  onClick={() => navigate(`/students/${student.id}`)}
                  style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '0.75rem', fontWeight: 'bold', color: 'var(--primary)', cursor: 'pointer', background: 'none', border: 'none' }}
                >
                  <Eye size={14} /> View Profile
                </button>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="glass-card" style={{ textAlign: 'center', padding: '4rem 0', color: 'var(--text-muted)' }}>
          No student files match the current query criteria.
        </div>
      )}
    </div>
  );
};

export default SearchFilter;
