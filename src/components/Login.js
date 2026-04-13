import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

const Login = () => {
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const [role, setRole] = useState('Student'); // Default role
    const navigate = useNavigate();

    const handleLogin = async (e) => {
    e.preventDefault();
    try {
        const res = await axios.post('http://localhost:5000/auth/login', { username, password, role });
        
        localStorage.setItem('token', res.data.token);
        localStorage.setItem('role', res.data.role);
        // Save the Roll Number instead of email
        localStorage.setItem('roll', res.data.roll); 

        alert(`Login Successful as ${res.data.role}`);
        navigate('/');
        window.location.reload(); 
    } catch (err) {
        alert("Login failed! Check credentials.");
    }
};

    return (
        <div className="container mt-5">
            <div className="row justify-content-center">
                <div className="col-md-4">
                    <div className="card shadow-lg border-0">
                        <div className="card-header bg-primary text-white text-center">
                            <h4 className="mb-0">University Portal</h4>
                        </div>
                        <div className="card-body p-4">
                            <form onSubmit={handleLogin}>
                                {/* Role Selection Dropdown */}
                                <div className="mb-3">
                                    <label className="form-label fw-bold">Select Role</label>
                                    <select 
                                        className="form-select" 
                                        value={role} 
                                        onChange={(e) => setRole(e.target.value)}
                                    >
                                        <option value="Student">Student</option>
                                        <option value="Teacher">Teacher</option>
                                        <option value="Admin">Admin</option>
                                    </select>
                                </div>

                                <div className="mb-3">
                                    <label className="form-label">Username</label>
                                    <input type="text" className="form-control" 
                                        onChange={(e) => setUsername(e.target.value)} required />
                                </div>
                                <div className="mb-4">
                                    <label className="form-label">Password</label>
                                    <input type="password" className="form-control" 
                                        onChange={(e) => setPassword(e.target.value)} required />
                                </div>
                                <button type="submit" className="btn btn-primary w-100 py-2">Sign In</button>
                            </form>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Login;