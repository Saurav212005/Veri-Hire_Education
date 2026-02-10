import React, { useState, useEffect } from 'react';
import Navbar from './Navbar';

const MePage = () => {
    const [user, setUser] = useState({});

    useEffect(() => {
        const storedUser = localStorage.getItem('user');
        if (storedUser) {
            setUser(JSON.parse(storedUser).user || {});
        }
    }, []);

    const containerStyle = {
        backgroundColor: '#f3f2ef',
        minHeight: '100vh',
        paddingTop: '72px',
        fontFamily: '-apple-system, system-ui, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", "Fira Sans", Ubuntu, Oxygen, "Oxygen Sans", Cantarell, "Droid Sans", "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Lucida Grande", Helvetica, Arial, sans-serif'
    };

    const contentStyle = {
        maxWidth: '800px',
        margin: '0 auto',
        padding: '0 20px'
    };

    const cardStyle = {
        backgroundColor: 'white',
        borderRadius: '8px',
        boxShadow: '0 0 0 1px rgba(0,0,0,0.08)',
        marginBottom: '10px',
        overflow: 'hidden',
        position: 'relative'
    };

    const backgroundBanner = {
        background: '#a0b4b7',
        height: '200px',
    };

    const avatarStyle = {
        width: '160px',
        height: '160px',
        borderRadius: '50%',
        border: '4px solid white',
        position: 'absolute',
        top: '120px',
        left: '24px',
        backgroundColor: '#e1e9ee',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        fontSize: '64px',
        color: '#0a66c2'
    };

    const profileInfoStyle = {
        marginTop: '90px',
        padding: '24px'
    };

    return (
        <div style={containerStyle}>
            <Navbar />
            <div style={contentStyle}>
                <div style={cardStyle}>
                    <div style={backgroundBanner}></div>
                    <div style={avatarStyle}>
                        {user.username ? user.username.charAt(0).toUpperCase() : 'U'}
                    </div>
                    <div style={profileInfoStyle}>
                        <h1 style={{ fontSize: '24px', fontWeight: '600', marginBottom: '4px' }}>{user.username || 'User Name'}</h1>
                        <div style={{ fontSize: '16px', color: '#191919', marginBottom: '8px' }}>
                            {user.role === 'STUDENT' ? 'Student at ' + (user.collegeName || 'University') : 'Employee at ' + (user.companyName || 'Company')}
                        </div>
                        <div style={{ fontSize: '14px', color: '#666', marginBottom: '16px' }}>
                            Based in {user.location || 'India'}
                        </div>
                        <div style={{ display: 'flex', gap: '8px' }}>
                            <button style={{ padding: '6px 16px', borderRadius: '16px', border: 'none', background: '#0a66c2', color: 'white', fontWeight: '600', cursor: 'pointer' }}>Open to work</button>
                            <button style={{ padding: '6px 16px', borderRadius: '16px', border: '1px solid #0a66c2', background: 'white', color: '#0a66c2', fontWeight: '600', cursor: 'pointer' }}>Add profile section</button>
                        </div>
                    </div>
                </div>

                <div style={{ ...cardStyle, padding: '24px' }}>
                    <h2 style={{ fontSize: '20px', fontWeight: '600', marginBottom: '16px' }}>About</h2>
                    <p style={{ fontSize: '14px', color: '#191919' }}>
                        Passionate about technology and building solutions. Eager to learn and grow in the field of software development.
                    </p>
                </div>
            </div>
        </div>
    );
};

export default MePage;
