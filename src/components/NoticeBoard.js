import React, { useState, useEffect } from 'react';
import axios from 'axios';

const NoticeBoard = () => {
    const [notices, setNotices] = useState([]);
    const [category, setCategory] = useState('Fees');
    const userRole = localStorage.getItem('role');
    const token = localStorage.getItem('token');

    const fetchNotices = () => {
        // Fetching all notices for the selected category
        axios.get(`http://localhost:5000/notices/`, {
            headers: { 'auth-token': token }
        })
        .then(res => {
            const filtered = res.data.filter(n => 
                n.category.trim().toLowerCase() === category.trim().toLowerCase()
            );

            // THE USP LOGIC: Sort by Urgency first, then by Date
            const sorted = filtered.sort((a, b) => {
                if (a.isUrgent === b.isUrgent) {
                    return new Date(b.createdAt) - new Date(a.createdAt); // Newest first if urgency is same
                }
                return a.isUrgent ? -1 : 1; // Urgent stays on top
            });

            setNotices(sorted);
        })
        .catch(err => console.log(err));
    };

    useEffect(() => {
        fetchNotices();
    }, [category]);

    const handleDelete = (id) => {
        if(window.confirm("Are you sure you want to delete this notice?")) {
            axios.delete(`http://localhost:5000/notices/${id}`, {
                headers: { 'auth-token': token }
            })
            .then(() => {
                alert("Notice removed.");
                fetchNotices(); // Refresh list
            })
            .catch(err => alert("Error deleting notice"));
        }
    };

    return (
        <div className="card shadow-sm border-0 mt-4">
            <div className="card-header bg-dark text-white text-center">
                <h5 className="mb-0"><i className="bi bi-clipboard-data me-2"></i>College Notice Board</h5>
            </div>
            <div className="card-body bg-white">
                {/* Category Navigation */}
                <div className="btn-group w-100 mb-4 shadow-sm" role="group">
                    {['Fees', 'Fests and Seminars', 'Placements'].map((cat) => (
                        <button
                            key={cat}
                            className={`btn py-2 fw-semibold ${category === cat ? 'btn-primary' : 'btn-outline-primary'}`}
                            onClick={() => setCategory(cat)}
                        >
                            {cat}
                        </button>
                    ))}
                </div>

                <div className="notice-list">
                    {notices && notices.length > 0 ? (
                        notices.map((notice, index) => (
                            <div 
                                key={index} 
                                className={`p-4 mb-3 border-start border-5 rounded shadow-sm position-relative
                                    ${notice.isUrgent 
                                        ? 'border-danger bg-white urgent-glow' 
                                        : 'border-primary bg-light'}`}
                                style={notice.isUrgent ? {animation: 'glow 2s infinite'} : {}}
                            >
                                {/* Urgent Badge */}
                                {notice.isUrgent && (
                                    <span className="badge bg-danger mb-2 px-3 py-2 pulse-badge">
                                        <i className="bi bi-exclamation-triangle-fill me-2"></i>URGENT
                                    </span>
                                )}

                                <div className="d-flex justify-content-between align-items-start">
                                    <div>
                                        <h5 className={`fw-bold mb-1 ${notice.isUrgent ? 'text-danger' : 'text-primary'}`}>
                                            {notice.title}
                                        </h5>
                                        <p className="mb-3 text-dark lead" style={{fontSize: '1rem'}}>{notice.content}</p>
                                    </div>
                                    
                                    {/* Admin Delete Action */}
                                    {userRole === 'Admin' && (
                                        <button 
                                            className="btn btn-outline-danger btn-sm border-0" 
                                            onClick={() => handleDelete(notice._id)}
                                        >
                                            <i className="bi bi-trash3-fill"></i>
                                        </button>
                                    )}
                                </div>

                                <div className="d-flex justify-content-between align-items-center mt-3 pt-2 border-top">
                                    <small className="text-muted fw-bold">Issued by: {notice.author}</small>
                                    <small className="badge bg-secondary text-white">
                                        {new Date(notice.createdAt).toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' })}
                                    </small>
                                </div>
                            </div>
                        ))
                    ) : (
                        <div className="text-center py-5 border rounded-3 bg-light">
                            <i className="bi bi-info-circle text-muted fs-1"></i>
                            <p className="text-muted mt-2 mb-0 italic">No notices found for <strong>{category}</strong>.</p>
                        </div>
                    )}
                </div>
            </div>
            
            {/* CSS for the Glow Effect - You can also move this to App.css */}
            <style>{`
                @keyframes glow {
                    0% { box-shadow: 0 0 5px #dc3545; }
                    50% { box-shadow: 0 0 15px #dc3545; }
                    100% { box-shadow: 0 0 5px #dc3545; }
                }
                .urgent-glow {
                    border-left-width: 8px !important;
                }
                .pulse-badge {
                    animation: pulse 1.5s infinite;
                }
                @keyframes pulse {
                    0% { transform: scale(1); }
                    50% { transform: scale(1.05); }
                    100% { transform: scale(1); }
                }
            `}</style>
        </div>
    );
};

export default NoticeBoard;