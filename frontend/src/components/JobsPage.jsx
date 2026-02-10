import React from 'react';
import Navbar from './Navbar';

const JobsPage = () => {
    // Dummy Data
    const jobs = [
        { id: 1, title: 'Software Engineer', company: 'TechCorp', location: 'Bangalore', type: 'Full-time' },
        { id: 2, title: 'Frontend Developer', company: 'WebSolutions', location: 'Remote', type: 'Full-time' },
        { id: 3, title: 'Data Scientist', company: 'DataAI', location: 'Hyderabad', type: 'Full-time' },
        { id: 4, title: 'Backend Developer', company: 'CloudSystems', location: 'Pune', type: 'Full-time' },
        { id: 5, title: 'DevOps Engineer', company: 'InfraOps', location: 'Mumbai', type: 'Full-time' },
    ];

    const containerStyle = {
        backgroundColor: '#f3f2ef',
        minHeight: '100vh',
        paddingTop: '72px',
        fontFamily: '-apple-system, system-ui, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", "Fira Sans", Ubuntu, Oxygen, "Oxygen Sans", Cantarell, "Droid Sans", "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Lucida Grande", Helvetica, Arial, sans-serif'
    };

    const contentStyle = {
        maxWidth: '1128px',
        margin: '0 auto',
        padding: '0 20px'
    };

    const cardStyle = {
        backgroundColor: 'white',
        borderRadius: '8px',
        boxShadow: '0 0 0 1px rgba(0,0,0,0.08)',
        marginBottom: '10px',
        overflow: 'hidden'
    };

    const jobItemStyle = {
        padding: '16px',
        borderBottom: '1px solid #e0e0e0',
        cursor: 'pointer'
    };

    return (
        <div style={containerStyle}>
            <Navbar />
            <div style={contentStyle}>
                <div style={cardStyle}>
                    <div style={{ padding: '12px 16px', borderBottom: '1px solid #e0e0e0' }}>
                        <h3 style={{ fontSize: '18px', fontWeight: '600' }}>Recommended Jobs for you</h3>
                    </div>
                    {jobs.map(job => (
                        <div key={job.id} style={jobItemStyle}>
                            <div style={{ fontWeight: '600', color: '#0a66c2', fontSize: '16px' }}>{job.title}</div>
                            <div style={{ fontSize: '14px', marginTop: '4px' }}>{job.company}</div>
                            <div style={{ fontSize: '12px', color: '#666', marginTop: '4px' }}>
                                {job.location} • {job.type}
                            </div>
                            <button style={{ marginTop: '8px', padding: '6px 16px', borderRadius: '16px', border: '1px solid #0a66c2', color: '#0a66c2', background: 'white', fontWeight: '600', cursor: 'pointer' }}>Apply</button>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default JobsPage;
