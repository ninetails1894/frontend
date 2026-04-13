import React, { useState } from 'react';
import axios from 'axios';

const CreateStudent = ({ onStudentAdded }) => {
    // Basic fields including 'semester' which is required by the form
    const [student, setStudent] = useState({
        name: '', 
        roll: '', 
        rollNum: '', 
        semester: '', 
        department: '', 
        email: '', 
        section: 'A', 
        attendance: 0, 
        routine: ''
    });

    // Subject arrays start empty so they are optional
    const [sem5Subjects, setSem5Subjects] = useState([]);
    const [sem6Subjects, setSem6Subjects] = useState([]);

    const handleChange = (e) => {
        setStudent({ ...student, [e.target.name]: e.target.value });
    };

    const handleSubjectChange = (sem, index, e) => {
        const list = sem === 5 ? [...sem5Subjects] : [...sem6Subjects];
        list[index][e.target.name] = e.target.value;
        sem === 5 ? setSem5Subjects(list) : setSem6Subjects(list);
    };

    const addSubjectField = (sem) => {
        const newSubject = { name: '', marks: 0 };
        sem === 5 ? setSem5Subjects([...sem5Subjects, newSubject]) : setSem6Subjects([...sem6Subjects, newSubject]);
    };

    const onSubmit = (e) => {
        e.preventDefault();
        const token = localStorage.getItem('token');

        // Construct payload with nested academic records
        const finalData = {
            ...student,
            academicRecords: {
                sem5: { subjects: sem5Subjects },
                sem6: { subjects: sem6Subjects }
            }
        };

        axios.post('http://localhost:5000/students/add', finalData, {
            headers: { 'auth-token': token }
        })
        .then(() => {
            alert("Student Registered Successfully!");
            onStudentAdded(); // Triggers refresh of the list below
            
            // Clear form
            setStudent({ name: '', roll: '', rollNum: '', semester: '', department: '', email: '', section: 'A', attendance: 0, routine: '' });
            setSem5Subjects([]);
            setSem6Subjects([]);
        })
        .catch(err => {
            console.error(err);
            alert("Error: " + (err.response?.data || "Could not add student"));
        });
    };

    return (
        <div className="card shadow-sm border-0 p-4 mb-4">
            <h4 className="text-primary mb-4 border-bottom pb-2">Student Registration</h4>
            <form onSubmit={onSubmit}>
                <div className="row g-3">
                    {/* Basic Information Section */}
                    <div className="col-md-4">
                        <label className="form-label fw-semibold">Full Name</label>
                        <input name="name" className="form-control" value={student.name} onChange={handleChange} required />
                    </div>
                    <div className="col-md-4">
                        <label className="form-label fw-semibold">Roll No (Login ID)</label>
                        <input name="roll" className="form-control" value={student.roll} onChange={handleChange} required />
                    </div>
                    <div className="col-md-4">
                        <label className="form-label fw-semibold">University Roll</label>
                        <input name="rollNum" className="form-control" value={student.rollNum} onChange={handleChange} required />
                    </div>
                    <div className="col-md-3">
                        <label className="form-label fw-semibold">Semester</label>
                        <input name="semester" placeholder="e.g. 6th" className="form-control" value={student.semester} onChange={handleChange} required />
                    </div>
                    <div className="col-md-3">
                        <label className="form-label fw-semibold">Department</label>
                        <input name="department" placeholder="BCA" className="form-control" value={student.department} onChange={handleChange} required />
                    </div>
                    <div className="col-md-3">
                        <label className="form-label fw-semibold">Section</label>
                        <input name="section" className="form-control" value={student.section} onChange={handleChange} />
                    </div>
                    <div className="col-md-3">
                        <label className="form-label fw-semibold">Email Address</label>
                        <input name="email" type="email" className="form-control" value={student.email} onChange={handleChange} required />
                    </div>

                    <hr className="my-4" />
                    
                    {/* Optional Academic Records Section */}
                    <div className="col-md-6 border-end">
                        <div className="d-flex justify-content-between align-items-center mb-2">
                            <h6 className="mb-0">5th Semester Marks (Optional)</h6>
                            <button type="button" className="btn btn-sm btn-outline-primary" onClick={() => addSubjectField(5)}>+ Add Subject</button>
                        </div>
                        {sem5Subjects.map((s, i) => (
                            <div key={i} className="d-flex mb-2">
                                <input name="name" placeholder="Subject Name" className="form-control form-control-sm me-2" onChange={(e) => handleSubjectChange(5, i, e)} required />
                                <input name="marks" type="number" placeholder="Marks" className="form-control form-control-sm" onChange={(e) => handleSubjectChange(5, i, e)} required />
                            </div>
                        ))}
                    </div>

                    <div className="col-md-6">
                        <div className="d-flex justify-content-between align-items-center mb-2">
                            <h6 className="mb-0">6th Semester Marks (Optional)</h6>
                            <button type="button" className="btn btn-sm btn-outline-primary" onClick={() => addSubjectField(6)}>+ Add Subject</button>
                        </div>
                        {sem6Subjects.map((s, i) => (
                            <div key={i} className="d-flex mb-2">
                                <input name="name" placeholder="Subject Name" className="form-control form-control-sm me-2" onChange={(e) => handleSubjectChange(6, i, e)} required />
                                <input name="marks" type="number" placeholder="Marks" className="form-control form-control-sm" onChange={(e) => handleSubjectChange(6, i, e)} required />
                            </div>
                        ))}
                    </div>
                </div>

                <div className="mt-4">
                    <button type="submit" className="btn btn-primary btn-lg w-100 shadow-sm">
                        Register Student & Save Data
                    </button>
                </div>
            </form>
        </div>
    );
};

export default CreateStudent;