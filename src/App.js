import React, { useState, useEffect } from 'react';
import "bootstrap/dist/css/bootstrap.min.css";
import { BrowserRouter as Router, Route, Routes, Link, Navigate } from "react-router-dom";

// Component Imports
import CreateStudent from "./components/CreateStudent";
import StudentList from "./components/StudentList";
import GrievanceForm from "./components/GrievanceForm";
import NoticeBoard from "./components/NoticeBoard";
import Login from "./components/Login";
import MyStatus from "./components/MyStatus"; 
import TeacherPortal from "./components/TeacherPortal";
import AddNotice from "./components/AddNotice";
import AttendanceAlert from "./components/AttendanceAlert";

function App() {
  const [refresh, setRefresh] = useState(0);
  
  // Theme and Accessibility States
  const [theme, setTheme] = useState(localStorage.getItem('theme') || 'light');
  const [isAccessible, setIsAccessible] = useState(localStorage.getItem('accessibility') === 'true');

  const token = localStorage.getItem('token');
  const userRole = localStorage.getItem('role');
  const userRoll = localStorage.getItem('roll');

  // Triggered whenever theme or accessibility changes
  useEffect(() => {
    // Apply Theme
    document.documentElement.setAttribute('data-bs-theme', theme);
    
    // Apply Accessibility to BODY
    if (isAccessible) {
      document.body.classList.add('accessibility-mode');
    } else {
      document.body.classList.remove('accessibility-mode');
    }
    
    localStorage.setItem('theme', theme);
    localStorage.setItem('accessibility', isAccessible);
  }, [theme, isAccessible]);

  const toggleTheme = () => setTheme(prev => prev === 'light' ? 'dark' : 'light');
  const toggleAccess = () => setIsAccessible(prev => !prev);
  const triggerRefresh = () => setRefresh(prev => prev + 1);
  const handleLogout = () => { localStorage.clear(); window.location.href = "/login"; };

  return (
    <Router>
      <nav className={`navbar navbar-expand-lg shadow mb-4 ${theme === 'dark' ? 'navbar-dark bg-dark border-bottom border-secondary' : 'navbar-dark bg-primary'}`}>
        <div className="container">
          <Link className="navbar-brand fw-bold" to="/">COLLEGE ERP</Link>
          
          <div className="collapse navbar-collapse" id="navbarNav">
            <div className="navbar-nav ms-auto align-items-center">
              
              <button className="btn btn-link nav-link me-2 p-0 border-0" onClick={toggleTheme}>
                {theme === 'light' ? <span className="fs-5 text-white">🌙</span> : <span className="fs-5 text-warning">☀️</span>}
              </button>

              <button 
                className={`btn btn-sm me-3 fw-bold shadow-sm ${isAccessible ? 'btn-accessible-active' : 'btn-outline-light'}`} 
                onClick={toggleAccess}
                style={{ transition: 'all 0.3s ease', minWidth: '130px' }}
              >
                <i className={`bi ${isAccessible ? 'bi-eye-slash-fill' : 'bi-eye-fill'} me-1`}></i> 
                {isAccessible ? "VISUAL AID: ON" : "VISUAL AID"}
              </button>

              <Link className="nav-link text-white fw-semibold me-3" to="/">Dashboard</Link>
              <Link className="nav-link text-white fw-semibold me-3" to="/notices">Notice Board</Link>
              
              {!token ? (
                <Link className="btn btn-outline-light ms-2" to="/login">Login</Link>
              ) : (
                <div className="d-flex align-items-center">
                  <span className="badge bg-warning text-dark me-3">{userRole}</span>
                  <button className="btn btn-danger btn-sm" onClick={handleLogout}>Logout</button>
                </div>
              )}
            </div>
          </div>
        </div>
      </nav>

      <div className="container" style={{ minHeight: '75vh' }}>
        <Routes>
          <Route path="/login" element={<Login />} />
          <Route path="/" element={
            !token ? <Navigate to="/login" /> : (
              <div className="row">
                <div className="col-md-12">
                  <div className="d-flex justify-content-between align-items-center mb-4">
                    <h2 className={theme === 'dark' ? 'text-light' : 'text-secondary'}>ERP Dashboard</h2>
                    <span className="badge bg-success p-2">Session: {userRole}</span>
                  </div>
                  
                  {(userRole === 'Admin' || userRole === 'Teacher') && (
                    <AttendanceAlert refresh={refresh} />
                  )}

                  {userRole === 'Admin' && (
                    <>
                      <CreateStudent onStudentAdded={triggerRefresh} />
                      <div className="mt-4"><StudentList key={refresh} /></div>
                    </>
                  )}

                  {userRole === 'Teacher' && (
                    <div className="row mt-2">
                      <div className="col-md-12 mb-4"><TeacherPortal /></div>
                      <div className="col-md-12">
                        <h4 className={`border-bottom pb-2 ${theme === 'dark' ? 'text-light' : 'text-muted'}`}>Academic Records</h4>
                        <StudentList key={refresh} />
                      </div>
                    </div>
                  )}

                  {userRole === 'Student' && <MyStatus roll={userRoll} />}
                </div>
              </div>
            )
          } />
          <Route path="/notices" element={<div className="col-md-10 mt-4 mx-auto">{userRole === 'Admin' && <AddNotice onNoticeAdded={triggerRefresh} />}<NoticeBoard key={refresh} /></div>} />
          <Route path="/support" element={<div className="col-md-8 mt-4 mx-auto"><GrievanceForm /></div>} />
        </Routes>
      </div>
      
      <footer className={`text-center mt-5 py-4 border-top ${theme === 'dark' ? 'bg-dark text-light border-secondary' : 'bg-light text-muted'}`}>
        <div className="container">
          <p className="mb-1 fw-bold">StudentSync ERP</p>
          <small>Developed with MERN Stack &bull; &copy; 2026 Student ERP System</small>
        </div>
      </footer>
    </Router>
  );
}

export default App;