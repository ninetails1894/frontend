import React, { useState } from 'react';
import axios from 'axios';

const AddNotice = ({ onNoticeAdded }) => {
    const [notice, setNotice] = useState({
        title: '',
        content: '',
        author: '',
        category: 'Fees',
        isUrgent: false, // NEW: Added isUrgent state
        date: new Date().toISOString().split('T')[0]
    });

    const handleChange = (e) => {
        const { name, value, type, checked } = e.target;
        setNotice({ 
            ...notice, 
            [name]: type === 'checkbox' ? checked : value 
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        const token = localStorage.getItem('token');
        try {
            await axios.post('http://localhost:5000/notices/add', notice, {
                headers: { 'auth-token': token }
            });
            alert("Notice Published Successfully!");
            
            // Reset form including the toggle
            setNotice({ 
                title: '', 
                content: '', 
                author: '', 
                category: 'Fees', 
                isUrgent: false, 
                date: new Date().toISOString().split('T')[0] 
            });
            
            onNoticeAdded(); 
        } catch (err) {
            alert("Error: " + (err.response?.data || "Server Error"));
        }
    };

    return (
        <div className="card shadow-sm border-0 p-3 mb-4 bg-light">
            <h5 className="text-primary mb-3">
                <i className="bi bi-megaphone-fill"></i> Post New Announcement
            </h5>
            <form onSubmit={handleSubmit}>
                <div className="row g-3">
                    <div className="col-md-6">
                        <input name="title" placeholder="Notice Title" className="form-control" value={notice.title} onChange={handleChange} required />
                    </div>
                    <div className="col-md-3">
                        <select name="category" className="form-select" value={notice.category} onChange={handleChange}>
                            <option value="Fees">Fees</option>
                            <option value="Fests and Seminars">Fests and Seminars</option>
                            <option value="Placements">Placements</option>
                        </select>
                    </div>
                    <div className="col-md-3">
                        <input name="author" placeholder="Author (e.g. HOD)" className="form-control" value={notice.author} onChange={handleChange} required />
                    </div>
                    <div className="col-12">
                        <textarea name="content" placeholder="Type notice content here..." className="form-control" rows="2" value={notice.content} onChange={handleChange} required></textarea>
                    </div>
                    <div className="col-md-4">
                        <input name="date" type="date" className="form-control" value={notice.date} onChange={handleChange} required />
                    </div>
                    
                    {/* NEW: Urgent Toggle Switch */}
                    <div className="col-md-4 d-flex align-items-center">
                        <div className="form-check form-switch">
                            <input 
                                className="form-check-input" 
                                type="checkbox" 
                                name="isUrgent" 
                                id="urgentToggle" 
                                checked={notice.isUrgent} 
                                onChange={handleChange} 
                            />
                            <label className="form-check-label fw-bold text-danger ms-2" htmlFor="urgentToggle">
                                Mark as Urgent
                            </label>
                        </div>
                    </div>

                    <div className="col-md-4">
                        <button type="submit" className="btn btn-primary w-100 fw-bold">
                            Publish to Notice Board
                        </button>
                    </div>
                </div>
            </form>
        </div>
    );
};

export default AddNotice;