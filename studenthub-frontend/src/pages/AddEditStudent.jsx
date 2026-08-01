import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft, Save, Loader2, UserPlus } from 'lucide-react';
import { studentService } from '../services/api';

const departmentsList = ['Computer Science', 'Electrical Engineering', 'Mechanical Engineering', 'Business Administration', 'Data Science'];
const coursesList = ['Web Development', 'Machine Learning', 'Power Systems', 'Thermodynamics', 'Financial Accounting', 'Marketing Strategy', 'Data Visualization', 'Control Systems', 'Fluid Mechanics'];

const AddEditStudent = ({ setToast }) => {
  const { id } = useParams();
  const navigate = useNavigate();
  const isEditMode = !!id;

  // Form Fields State
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phoneNumber: '',
    gender: '',
    dateOfBirth: '',
    department: '',
    course: '',
    yearOfStudy: '',
    address: ''
  });

  // UI State
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [fetching, setFetching] = useState(isEditMode);

  useEffect(() => {
    if (isEditMode) {
      const fetchStudentDetails = async () => {
        try {
          const data = await studentService.getStudentById(id);
          // Prefill state
          setFormData({
            firstName: data.firstName,
            lastName: data.lastName,
            email: data.email,
            phoneNumber: data.phoneNumber || '',
            gender: data.gender || '',
            dateOfBirth: data.dateOfBirth || '',
            department: data.department,
            course: data.course,
            yearOfStudy: data.yearOfStudy.toString(),
            address: data.address || ''
          });
        } catch (err) {
          console.error(err);
          setToast({ message: 'Failed to retrieve student record details', type: 'error' });
          navigate('/students');
        } finally {
          setFetching(false);
        }
      };
      fetchStudentDetails();
    }
  }, [id, isEditMode, navigate, setToast]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    // Clear field-specific error as user types
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  const validate = () => {
    const tempErrors = {};
    if (!formData.firstName.trim()) tempErrors.firstName = 'First name is required';
    if (!formData.lastName.trim()) tempErrors.lastName = 'Last name is required';
    
    if (!formData.email.trim()) {
      tempErrors.email = 'Email is required';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      tempErrors.email = 'Invalid email format';
    }

    if (formData.phoneNumber && !/^\+?[0-9\-\s]{7,15}$/.test(formData.phoneNumber)) {
      tempErrors.phoneNumber = 'Phone format must match e.g. +1555123456';
    }

    if (!formData.department) tempErrors.department = 'Department is required';
    if (!formData.course) tempErrors.course = 'Course is required';
    if (!formData.yearOfStudy) tempErrors.yearOfStudy = 'Year of study is required';

    setErrors(tempErrors);
    return Object.keys(tempErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) {
      setToast({ message: 'Please fix validation errors in the form', type: 'warning' });
      return;
    }

    setLoading(true);
    // Payload clean mapping
    const payload = {
      ...formData,
      yearOfStudy: parseInt(formData.yearOfStudy, 10),
      phoneNumber: formData.phoneNumber || null,
      gender: formData.gender || null,
      dateOfBirth: formData.dateOfBirth || null,
      address: formData.address || null
    };

    try {
      if (isEditMode) {
        await studentService.updateStudent(id, payload);
        setToast({ message: 'Student record successfully updated!', type: 'success' });
      } else {
        await studentService.createStudent(payload);
        setToast({ message: 'Student record successfully created!', type: 'success' });
      }
      navigate('/students');
    } catch (err) {
      console.error(err);
      if (err.response && err.response.data) {
        const apiData = err.response.data;
        if (apiData.message) {
          if (typeof apiData.message === 'object') {
            // Nested validation errors from controller advice
            setErrors(apiData.message);
            setToast({ message: 'Validation failed on server', type: 'error' });
          } else {
            setToast({ message: apiData.message, type: 'error' });
            if (apiData.message.includes('email') || apiData.message.includes('Email')) {
              setErrors(prev => ({ ...prev, email: apiData.message }));
            }
          }
        } else {
          setToast({ message: 'An API communication error occurred', type: 'error' });
        }
      } else {
        setToast({ message: 'Failed to save student record', type: 'error' });
      }
    } finally {
      setLoading(false);
    }
  };

  if (fetching) {
    return (
      <div className="glass-card skeleton" style={{ maxWidth: '42rem', margin: '0 auto', height: '24rem' }}></div>
    );
  }

  return (
    <div className="animate-fade-in" style={{ maxWidth: '42rem', margin: '0 auto', display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
      {/* Back link */}
      <div>
        <button
          onClick={() => navigate('/students')}
          className="btn btn-secondary text-xs"
        >
          <ArrowLeft size={16} /> Cancel & Return
        </button>
      </div>

      {/* Form Card */}
      <div className="glass-card" style={{ padding: '2rem' }}>
        <div className="flex items-center gap-3" style={{ paddingBottom: '1rem', borderBottom: '1px solid var(--border-color)', marginBottom: '1.5rem' }}>
          <div style={{ width: '40px', height: '40px', borderRadius: '12px', background: 'rgba(99, 102, 241, 0.1)', border: '1px solid rgba(99, 102, 241, 0.2)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--primary)' }}>
            <UserPlus size={20} />
          </div>
          <div>
            <h2 className="title" style={{ fontSize: '1.25rem' }}>
              {isEditMode ? 'Modify Student Record' : 'Register New Student'}
            </h2>
            <p className="subtitle" style={{ fontSize: '0.75rem', marginTop: '0.125rem', marginBottom: 0 }}>
              Fill in the academic and personal details to save the profile.
            </p>
          </div>
        </div>

        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
          {/* Identity Name Fields row */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1rem' }}>
            <div className="form-group" style={{ marginBottom: 0 }}>
              <label className="form-label">First Name *</label>
              <input
                type="text"
                name="firstName"
                className="form-input text-xs"
                style={{ borderColor: errors.firstName ? 'var(--accent-rose)' : undefined }}
                placeholder="John"
                value={formData.firstName}
                onChange={handleChange}
              />
              {errors.firstName && <p className="error-text">{errors.firstName}</p>}
            </div>

            <div className="form-group" style={{ marginBottom: 0 }}>
              <label className="form-label">Last Name *</label>
              <input
                type="text"
                name="lastName"
                className="form-input text-xs"
                style={{ borderColor: errors.lastName ? 'var(--accent-rose)' : undefined }}
                placeholder="Doe"
                value={formData.lastName}
                onChange={handleChange}
              />
              {errors.lastName && <p className="error-text">{errors.lastName}</p>}
            </div>
          </div>

          {/* Email and Phone number row */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1rem' }}>
            <div className="form-group" style={{ marginBottom: 0 }}>
              <label className="form-label">Email Address *</label>
              <input
                type="email"
                name="email"
                className="form-input text-xs"
                style={{ borderColor: errors.email ? 'var(--accent-rose)' : undefined }}
                placeholder="john.doe@example.com"
                value={formData.email}
                onChange={handleChange}
              />
              {errors.email && <p className="error-text">{errors.email}</p>}
            </div>

            <div className="form-group" style={{ marginBottom: 0 }}>
              <label className="form-label">Phone Number</label>
              <input
                type="text"
                name="phoneNumber"
                className="form-input text-xs"
                style={{ borderColor: errors.phoneNumber ? 'var(--accent-rose)' : undefined }}
                placeholder="+1555123456"
                value={formData.phoneNumber}
                onChange={handleChange}
              />
              {errors.phoneNumber && <p className="error-text">{errors.phoneNumber}</p>}
            </div>
          </div>

          {/* Academic Department and course row */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))', gap: '1rem' }}>
            <div className="form-group" style={{ marginBottom: 0 }}>
              <label className="form-label">Department *</label>
              <select
                name="department"
                className="form-input text-xs"
                style={{ borderColor: errors.department ? 'var(--accent-rose)' : undefined }}
                value={formData.department}
                onChange={handleChange}
              >
                <option value="">Select Department</option>
                {departmentsList.map(dept => <option key={dept} value={dept}>{dept}</option>)}
              </select>
              {errors.department && <p className="error-text">{errors.department}</p>}
            </div>

            <div className="form-group" style={{ marginBottom: 0 }}>
              <label className="form-label">Course *</label>
              <select
                name="course"
                className="form-input text-xs"
                style={{ borderColor: errors.course ? 'var(--accent-rose)' : undefined }}
                value={formData.course}
                onChange={handleChange}
              >
                <option value="">Select Course</option>
                {coursesList.map(c => <option key={c} value={c}>{c}</option>)}
              </select>
              {errors.course && <p className="error-text">{errors.course}</p>}
            </div>

            <div className="form-group" style={{ marginBottom: 0 }}>
              <label className="form-label">Year of Study *</label>
              <select
                name="yearOfStudy"
                className="form-input text-xs"
                style={{ borderColor: errors.yearOfStudy ? 'var(--accent-rose)' : undefined }}
                value={formData.yearOfStudy}
                onChange={handleChange}
              >
                <option value="">Select Year</option>
                {[1, 2, 3, 4].map(y => <option key={y} value={y.toString()}>Year {y}</option>)}
              </select>
              {errors.yearOfStudy && <p className="error-text">{errors.yearOfStudy}</p>}
            </div>
          </div>

          {/* Gender and DoB row */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1rem' }}>
            <div className="form-group" style={{ marginBottom: 0 }}>
              <label className="form-label">Gender</label>
              <select
                name="gender"
                className="form-input text-xs"
                value={formData.gender}
                onChange={handleChange}
              >
                <option value="">Select Gender</option>
                <option value="Male">Male</option>
                <option value="Female">Female</option>
                <option value="Other">Other</option>
              </select>
            </div>

            <div className="form-group" style={{ marginBottom: 0 }}>
              <label className="form-label">Date of Birth</label>
              <input
                type="date"
                name="dateOfBirth"
                className="form-input text-xs"
                value={formData.dateOfBirth}
                onChange={handleChange}
              />
            </div>
          </div>

          {/* Address field */}
          <div className="form-group" style={{ marginBottom: 0 }}>
            <label className="form-label">Residential Address</label>
            <textarea
              name="address"
              rows="3"
              className="form-input text-xs"
              style={{ resize: 'none' }}
              placeholder="Enter full physical address..."
              value={formData.address}
              onChange={handleChange}
            />
          </div>

          {/* Submit Button */}
          <div style={{ paddingTop: '1rem', borderTop: '1px solid var(--border-color)', display: 'flex', justifyContent: 'flex-end', gap: '0.75rem', marginTop: '0.5rem' }}>
            <button
              type="button"
              onClick={() => navigate('/students')}
              className="btn btn-secondary text-xs"
              style={{ padding: '10px 24px' }}
            >
              Cancel
            </button>
            
            <button
              type="submit"
              disabled={loading}
              className="btn btn-primary text-xs"
              style={{ padding: '10px 24px' }}
            >
              {loading ? (
                <>
                  <Loader2 size={16} className="animate-spin" />
                  Saving Profile...
                </>
              ) : (
                <>
                  <Save size={16} />
                  {isEditMode ? 'Update Profile' : 'Register Student'}
                </>
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AddEditStudent;
