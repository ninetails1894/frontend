import React, { useState, useEffect } from 'react';
import axios from 'axios';
import AttendanceChart from './AttendanceChart';

const MyStatus = () => {
    const [data, setData] = useState(null);
    const roll = localStorage.getItem('roll');
    const token = localStorage.getItem('token');

    useEffect(() => {
        axios.get(`http://localhost:5000/students/mydata/${roll}`, {
            headers: { 'auth-token': token }
        })
        .then(res => setData(res.data))
        .catch(err => console.log(err));
    }, [roll, token]);

    if (!data) return <div className="text-center mt-5">Loading...</div>;

    const renderTable = (sem) => (
        <table className="table table-sm mt-2">
            <thead><tr className="table-secondary"><th>Subject</th><th>Marks</th></tr></thead>
            <tbody>
                {sem.subjects.map((s, i) => (
                    <tr key={i}><td>{s.name}</td><td>{s.marks}</td></tr>
                ))}
            </tbody>
        </table>
    );

    return (
        <div className="mt-4">
            <div className="row">
                <div className="col-md-4">
                    <div className="card shadow-sm p-3 text-center">
                        <h4>Attendance</h4>
                        <AttendanceChart percentage={data.attendance} />
                    </div>
                </div>
                <div className="col-md-8">
                    <div className="card shadow-sm p-3">
                        <div className="d-flex justify-content-between">
                            <h4>Academic Transcript</h4>
                            <h4 className="text-primary">CGPA: {data.academicRecords.cgpa.toFixed(2)}</h4>
                        </div>
                        <div className="row mt-3">
                            <div className="col-md-6">
                                <h6>Semester 5 ({data.academicRecords.sem5.sgpa.toFixed(2)} SGPA)</h6>
                                {renderTable(data.academicRecords.sem5)}
                            </div>
                            <div className="col-md-6">
                                <h6>Semester 6 ({data.academicRecords.sem6.sgpa.toFixed(2)} SGPA)</h6>
                                {renderTable(data.academicRecords.sem6)}
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default MyStatus;