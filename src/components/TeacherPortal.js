import React, { useState } from 'react';
import axios from 'axios';

const TeacherPortal = () => {
    const [roll, setRoll] = useState('');
    const [studentData, setStudentData] = useState(null);
    const [semToUpdate, setSemToUpdate] = useState('sem5');
    const token = localStorage.getItem('token');

    const handleSearch = () => {
        if (!roll) return alert("Please enter a roll number");
        
        axios.get(`http://localhost:5000/students/mydata/${roll}`, {
            headers: { 'auth-token': token }
        })
        .then(res => {
            setStudentData(res.data);
        })
        .catch(err => {
            console.error(err);
            alert("Student not found or unauthorized access.");
        });
    };

    const handleSubjectChange = (index, e) => {
        const updatedSubjects = [...studentData.academicRecords[semToUpdate].subjects];
        updatedSubjects[index][e.target.name] = e.target.value;
        setStudentData({
            ...studentData,
            academicRecords: {
                ...studentData.academicRecords,
                [semToUpdate]: { ...studentData.academicRecords[semToUpdate], subjects: updatedSubjects }
            }
        });
    };

    const addSubjectField = () => {
        const updatedSubjects = [...studentData.academicRecords[semToUpdate].subjects, { name: '', marks: 0 }];
        setStudentData({
            ...studentData,
            academicRecords: {
                ...studentData.academicRecords,
                [semToUpdate]: { ...studentData.academicRecords[semToUpdate], subjects: updatedSubjects }
            }
        });
    };

    const handleUpdate = (e) => {
        e.preventDefault();
        const payload = {
            attendance: studentData.attendance,
            section: studentData.section,
            sem5Subjects: studentData.academicRecords.sem5.subjects,
            sem6Subjects: studentData.academicRecords.sem6.subjects
        };

        axios.post(`http://localhost:5000/students/update/${studentData._id}`, payload, {
            headers: { 'auth-token': token }
        })
        .then(() => alert("Academic Records & CGPA Updated Successfully!"))
        .catch(err => console.log(err));
    };

    return (
        <div className="card shadow-sm border-0 p-4 mb-4 bg-light">
            <h4 className="text-success mb-3"><i className="bi bi-person-badge"></i> Faculty Management Console</h4>
            
            {/* Search Bar */}
            <div className="input-group mb-4 shadow-sm">
                <input 
                    type="text" 
                    className="form-control" 
                    placeholder="Search Student by Roll No (e.g., 2)" 
                    onChange={(e) => setRoll(e.target.value)} 
                />
                <button className="btn btn-success px-4" onClick={handleSearch}>Load Profile</button>
            </div>

            {studentData && (
                <form onSubmit={handleUpdate} className="p-3 bg-white rounded shadow-sm border">
                    
                    {/* Identity Header */}
                    <div className="alert d-flex justify-content-between align-items-center mb-4" 
                         style={{ backgroundColor: '#0c3547', borderColor: '#0d6efd', borderLeft: '8px solid #0dcaf0' }}>
                        <div>
                            <h5 className="mb-0" style={{ color: '#0dcaf0', fontWeight: 'bold' }}>
                                Editing Profile: {studentData.name}
                            </h5>
                            <small style={{ color: '#a5d8ff', fontSize: '0.9rem' }}>
                                University Roll: {studentData.rollNum}
                            </small>
                        </div>
                        <div className="text-end">
                            <span className="badge bg-primary px-3 py-2 shadow-sm">Roll No: {studentData.roll}</span>
                            <br />
                            <small style={{ color: '#ffffff', fontWeight: 'bold', display: 'block', marginTop: '5px' }}>
                                {studentData.department} - {studentData.semester}
                            </small>
                        </div>
                    </div>

                    <div className="row g-3 mb-4">
                        <div className="col-md-6">
                            <label className="form-label fw-bold">Attendance (%)</label>
                            <input type="number" className="form-control" value={studentData.attendance}
                                onChange={(e) => setStudentData({...studentData, attendance: e.target.value})} />
                        </div>
                        <div className="col-md-6">
                            <label className="form-label fw-bold">Section</label>
                            <input type="text" className="form-control" value={studentData.section}
                                onChange={(e) => setStudentData({...studentData, section: e.target.value})} />
                        </div>
                    </div>

                    <div className="mb-4 p-3 bg-light rounded border">
                        <label className="form-label fw-bold text-secondary">Academic Marks Update</label>
                        <select className="form-select mb-3 border-primary" value={semToUpdate} onChange={(e) => setSemToUpdate(e.target.value)}>
                            <option value="sem5">Semester 5</option>
                            <option value="sem6">Semester 6</option>
                        </select>
                        
                        {studentData.academicRecords[semToUpdate].subjects.map((s, i) => (
                            <div key={i} className="d-flex mb-2">
                                <input name="name" placeholder="Subject Name" className="form-control me-2" value={s.name} onChange={(e) => handleSubjectChange(i, e)} />
                                <input name="marks" type="number" placeholder="Marks" className="form-control" value={s.marks} onChange={(e) => handleSubjectChange(i, e)} />
                            </div>
                        ))}
                        <button type="button" className="btn btn-sm btn-outline-primary mt-2" onClick={addSubjectField}>+ Add Subject</button>
                    </div>

                    
                    <button type="submit" className="btn btn-primary w-100 py-3 fw-bold shadow-sm">
                        Commit Changes to Database
                    </button>
                </form>
            )}
        </div>
    );
};

export default TeacherPortal;