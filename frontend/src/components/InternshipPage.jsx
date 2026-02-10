import React from 'react';
import Navbar from './Navbar';

const InternshipPage = () => {
    // Dummy Data
    const internships = [
        { id: 101, title: 'React Intern', company: 'StartupHub', location: 'Delhi', stipend: '₹15k/mo' },
        { id: 102, title: 'Marketing Intern', company: 'GrowthCo', location: 'Remote', stipend: '₹10k/mo' },
        { id: 103, title: 'Design Intern', company: 'CreativeStudio', location: 'Mumbai', stipend: '₹12k/mo' },
        { id: 104, title: 'Content Writer Intern', company: 'MediaHouse', location: 'Bangalore', stipend: '₹8k/mo' },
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
                        <h3 style={{ fontSize: '18px', fontWeight: '600' }}>Internships for You</h3>
                    </div>
                    {internships.map(internship => (
                        <div key={internship.id} style={jobItemStyle}>
                            <div style={{ fontWeight: '600', color: '#0a66c2', fontSize: '16px' }}>{internship.title}</div>
                            <div style={{ fontSize: '14px', marginTop: '4px' }}>{internship.company}</div>
                            <div style={{ fontSize: '12px', color: '#666', marginTop: '4px' }}>
                                {internship.location} • {internship.stipend}
                            </div>
                            <button style={{ marginTop: '8px', padding: '6px 16px', borderRadius: '16px', border: '1px solid #0a66c2', color: '#0a66c2', background: 'white', fontWeight: '600', cursor: 'pointer' }}>Apply</button>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default InternshipPage;
