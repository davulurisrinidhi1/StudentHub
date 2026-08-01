import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft, Edit3, Mail, Phone, Calendar, User, Building, BookOpen, Clock, MapPin, FileCheck } from 'lucide-react';
import { studentService } from '../services/api';

const StudentDetails = ({ setToast }) => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [student, setStudent] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchStudent = async () => {
      try {
        const data = await studentService.getStudentById(id);
        setStudent(data);
      } catch (err) {
        console.error(err);
        setToast({ message: 'Failed to retrieve student profile details', type: 'error' });
        navigate('/students');
      } finally {
        setLoading(false);
      }
    };
    fetchStudent();
  }, [id, navigate, setToast]);

  if (loading) {
    return (
      <div className="glass-card skeleton" style={{ maxWidth: '42rem', margin: '0 auto', height: '24rem' }}></div>
    );
  }

  const getInitials = () => {
    if (!student) return 'ST';
    return `${student.firstName[0]}${student.lastName[0]}`;
  };

  const formattedDob = student?.dateOfBirth 
    ? new Date(student.dateOfBirth).toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'long',
        day: 'numeric'
      }) 
    : 'Not Specified';

  const formattedCreatedAt = student?.createdAt
    ? new Date(student.createdAt).toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'long',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
      })
    : 'Not Available';

  return (
    <div className="animate-fade-in" style={{ maxWidth: '42rem', margin: '0 auto', display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
      <div>
        <button
          onClick={() => navigate('/students')}
          className="btn btn-secondary text-xs"
        >
          <ArrowLeft size={16} /> Back to Directory
        </button>
      </div>

      <div className="glass-card" style={{ padding: '2rem', position: 'relative', overflow: 'hidden' }}>
        <div style={{ position: 'absolute', top: 0, right: 0, width: '96px', height: '96px', background: 'linear-gradient(to bottom right, rgba(99, 102, 241, 0.2), transparent)', borderBottomLeftRadius: '100%', pointerEvents: 'none' }}></div>

        <div className="flex" style={{ flexDirection: 'row', alignItems: 'center', gap: '1.5rem', paddingBottom: '1.5rem', borderBottom: '1px solid var(--border-color)', flexWrap: 'wrap' }}>
          <div style={{ width: '80px', height: '80px', borderRadius: '50%', background: 'linear-gradient(to bottom right, var(--primary), var(--accent-cyan))', padding: '2px', boxShadow: 'var(--shadow-lg)' }}>
            <div style={{ width: '100%', height: '100%', borderRadius: '50%', backgroundColor: 'var(--bg-secondary)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 'bold', color: 'var(--text-primary)', fontSize: '1.5rem' }}>
              {getInitials()}
            </div>
          </div>

          <div style={{ flex: 1 }}>
            <div className="flex" style={{ alignItems: 'center', gap: '0.75rem', flexWrap: 'wrap' }}>
              <h2 className="title" style={{ fontSize: '1.5rem', margin: 0 }}>
                {student?.firstName} {student?.lastName}
              </h2>
              <span className="badge badge-indigo">
                Year {student?.yearOfStudy}
              </span>
            </div>
            <p style={{ color: 'var(--text-muted)', fontSize: '0.75rem', marginTop: '0.375rem', display: 'flex', alignItems: 'center', gap: '4px' }}>
              <FileCheck size={14} /> ID: #{student?.id}
            </p>
          </div>

          <button
            onClick={() => navigate(`/edit-student/${student?.id}`)}
            className="btn btn-primary text-xs"
          >
            <Edit3 size={16} /> Edit Record
          </button>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '1.5rem', marginTop: '2rem' }}>
          
          <div className="flex flex-col gap-4">
            <div className="flex" style={{ alignItems: 'flex-start', gap: '0.75rem' }}>
              <Mail size={20} style={{ color: 'var(--text-muted)', marginTop: '2px' }} />
              <div>
                <span style={{ display: 'block', fontSize: '0.625rem', textTransform: 'uppercase', fontWeight: 'bold', color: 'var(--text-muted)' }}>Email Address</span>
                <span style={{ fontSize: '0.875rem', fontWeight: '600', color: 'var(--text-primary)' }}>{student?.email}</span>
              </div>
            </div>

            <div className="flex" style={{ alignItems: 'flex-start', gap: '0.75rem' }}>
              <Phone size={20} style={{ color: 'var(--text-muted)', marginTop: '2px' }} />
              <div>
                <span style={{ display: 'block', fontSize: '0.625rem', textTransform: 'uppercase', fontWeight: 'bold', color: 'var(--text-muted)' }}>Phone Number</span>
                <span style={{ fontSize: '0.875rem', fontWeight: '600', color: 'var(--text-primary)' }}>{student?.phoneNumber || 'None'}</span>
              </div>
            </div>

            <div className="flex" style={{ alignItems: 'flex-start', gap: '0.75rem' }}>
              <Building size={20} style={{ color: 'var(--text-muted)', marginTop: '2px' }} />
              <div>
                <span style={{ display: 'block', fontSize: '0.625rem', textTransform: 'uppercase', fontWeight: 'bold', color: 'var(--text-muted)' }}>Academic Department</span>
                <span style={{ fontSize: '0.875rem', fontWeight: '600', color: 'var(--text-primary)' }}>{student?.department}</span>
              </div>
            </div>

            <div className="flex" style={{ alignItems: 'flex-start', gap: '0.75rem' }}>
              <BookOpen size={20} style={{ color: 'var(--text-muted)', marginTop: '2px' }} />
              <div>
                <span style={{ display: 'block', fontSize: '0.625rem', textTransform: 'uppercase', fontWeight: 'bold', color: 'var(--text-muted)' }}>Enrolled Course</span>
                <span style={{ fontSize: '0.875rem', fontWeight: '600', color: 'var(--text-primary)' }}>{student?.course}</span>
              </div>
            </div>
          </div>

          <div className="flex flex-col gap-4">
            <div className="flex" style={{ alignItems: 'flex-start', gap: '0.75rem' }}>
              <User size={20} style={{ color: 'var(--text-muted)', marginTop: '2px' }} />
              <div>
                <span style={{ display: 'block', fontSize: '0.625rem', textTransform: 'uppercase', fontWeight: 'bold', color: 'var(--text-muted)' }}>Gender</span>
                <span style={{ fontSize: '0.875rem', fontWeight: '600', color: 'var(--text-primary)' }}>{student?.gender || 'Unspecified'}</span>
              </div>
            </div>

            <div className="flex" style={{ alignItems: 'flex-start', gap: '0.75rem' }}>
              <Calendar size={20} style={{ color: 'var(--text-muted)', marginTop: '2px' }} />
              <div>
                <span style={{ display: 'block', fontSize: '0.625rem', textTransform: 'uppercase', fontWeight: 'bold', color: 'var(--text-muted)' }}>Date of Birth</span>
                <span style={{ fontSize: '0.875rem', fontWeight: '600', color: 'var(--text-primary)' }}>{formattedDob}</span>
              </div>
            </div>

            <div className="flex" style={{ alignItems: 'flex-start', gap: '0.75rem' }}>
              <MapPin size={20} style={{ color: 'var(--text-muted)', marginTop: '2px' }} />
              <div>
                <span style={{ display: 'block', fontSize: '0.625rem', textTransform: 'uppercase', fontWeight: 'bold', color: 'var(--text-muted)' }}>Residential Address</span>
                <span style={{ fontSize: '0.875rem', fontWeight: '600', color: 'var(--text-primary)', whiteSpace: 'pre-wrap' }}>{student?.address || 'No Address Listed'}</span>
              </div>
            </div>

            <div className="flex" style={{ alignItems: 'flex-start', gap: '0.75rem' }}>
              <Clock size={20} style={{ color: 'var(--text-muted)', marginTop: '2px' }} />
              <div>
                <span style={{ display: 'block', fontSize: '0.625rem', textTransform: 'uppercase', fontWeight: 'bold', color: 'var(--text-muted)' }}>Created At</span>
                <span style={{ fontSize: '0.75rem', fontWeight: '600', color: 'var(--text-secondary)' }}>{formattedCreatedAt}</span>
              </div>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};

export default StudentDetails;
