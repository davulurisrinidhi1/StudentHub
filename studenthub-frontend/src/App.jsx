import React, { useState } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import Sidebar from './components/Sidebar';
import Header from './components/Header';
import Toast from './components/Toast';
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import StudentList from './pages/StudentList';
import StudentDetails from './pages/StudentDetails';
import AddEditStudent from './pages/AddEditStudent';
import SearchFilter from './pages/SearchFilter';
import NotFound from './pages/NotFound';
import { authService } from './services/api';

// Protected layout wrapper
const ProtectedLayout = ({ children, title }) => {
  if (!authService.isAuthenticated()) {
    return <Navigate to="/login" replace />;
  }

  return (
    <div className="app-container">
      <div className="app-layout">
        {/* Sidebar Navigation */}
        <Sidebar />
        
        {/* Main Content Area */}
        <div className="main-content-wrapper">
          <Header title={title} />
          <main className="main-content">
            {children}
          </main>
        </div>
      </div>
    </div>
  );
};


const App = () => {
  const [toast, setToast] = useState(null);

  const showToast = (toastData) => {
    setToast(toastData);
  };

  return (
    <BrowserRouter>
      <Routes>
        {/* Public Login Route */}
        <Route 
          path="/login" 
          element={
            authService.isAuthenticated() 
              ? <Navigate to="/" replace /> 
              : <Login setToast={showToast} />
          } 
        />

        {/* Protected Dashboard Route */}
        <Route 
          path="/" 
          element={
            <ProtectedLayout title="Analytics Overview">
              <Dashboard setToast={showToast} />
            </ProtectedLayout>
          } 
        />

        {/* Protected Student Directory List */}
        <Route 
          path="/students" 
          element={
            <ProtectedLayout title="Students Directory">
              <StudentList setToast={showToast} />
            </ProtectedLayout>
          } 
        />

        {/* Protected Student Details Profile */}
        <Route 
          path="/students/:id" 
          element={
            <ProtectedLayout title="Student Profile Record">
              <StudentDetails setToast={showToast} />
            </ProtectedLayout>
          } 
        />

        {/* Protected Create Student Profile */}
        <Route 
          path="/add-student" 
          element={
            <ProtectedLayout title="Add Student File">
              <AddEditStudent setToast={showToast} />
            </ProtectedLayout>
          } 
        />

        {/* Protected Edit Student Profile */}
        <Route 
          path="/edit-student/:id" 
          element={
            <ProtectedLayout title="Modify Student File">
              <AddEditStudent setToast={showToast} />
            </ProtectedLayout>
          } 
        />

        {/* Protected Search & Filter Cards */}
        <Route 
          path="/search" 
          element={
            <ProtectedLayout title="Composite Search Filters">
              <SearchFilter setToast={showToast} />
            </ProtectedLayout>
          } 
        />

        {/* Catch-all 404 */}
        <Route path="*" element={<NotFound />} />
      </Routes>

      {/* Global Animated Status Alerts */}
      {toast && (
        <Toast 
          message={toast.message} 
          type={toast.type} 
          onClose={() => setToast(null)} 
        />
      )}
    </BrowserRouter>
  );
};

export default App;
