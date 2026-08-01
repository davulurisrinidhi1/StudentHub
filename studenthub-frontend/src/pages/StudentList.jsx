import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  Search, 
  ChevronDown, 
  ChevronUp, 
  ChevronLeft, 
  ChevronRight,
  Eye, 
  Edit3, 
  Trash2, 
  FileSpreadsheet, 
  FileText,
  Plus
} from 'lucide-react';
import { studentService } from '../services/api';

const departmentsList = ['Computer Science', 'Electrical Engineering', 'Mechanical Engineering', 'Business Administration', 'Data Science'];
const coursesList = ['Web Development', 'Machine Learning', 'Power Systems', 'Thermodynamics', 'Financial Accounting', 'Marketing Strategy', 'Data Visualization', 'Control Systems', 'Fluid Mechanics'];

const StudentList = ({ setToast }) => {
  const navigate = useNavigate();

  // Search & Filter state
  const [search, setSearch] = useState('');
  const [department, setDepartment] = useState('');
  const [course, setCourse] = useState('');
  const [yearOfStudy, setYearOfStudy] = useState('');

  // Pagination & Sorting state
  const [students, setStudents] = useState([]);
  const [page, setPage] = useState(0);
  const [size] = useState(10);
  const [sortBy, setSortBy] = useState('id');
  const [sortDir, setSortDir] = useState('asc');
  const [totalPages, setTotalPages] = useState(0);
  const [totalElements, setTotalElements] = useState(0);
  const [loading, setLoading] = useState(true);

  // Modal confirmation state
  const [deleteId, setDeleteId] = useState(null);

  const fetchStudents = async () => {
    setLoading(true);
    try {
      const params = {
        page,
        size,
        sortBy,
        sortDir,
        search: search || undefined,
        department: department || undefined,
        course: course || undefined,
        yearOfStudy: yearOfStudy || undefined,
      };

      const data = await studentService.getStudents(params);
      setStudents(data.content);
      setTotalPages(data.totalPages);
      setTotalElements(data.totalElements);
    } catch (err) {
      console.error(err);
      setToast({ message: 'Failed to load students directory', type: 'error' });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchStudents();
  }, [page, sortBy, sortDir, department, course, yearOfStudy]);

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    setPage(0);
    fetchStudents();
  };

  const toggleSort = (field) => {
    if (sortBy === field) {
      setSortDir(sortDir === 'asc' ? 'desc' : 'asc');
    } else {
      setSortBy(field);
      setSortDir('asc');
    }
    setPage(0);
  };

  const handleDeleteClick = (id) => {
    setDeleteId(id);
  };

  const handleConfirmDelete = async () => {
    if (!deleteId) return;
    try {
      await studentService.deleteStudent(deleteId);
      setToast({ message: 'Student record successfully deleted', type: 'success' });
      fetchStudents();
    } catch (err) {
      console.error(err);
      setToast({ message: 'Failed to delete student record', type: 'error' });
    } finally {
      setDeleteId(null);
    }
  };

  const handleExportExcel = async () => {
    try {
      setToast({ message: 'Generating Excel report...', type: 'warning' });
      const blob = await studentService.exportExcel();
      const url = window.URL.createObjectURL(new Blob([blob]));
      const link = document.createElement('a');
      link.href = url;
      link.setAttribute('download', `students_directory_${Date.now()}.xlsx`);
      document.body.appendChild(link);
      link.click();
      link.parentNode.removeChild(link);
      setToast({ message: 'Excel directory successfully exported!', type: 'success' });
    } catch (err) {
      console.error(err);
      setToast({ message: 'Failed to export Excel report', type: 'error' });
    }
  };

  const handleExportPdf = async () => {
    try {
      setToast({ message: 'Generating PDF report...', type: 'warning' });
      const blob = await studentService.exportPdf();
      const url = window.URL.createObjectURL(new Blob([blob], { type: 'application/pdf' }));
      window.open(url, '_blank');
      setToast({ message: 'PDF directory successfully rendered!', type: 'success' });
    } catch (err) {
      console.error(err);
      setToast({ message: 'Failed to export PDF report', type: 'error' });
    }
  };

  const renderSortIcon = (field) => {
    if (sortBy !== field) return null;
    return sortDir === 'asc' ? <ChevronUp size={16} /> : <ChevronDown size={16} />;
  };

  return (
    <div className="animate-fade-in flex flex-col gap-6">
      {/* Top action row */}
      <div className="glass-card" style={{ padding: '1.25rem', display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '1rem' }}>
        <div>
          <h3 className="title">Students Database</h3>
          <p className="subtitle" style={{ fontSize: '0.8rem', marginTop: '0.25rem' }}>Manage, search, and export student files ({totalElements} total)</p>
        </div>

        <div className="flex items-center gap-3 flex-wrap">
          <button 
            onClick={handleExportExcel}
            className="btn btn-secondary text-xs"
          >
            <FileSpreadsheet size={16} style={{ color: 'var(--accent-emerald)' }} /> Export Excel
          </button>
          <button 
            onClick={handleExportPdf}
            className="btn btn-secondary text-xs"
          >
            <FileText size={16} style={{ color: 'var(--accent-rose)' }} /> View PDF Report
          </button>
          <button 
            onClick={() => navigate('/add-student')}
            className="btn btn-primary text-xs"
          >
            <Plus size={16} /> Add Student
          </button>
        </div>
      </div>

      {/* Search & filters panel */}
      <div className="glass-card" style={{ padding: '1.25rem' }}>
        <form onSubmit={handleSearchSubmit} style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1rem' }}>
          <div style={{ position: 'relative' }}>
            <Search size={16} style={{ position: 'absolute', left: '12px', top: '14px', color: 'var(--text-muted)' }} />
            <input
              type="text"
              className="form-input text-xs"
              style={{ paddingLeft: '36px' }}
              placeholder="Search by name, email..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>

          <select
            className="form-input text-xs"
            value={department}
            onChange={(e) => { setDepartment(e.target.value); setPage(0); }}
          >
            <option value="">All Departments</option>
            {departmentsList.map(dept => <option key={dept} value={dept}>{dept}</option>)}
          </select>

          <select
            className="form-input text-xs"
            value={course}
            onChange={(e) => { setCourse(e.target.value); setPage(0); }}
          >
            <option value="">All Courses</option>
            {coursesList.map(c => <option key={c} value={c}>{c}</option>)}
          </select>

          <div className="flex gap-2">
            <select
              className="form-input text-xs flex-1"
              style={{ flex: 1 }}
              value={yearOfStudy}
              onChange={(e) => { setYearOfStudy(e.target.value); setPage(0); }}
            >
              <option value="">All Years</option>
              {[1, 2, 3, 4].map(y => <option key={y} value={y}>Year {y}</option>)}
            </select>
            
            <button type="submit" className="btn btn-secondary text-xs">
              Go
            </button>
          </div>
        </form>
      </div>

      {/* Directory Table */}
      <div className="glass-card" style={{ padding: 0, overflow: 'hidden' }}>
        <div className="table-container" style={{ border: 'none', borderRadius: 0, boxShadow: 'none' }}>
          <table className="custom-table">
            <thead>
              <tr>
                <th className="cursor-pointer" onClick={() => toggleSort('id')}>
                  <div className="flex items-center gap-2">ID {renderSortIcon('id')}</div>
                </th>
                <th className="cursor-pointer" onClick={() => toggleSort('firstName')}>
                  <div className="flex items-center gap-2">Full Name {renderSortIcon('firstName')}</div>
                </th>
                <th className="cursor-pointer" onClick={() => toggleSort('email')}>
                  <div className="flex items-center gap-2">Email {renderSortIcon('email')}</div>
                </th>
                <th className="cursor-pointer" onClick={() => toggleSort('department')}>
                  <div className="flex items-center gap-2">Department {renderSortIcon('department')}</div>
                </th>
                <th className="cursor-pointer" onClick={() => toggleSort('course')}>
                  <div className="flex items-center gap-2">Course {renderSortIcon('course')}</div>
                </th>
                <th className="cursor-pointer text-center" onClick={() => toggleSort('yearOfStudy')}>
                  <div className="flex items-center justify-center gap-2">Year {renderSortIcon('yearOfStudy')}</div>
                </th>
                <th className="text-center">Actions</th>
              </tr>
            </thead>
            <tbody>
              {loading ? (
                [1, 2, 3, 4, 5].map((i) => (
                  <tr key={i}>
                    <td colSpan="7" style={{ padding: '20px' }}>
                      <div className="skeleton" style={{ height: '24px', width: '100%' }}></div>
                    </td>
                  </tr>
                ))
              ) : students.length > 0 ? (
                students.map((student) => (
                  <tr key={student.id}>
                    <td className="font-semibold text-primary" style={{ color: 'var(--primary)' }}>{student.id}</td>
                    <td>
                      <div className="font-semibold">{student.firstName} {student.lastName}</div>
                    </td>
                    <td className="text-xs" style={{ color: 'var(--text-secondary)' }}>{student.email}</td>
                    <td>
                      <span className="badge badge-cyan">{student.department}</span>
                    </td>
                    <td className="text-xs" style={{ color: 'var(--text-secondary)' }}>{student.course}</td>
                    <td className="text-center font-bold">{student.yearOfStudy}</td>
                    <td>
                      <div className="flex items-center justify-center gap-2">
                        <button 
                          onClick={() => navigate(`/students/${student.id}`)}
                          className="btn btn-secondary"
                          style={{ padding: '6px' }}
                          title="View Profile"
                        >
                          <Eye size={16} />
                        </button>
                        <button 
                          onClick={() => navigate(`/edit-student/${student.id}`)}
                          className="btn btn-secondary"
                          style={{ padding: '6px' }}
                          title="Edit Profile"
                        >
                          <Edit3 size={16} />
                        </button>
                        <button 
                          onClick={() => handleDeleteClick(student.id)}
                          className="btn btn-danger"
                          style={{ padding: '6px' }}
                          title="Delete Record"
                        >
                          <Trash2 size={16} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="7" className="text-center" style={{ padding: '3rem 0', color: 'var(--text-muted)' }}>
                    No student records match your query criteria.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        {/* Table footer Pagination controls */}
        {totalPages > 1 && (
          <div className="flex items-center justify-between" style={{ padding: '1rem 1.5rem', borderTop: '1px solid var(--border-color)', background: 'var(--bg-secondary)' }}>
            <span className="text-xs text-secondary">
              Showing page <strong>{page + 1}</strong> of <strong>{totalPages}</strong>
            </span>
            <div className="flex gap-2">
              <button
                onClick={() => setPage(p => Math.max(p - 1, 0))}
                disabled={page === 0}
                className="btn btn-secondary text-xs"
                style={{ padding: '6px 12px' }}
              >
                <ChevronLeft size={16} /> Previous
              </button>
              <button
                onClick={() => setPage(p => Math.min(p + 1, totalPages - 1))}
                disabled={page === totalPages - 1}
                className="btn btn-secondary text-xs"
                style={{ padding: '6px 12px' }}
              >
                Next <ChevronRight size={16} />
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Delete confirmation modal */}
      {deleteId && (
        <div style={{ position: 'fixed', inset: 0, zIndex: 50, display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'rgba(0,0,0,0.6)', backdropFilter: 'blur(4px)', padding: '1rem' }}>
          <div className="glass-card animate-fade-in" style={{ maxWidth: '400px', width: '100%', background: 'var(--bg-primary)' }}>
            <h4 className="title" style={{ fontSize: '1.25rem', marginBottom: '0.5rem' }}>Delete Student File?</h4>
            <p className="subtitle" style={{ fontSize: '0.875rem', marginBottom: '1.5rem' }}>
              This action is permanent and cannot be undone. All database mappings for this record will be purged.
            </p>
            <div className="flex justify-end gap-3">
              <button 
                onClick={() => setDeleteId(null)}
                className="btn btn-secondary text-xs"
              >
                Cancel
              </button>
              <button 
                onClick={handleConfirmDelete}
                className="btn btn-danger text-xs"
              >
                Delete Record
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default StudentList;
