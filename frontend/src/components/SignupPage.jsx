import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { Upload, FileText } from 'lucide-react'; // Assuming lucide-react is installed or will be

const SignupPage = () => {
    const [activeTab, setActiveTab] = useState('STUDENT');
    const [formData, setFormData] = useState({
        username: '',
        password: '', // Kept for backend compatibility
        collegeName: '',
        idProof: null,
        companyName: '',
        companyEmail: '',
        companyIdCard: null
    });
    const navigate = useNavigate();

    const handleChange = (e) => {
        const { name, value, files } = e.target;
        if (files) {
            setFormData({ ...formData, [name]: files[0] });
        } else {
            setFormData({ ...formData, [name]: value });
        }
    };

    const handleSubmit = async (e) => {
        // e.preventDefault(); // Triggered by button

        const endpoint = activeTab === 'STUDENT'
            ? 'http://localhost:8080/api/auth/signup/student'
            : 'http://localhost:8080/api/auth/signup/employee';

        const submitData = new FormData();
        submitData.append('username', formData.username);
        // Default password if empty for demo purposes, but ideally user sets it
        submitData.append('password', formData.password || '123456');

        if (activeTab === 'STUDENT') {
            submitData.append('collegeName', formData.collegeName);
            if (formData.idProof) {
                submitData.append('idProof', formData.idProof);
            }
        } else {
            submitData.append('companyEmail', formData.companyEmail);
            if (formData.companyIdCard) {
                submitData.append('companyIdCard', formData.companyIdCard);
            }
        }

        try {
            const response = await axios.post(endpoint, submitData, {
                headers: { 'Content-Type': 'multipart/form-data' }
            });
            const status = response.data?.message;
            alert(status || "Signup Successful!");
            navigate('/login');
        } catch (err) {
            console.error(err);
            alert('Signup Failed: ' + (err.response?.data?.message || err.message || 'Unknown error'));
        }
    };

    // --- STYLES ---
    const pageStyle = {
        display: 'flex',
        minHeight: '100vh',
        fontFamily: '"Segoe UI", sans-serif',
        backgroundColor: 'white',
        width: '100%',
        overflow: 'hidden'
    };

    const leftSideStyle = {
        flex: '1',
        background: 'linear-gradient(135deg, #0073b1 0%, #005582 100%)',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        alignItems: 'flex-start',
        padding: '80px',
        color: 'white',
        position: 'relative',
        minWidth: '400px' // Ensure it doesn't disappear on medium screens
    };

    const rightSideStyle = {
        flex: '1',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        alignItems: 'center',
        padding: '40px',
        backgroundColor: 'white',
        overflowY: 'auto', // Allow scrolling if form is long
        height: '100vh'
    };

    const formContainerStyle = {
        width: '100%',
        maxWidth: '500px', // Wider than before for "browser feel"
    };

    const logoStyle = {
        display: 'flex',
        alignItems: 'center',
        fontSize: '32px',
        fontWeight: 'bold',
        marginBottom: '20px',
        color: 'white' // White on the blue background
    };

    const logoBoxStyle = {
        backgroundColor: 'white',
        color: '#0073b1',
        padding: '2px 6px',
        borderRadius: '4px',
        marginLeft: '4px',
        marginRight: '8px'
    };

    const tabContainerStyle = {
        display: 'flex',
        justifyContent: 'flex-start',
        borderBottom: '2px solid #f0f0f0',
        marginBottom: '30px',
        width: '100%'
    };

    const tabStyle = (isActive) => ({
        padding: '16px 24px',
        cursor: 'pointer',
        fontSize: '16px',
        fontWeight: '600',
        color: isActive ? '#0073b1' : '#666',
        borderBottom: isActive ? '3px solid #0073b1' : '3px solid transparent',
        transition: 'all 0.2s',
        marginBottom: '-2px' // Overlap the container border
    });

    const inputStyle = {
        width: '100%',
        padding: '14px 16px', // Larger touch targets
        borderRadius: '6px',
        border: '1px solid #ddd',
        fontSize: '15px',
        boxSizing: 'border-box',
        marginBottom: '20px',
        backgroundColor: '#fafafa'
    };

    const labelStyle = {
        display: 'block',
        fontSize: '14px',
        fontWeight: '600',
        color: '#444',
        marginBottom: '8px',
        marginTop: '10px'
    };

    const fileUploadBoxStyle = {
        border: '2px dashed #0073b1', // Blue dashed styling
        borderRadius: '8px',
        padding: '40px',
        textAlign: 'center',
        cursor: 'pointer',
        marginTop: '10px',
        backgroundColor: '#f0f7fb', // Light blue tint
        position: 'relative',
        transition: 'background 0.2s'
    };

    const buttonStyle = {
        width: '100%',
        padding: '16px',
        backgroundColor: '#0073b1',
        color: 'white',
        border: 'none',
        borderRadius: '30px',
        fontSize: '18px',
        fontWeight: '700',
        cursor: 'pointer',
        marginTop: '40px',
        boxShadow: '0 4px 6px rgba(0, 115, 177, 0.2)'
    };

    return (
        <div style={pageStyle}>
            {/* Left Side - Branding */}
            <div style={leftSideStyle}>
                <div style={logoStyle}>
                    <span style={{ color: 'white' }}>Veri</span>
                    <span style={logoBoxStyle}>Hire</span>
                    <span style={{ color: '#e0e0e0', fontWeight: '400' }}>Education</span>
                </div>
                <h1 style={{ fontSize: '48px', lineHeight: '1.2', marginBottom: '20px' }}>
                    Verify your potential.<br />Hire with confidence.
                </h1>
                <p style={{ fontSize: '18px', color: '#ccc', maxWidth: '80%' }}>
                    Join the most trusted platform for educational verification and professional hiring. Secure, AI-driven, and fast.
                </p>
                <div style={{ marginTop: 'auto', fontSize: '14px', color: '#rgba(255,255,255,0.6)' }}>
                    © 2026 VeriHire Inc.
                </div>
            </div>

            {/* Right Side - Form */}
            <div style={rightSideStyle}>
                <div style={formContainerStyle}>
                    <h2 style={{ fontSize: '32px', fontWeight: 'bold', marginBottom: '10px', color: '#111' }}>Create Account</h2>
                    <p style={{ fontSize: '16px', color: '#666', marginBottom: '40px' }}>
                        Already have an account? <span style={{ color: '#0073b1', cursor: 'pointer', fontWeight: '600' }} onClick={() => navigate('/login')}>Sign in</span>
                    </p>

                    {/* Tabs */}
                    <div style={tabContainerStyle}>
                        <div
                            style={tabStyle(activeTab === 'STUDENT')}
                            onClick={() => setActiveTab('STUDENT')}
                        >
                            Student / Intern
                        </div>
                        <div
                            style={tabStyle(activeTab === 'EMPLOYEE')}
                            onClick={() => setActiveTab('EMPLOYEE')}
                        >
                            Company Official
                        </div>
                    </div>

                    {/* Form Content */}
                    <form onSubmit={(e) => { e.preventDefault(); handleSubmit(e); }}>
                        <div>
                            <label style={labelStyle}>Username</label>
                            <input
                                type="text"
                                name="username"
                                placeholder="Choose a username"
                                style={inputStyle}
                                value={formData.username}
                                onChange={handleChange}
                            />
                        </div>

                        <div>
                            <label style={labelStyle}>Password</label>
                            <input
                                type="password"
                                name="password"
                                placeholder="Create a strong password"
                                style={inputStyle}
                                value={formData.password}
                                onChange={handleChange}
                            />
                        </div>

                        {activeTab === 'STUDENT' ? (
                            <>
                                <div>
                                    <label style={labelStyle}>School / College</label>
                                    <input
                                        type="text"
                                        name="collegeName"
                                        placeholder="Enter full institution name"
                                        style={inputStyle}
                                        value={formData.collegeName}
                                        onChange={handleChange}
                                    />
                                </div>

                                <div>
                                    <label style={labelStyle}>Upload Student ID (PDF)</label>
                                    <div style={fileUploadBoxStyle}>
                                        <input
                                            type="file"
                                            name="idProof"
                                            accept=".pdf,image/*"
                                            style={{ opacity: 0, position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', cursor: 'pointer' }}
                                            onChange={handleChange}
                                        />
                                        <FileText size={40} color="#0073b1" />
                                        <div style={{ color: '#0073b1', fontWeight: '600', marginTop: '12px', fontSize: '16px' }}>
                                            {formData.idProof ? formData.idProof.name : 'Click to Upload PDF'}
                                        </div>
                                        <div style={{ fontSize: '13px', color: '#666', marginTop: '4px' }}>Secure verification check</div>
                                    </div>
                                </div>
                            </>
                        ) : (
                            <>
                                <div>
                                    <label style={labelStyle}>Company Official Email</label>
                                    <input
                                        type="email"
                                        name="companyEmail"
                                        placeholder="name@company.com"
                                        style={inputStyle}
                                        value={formData.companyEmail}
                                        onChange={handleChange}
                                    />
                                    <div style={{ fontSize: '13px', color: '#666', marginTop: '-15px', marginBottom: '20px' }}>
                                        Must be a verifiable business domain (AI checked).
                                    </div>
                                </div>

                                <div>
                                    <label style={labelStyle}>Upload Company ID Badge</label>
                                    <div style={fileUploadBoxStyle}>
                                        <input
                                            type="file"
                                            name="companyIdCard"
                                            style={{ opacity: 0, position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', cursor: 'pointer' }}
                                            onChange={handleChange}
                                        />
                                        <Upload size={40} color="#0073b1" />
                                        <div style={{ color: '#0073b1', fontWeight: '600', marginTop: '12px', fontSize: '16px' }}>
                                            {formData.companyIdCard ? formData.companyIdCard.name : 'Upload ID Card'}
                                        </div>
                                        <div style={{ fontSize: '13px', color: '#666', marginTop: '4px' }}>Drag and drop or click</div>
                                    </div>
                                </div>
                            </>
                        )}

                        <button type="submit" style={buttonStyle}>Complete Signup</button>
                    </form>
                </div>
            </div>
        </div>
    );
};

export default SignupPage;
