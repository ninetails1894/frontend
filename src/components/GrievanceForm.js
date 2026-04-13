import React, { useState } from 'react';
import axios from 'axios';

const GrievanceForm = () => {
    const [formData, setFormData] = useState({
        name: '', collegeRoll: '', department: '', email: '', phone: '', message: ''
    });
    const [submitted, setSubmitted] = useState(false);

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        axios.post('http://localhost:5000/complaints/add', formData)
            .then(() => {
                setSubmitted(true);
                setFormData({ name: '', collegeRoll: '', department: '', email: '', phone: '', message: '' });
            })
            .catch(err => alert("Error submitting request."));
    };

    if (submitted) {
        return (
            <div className="alert alert-success mt-4 shadow-sm text-center" role="alert">
                <h4 className="alert-heading">Submission Received!</h4>
                <p>Your Response has been submitted. The support will get in touch with you shortly.</p>
                <button className="btn btn-outline-success btn-sm" onClick={() => setSubmitted(false)}>Send another query</button>
            </div>
        );
    }

    return (
        <div className="card p-4 shadow-sm border-0">
            <h3 className="mb-4 text-danger">Grievance & Query Portal</h3>
            <form onSubmit={handleSubmit}>
                <div className="row">
                    <div className="col-md-6 mb-3">
                        <input type="text" name="name" placeholder="Full Name" className="form-control" onChange={handleChange} value={formData.name} required />
                    </div>
                    <div className="col-md-6 mb-3">
                        <input type="text" name="collegeRoll" placeholder="College Roll Number" className="form-control" onChange={handleChange} value={formData.collegeRoll} required />
                    </div>
                </div>
                <div className="row">
                    <div className="col-md-6 mb-3">
                        <input type="text" name="department" placeholder="Department" className="form-control" onChange={handleChange} value={formData.department} required />
                    </div>
                    <div className="col-md-6 mb-3">
                        <input type="email" name="email" placeholder="Email Address" className="form-control" onChange={handleChange} value={formData.email} required />
                    </div>
                </div>
                <div className="mb-3">
                    <input type="text" name="phone" placeholder="Phone Number" className="form-control" onChange={handleChange} value={formData.phone} required />
                </div>
                <div className="mb-3">
                    <textarea name="message" placeholder="Describe your Issue" className="form-control" rows="4" onChange={handleChange} value={formData.message} required></textarea>
                </div>
                <button type="submit" className="btn btn-danger w-100 py-2">Submit</button>
            </form>
        </div>
    );
};

export default GrievanceForm;