import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import axios from 'axios';

const LoginPage = () => {
    const [formData, setFormData] = useState({
        username: '',
        password: '',
        role: 'STUDENT'
    });
    const navigate = useNavigate();

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            const response = await axios.post('http://localhost:8080/api/auth/login', formData);
            if (response.status === 200) {
                localStorage.setItem('user', JSON.stringify(response.data));
                navigate('/home');
            }
        } catch (error) {
            alert('Login Failed: ' + (error.response?.data?.message || 'Invalid credentials'));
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
        minWidth: '400px'
    };

    const rightSideStyle = {
        flex: '1',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        alignItems: 'center',
        padding: '40px',
        backgroundColor: 'white',
        height: '100vh'
    };

    const formContainerStyle = {
        width: '100%',
        maxWidth: '450px',
    };

    const logoStyle = {
        display: 'flex',
        alignItems: 'center',
        fontSize: '32px',
        fontWeight: 'bold',
        marginBottom: '20px',
        color: 'white'
    };

    const logoBoxStyle = {
        backgroundColor: 'white',
        color: '#0073b1', // Inverted for left side
        padding: '2px 6px',
        borderRadius: '4px',
        marginLeft: '4px',
        marginRight: '8px'
    };

    const inputStyle = {
        width: '100%',
        padding: '14px 16px',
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
        marginBottom: '8px'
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
        marginTop: '20px',
        boxShadow: '0 4px 6px rgba(0, 115, 177, 0.2)'
    };

    return (
        <div style={pageStyle}>
            {/* Left Side */}
            <div style={leftSideStyle}>
                <div style={logoStyle}>
                    <span style={{ color: 'white' }}>Veri</span>
                    <span style={logoBoxStyle}>Hire</span>
                    <span style={{ color: '#e0e0e0', fontWeight: '400' }}>Education</span>
                </div>
                <h1 style={{ fontSize: '48px', lineHeight: '1.2', marginBottom: '20px' }}>
                    Welcome Back!
                </h1>
                <p style={{ fontSize: '18px', color: '#ccc', maxWidth: '80%' }}>
                    Sign in to access your dashboard, potential candidates, and internship opportunities.
                </p>
            </div>

            {/* Right Side */}
            <div style={rightSideStyle}>
                <div style={formContainerStyle}>
                    <div style={{ display: 'flex', alignItems: 'center', marginBottom: '30px', justifyContent: 'center', color: '#0073b1', fontSize: '24px', fontWeight: 'bold' }}>
                        <span style={{ marginRight: '10px' }}>Sign In</span>
                    </div>

                    <form onSubmit={handleSubmit}>
                        <div>
                            <label style={labelStyle}>I am a...</label>
                            <select
                                name="role"
                                value={formData.role}
                                onChange={handleChange}
                                style={inputStyle}
                            >
                                <option value="STUDENT">Student / Intern</option>
                                <option value="EMPLOYEE">Company Official</option>
                            </select>
                        </div>

                        <div>
                            <label style={labelStyle}>Username</label>
                            <input
                                type="text"
                                name="username"
                                placeholder="Username"
                                value={formData.username}
                                onChange={handleChange}
                                style={inputStyle}
                                required
                            />
                        </div>

                        <div>
                            <label style={labelStyle}>Password</label>
                            <input
                                type="password"
                                name="password"
                                placeholder="Password"
                                value={formData.password}
                                onChange={handleChange}
                                style={inputStyle}
                                required
                            />
                        </div>

                        <div style={{ textAlign: 'right', marginBottom: '20px' }}>
                            <a href="#" style={{ color: '#0073b1', fontSize: '14px', textDecoration: 'none', fontWeight: '600' }}>Forgot Password?</a>
                        </div>

                        <button type="submit" style={buttonStyle}>Sign in</button>
                    </form>

                    <div style={{ marginTop: '30px', fontSize: '15px', textAlign: 'center', color: '#666' }}>
                        New to VeriHire? <Link to="/signup" style={{ color: '#0073b1', fontWeight: 'bold', textDecoration: 'none' }}>Join now</Link>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default LoginPage;
