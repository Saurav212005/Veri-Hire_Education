import React, { useState } from 'react';
import axios from 'axios';

const CreatePostModal = ({ onClose }) => {
    const [content, setContent] = useState('');
    const [file, setFile] = useState(null);
    const [loading, setLoading] = useState(false);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);

        const storedUser = localStorage.getItem('user');
        const user = storedUser ? JSON.parse(storedUser).user : { username: 'Anonymous' };

        const formData = new FormData();
        formData.append('content', content);
        formData.append('author', user.username || 'Anonymous');
        if (file) {
            formData.append('file', file);
        }

        try {
            await axios.post('http://localhost:8080/api/posts', formData, {
                headers: {
                    'Content-Type': 'multipart/form-data'
                }
            });
            alert('Post created successfully!');
            onClose();
            window.location.reload(); // Refresh to see new post
        } catch (error) {
            console.error('Error creating post:', error);
            alert('Failed to create post.');
        } finally {
            setLoading(false);
        }
    };

    const modalStyle = {
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        backgroundColor: 'rgba(0,0,0,0.7)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        zIndex: 1000
    };

    const contentStyle = {
        backgroundColor: 'white',
        padding: '24px',
        borderRadius: '8px',
        width: '500px',
        maxWidth: '90%'
    };

    return (
        <div style={modalStyle}>
            <div style={contentStyle}>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '16px' }}>
                    <h2 style={{ margin: 0 }}>Create a post</h2>
                    <button onClick={onClose} style={{ border: 'none', background: 'none', fontSize: '20px', cursor: 'pointer' }}>×</button>
                </div>
                <form onSubmit={handleSubmit}>
                    <textarea
                        style={{ width: '100%', height: '100px', padding: '12px', marginBottom: '16px', borderRadius: '4px', border: '1px solid #ccc', resize: 'vertical' }}
                        placeholder="What do you want to talk about?"
                        value={content}
                        onChange={(e) => setContent(e.target.value)}
                        required
                    />
                    <div style={{ marginBottom: '16px' }}>
                        <label style={{ display: 'block', marginBottom: '8px', fontWeight: '500' }}>Add Media (Image, Video, Audio)</label>
                        <input
                            type="file"
                            onChange={(e) => setFile(e.target.files[0])}
                            accept="image/*,video/*,audio/*,.pdf,.doc,.docx"
                        />
                    </div>
                    <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '12px' }}>
                        <button type="button" onClick={onClose} style={{ padding: '8px 16px', borderRadius: '16px', border: '1px solid #666', background: 'white', cursor: 'pointer' }}>Cancel</button>
                        <button type="submit" disabled={loading} style={{ padding: '8px 16px', borderRadius: '16px', border: 'none', background: '#0a66c2', color: 'white', fontWeight: '600', cursor: 'pointer', opacity: loading ? 0.7 : 1 }}>
                            {loading ? 'Posting...' : 'Post'}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default CreatePostModal;
