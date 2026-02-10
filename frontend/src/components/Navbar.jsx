import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import CreatePostModal from './CreatePostModal';

const Navbar = () => {
    const navigate = useNavigate();
    const [isPostModalOpen, setIsPostModalOpen] = useState(false);

    const navbarStyle = {
        backgroundColor: 'white',
        padding: '0 20px',
        height: '52px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        position: 'fixed',
        width: '100%',
        top: 0,
        zIndex: 10,
        boxShadow: '0 0 0 1px rgba(0,0,0,0.08)'
    };

    const linkStyle = {
        textDecoration: 'none',
        color: '#666',
        fontSize: '14px',
        cursor: 'pointer',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center'
    };

    const postButtonStyle = {
        padding: '6px 16px',
        borderRadius: '16px',
        border: 'none',
        backgroundColor: '#0a66c2',
        color: 'white',
        fontWeight: '600',
        cursor: 'pointer',
        marginLeft: '20px'
    };

    return (
        <>
            <nav style={navbarStyle}>
                <div style={{ display: 'flex', alignItems: 'center' }}>
                    <Link to="/home" style={{ textDecoration: 'none' }}>
                        <div style={{ color: '#0a66c2', fontSize: '30px', fontWeight: 'bold', marginRight: '10px' }}>in</div>
                    </Link>
                    <input type="text" placeholder="Search" style={{ backgroundColor: '#eef3f8', border: 'none', padding: '8px', borderRadius: '4px' }} />
                </div>
                <div style={{ display: 'flex', gap: '20px', alignItems: 'center' }}>
                    <Link to="/home" style={linkStyle}>Home</Link>
                    <Link to="/my-network" style={linkStyle}>My Network</Link>
                    <Link to="/jobs" style={linkStyle}>Jobs</Link>
                    <Link to="/internships" style={linkStyle}>Internships</Link>
                    <Link to="/messaging" style={linkStyle}>Messaging</Link>
                    <Link to="/notifications" style={linkStyle}>Notifications</Link>
                    <Link to="/me" style={linkStyle}>Me</Link>

                    <button style={postButtonStyle} onClick={() => setIsPostModalOpen(true)}>
                        Post
                    </button>
                </div>
            </nav>
            {isPostModalOpen && <CreatePostModal onClose={() => setIsPostModalOpen(false)} />}
        </>
    );
};

export default Navbar;
