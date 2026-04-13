import React, { useState, useEffect } from 'react';
import axios from 'axios';

const StudentList = () => {
    const [students, setStudents] = useState([]);
    // Get the role from localStorage to decide what to show
    const userRole = localStorage.getItem('role');
    const token = localStorage.getItem('token');

    // 1. Function to fetch all students
    const fetchStudents = () => {
        // We must send the token in the headers now
        axios.get('http://localhost:5000/students/', {
            headers: { 'auth-token': token }
        })
        .then(res => {
            setStudents(res.data);
        })
        .catch(err => {
    if(err.response && err.response.status === 403) {
        console.log("Student access restricted - this is normal.");
    }
});
    };

    useEffect(() => {
        fetchStudents();
    }, []);

    // 2. Handle the Delete functionality
    const handleDelete = () => {
        const rollToDelete = prompt("Enter the Roll Number of the student you want to delete:");
        
        if (rollToDelete) {
            axios.delete(`http://localhost:5000/students/delete/${rollToDelete}`, {
                headers: { 'auth-token': token }
            })
            .then(res => {
                alert(res.data);
                fetchStudents(); 
            })
            .catch(err => {
                // If a Teacher tries to delete, the backend will send a 403
                if(err.response && err.response.status === 403) {
                    alert("Access Denied: Only Admins can delete students.");
                } else {
                    alert("Error: Student not found or server error.");
                }
            });
        }
    };

    return (
        <div className="mt-5 mb-5">
            <div className="d-flex justify-content-between align-items-center mb-3">
                <h3 className="text-primary">Registered Students</h3>
                
                {/* 3. CONDITIONAL UI: Only show Delete button if user is Admin */}
                {userRole === 'Admin' && (
                    <button className="btn btn-danger" onClick={handleDelete}>
                        Delete Student by Roll
                    </button>
                )}
            </div>

            <div className="table-responsive">
                <table className="table table-hover table-bordered shadow-sm">
                    <thead className="table-dark">
                        <tr>
                            <th>Name</th>
                            <th>Roll No</th>
                            <th>University Roll</th>
                            <th>Department</th>
                            <th>Semester</th>
                        </tr>
                    </thead>
                    <tbody>
                        {students.length > 0 ? (
                            students.map(s => (
                                <tr key={s._id}>
                                    <td>{s.name}</td>
                                    <td>{s.roll}</td>
                                    <td>{s.rollNum}</td>
                                    <td>{s.department}</td>
                                    <td>{s.semester}</td>
                                </tr>
                            ))
                        ) : (
                            <tr>
                                <td colSpan="5" className="text-center text-muted">
                                    {token ? "No students found in database." : "Please login to see data."}
                                </td>
                            </tr>
                        )}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default StudentList;