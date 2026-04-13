import React, { useState, useEffect } from 'react';
import axios from 'axios';

const AttendanceAlert = ({ refresh }) => {
    const [atRiskStudents, setAtRiskStudents] = useState([]);
    const token = localStorage.getItem('token');

    useEffect(() => {
        axios.get('http://localhost:5000/students/', {
            headers: { 'auth-token': token }
        })
        .then(res => {
            // THE USP LOGIC: Filter students with attendance < 75%
            const filtered = res.data.filter(s => s.attendance < 75);
            setAtRiskStudents(filtered);
        })
        .catch(err => console.log(err));
    }, [refresh, token]);

    if (atRiskStudents.length === 0) return null; // Hide if everyone is safe

    return (
        <div className="card border-danger shadow-sm mb-4">
            <div className="card-header bg-danger text-white d-flex justify-content-between align-items-center">
                <h5 className="mb-0"><i className="bi bi-exclamation-triangle-fill"></i> Attendance Alert: Students at Risk</h5>
                <span className="badge bg-light text-danger">{atRiskStudents.length} Students</span>
            </div>
            <div className="card-body p-0">
                <table className="table table-hover mb-0">
                    <thead className="table-light">
                        <tr>
                            <th>Name</th>
                            <th>Roll No</th>
                            <th>Attendance</th>
                            <th>Status</th>
                        </tr>
                    </thead>
                    <tbody>
                        {atRiskStudents.map(student => (
                            <tr key={student._id} className="table-danger">
                                <td className="fw-bold">{student.name}</td>
                                <td>{student.roll}</td>
                                <td className="text-danger fw-bold">{student.attendance}%</td>
                                <td>
                                    <span className="badge rounded-pill bg-danger">Shortage</span>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
            <div className="card-footer bg-white">
                <small className="text-muted">Note: Mandatory attendance is 75% as per University norms.</small>
            </div>
        </div>
    );
};

export default AttendanceAlert;