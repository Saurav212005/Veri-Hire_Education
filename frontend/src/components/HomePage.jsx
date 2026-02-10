import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useCopilotReadable, useCopilotAction } from "@copilotkit/react-core";
import Navbar from './Navbar';

const HomePage = () => {
    const [user, setUser] = useState({});
    const [posts, setPosts] = useState([]);
    const [fraudulentPosts, setFraudulentPosts] = useState({});

    useEffect(() => {
        const storedUser = localStorage.getItem('user');
        if (storedUser) {
            setUser(JSON.parse(storedUser).user || {});
        }
        fetchPosts();
    }, []);

    const fetchPosts = async () => {
        try {
            const response = await axios.get('http://localhost:8080/api/posts');
            const sortedPosts = response.data.sort((a, b) => b.id - a.id);
            setPosts(sortedPosts);
        } catch (error) {
            console.error('Error fetching posts:', error);
        }
    };

    // Provide posts to Copilot
    useCopilotReadable({
        description: "The list of user posts on the feed. Each post has content, author, and media type.",
        value: posts
    });

    // Define action for Copilot to flag fraud
    useCopilotAction({
        name: "flagFraudulentPost",
        description: "Flag a post as fraudulent or fake based on analysis. Provide the postId and a reason.",
        parameters: [
            { name: "postId", type: "number", description: "The ID of the post to flag" },
            { name: "reason", type: "string", description: "The reason why this post is considered fraud" }
        ],
        handler: ({ postId, reason }) => {
            setFraudulentPosts(prev => ({
                ...prev,
                [postId]: reason
            }));
            console.log(`Flagged post ${postId} as fraud: ${reason}`);
        }
    });

    // Styles
    const containerStyle = {
        backgroundColor: '#f3f2ef',
        minHeight: '100vh',
        paddingTop: '72px',
        fontFamily: '-apple-system, system-ui, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", "Fira Sans", Ubuntu, Oxygen, "Oxygen Sans", Cantarell, "Droid Sans", "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Lucida Grande", Helvetica, Arial, sans-serif'
    };

    const gridLayout = {
        display: 'grid',
        gridTemplateColumns: '1fr 3fr 1.5fr',
        gap: '24px',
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

    const profileCardStyle = {
        ...cardStyle,
        textAlign: 'center',
        paddingBottom: '12px'
    };

    const backgroundBanner = {
        background: '#a0b4b7',
        height: '60px',
    };

    const avatarStyle = {
        width: '72px',
        height: '72px',
        borderRadius: '50%',
        border: '2px solid white',
        margin: '-35px auto 12px',
        backgroundColor: '#e1e9ee',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        fontSize: '24px',
        color: '#0a66c2'
    };

    const postCardStyle = {
        ...cardStyle,
        padding: '12px 16px'
    };

    const mediaStyle = {
        width: '100%',
        marginTop: '12px',
        borderRadius: '8px',
        border: '1px solid #e0e0e0'
    };

    return (
        <div style={containerStyle}>
            <Navbar />

            <div style={gridLayout}>
                {/* Left Sidebar - Profile */}
                <div>
                    <div style={profileCardStyle}>
                        <div style={backgroundBanner}></div>
                        <div style={avatarStyle}>
                            {user.username ? user.username.charAt(0).toUpperCase() : 'U'}
                        </div>
                        <div style={{ fontWeight: '600', fontSize: '16px' }}>{user.username || 'User'}</div>
                        <div style={{ fontSize: '12px', color: '#666', marginTop: '4px' }}>
                            {user.collegeName || user.companyName || 'Student'}
                        </div>
                        <div style={{ borderTop: '1px solid #e0e0e0', marginTop: '12px', paddingTop: '12px', textAlign: 'left', paddingLeft: '12px' }}>
                            <div style={{ fontSize: '12px', color: '#666', fontWeight: '600' }}>Profile checkers</div>
                            <div style={{ fontSize: '12px', color: '#0a66c2', fontWeight: '600' }}>24</div>
                        </div>
                    </div>
                </div>

                {/* Main Feed - Posts */}
                <div>
                    <div style={cardStyle}>
                        <div style={{ padding: '12px 16px', display: 'flex', alignItems: 'center' }}>
                            <div style={{
                                width: '48px', height: '48px', borderRadius: '50%', backgroundColor: '#e1e9ee', marginRight: '12px', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#0a66c2', fontWeight: 'bold'
                            }}>
                                {user.username ? user.username.charAt(0).toUpperCase() : 'U'}
                            </div>
                            <button
                                style={{ flex: 1, textAlign: 'left', padding: '12px', borderRadius: '35px', border: '1px solid #666', backgroundColor: 'white', color: '#666', fontWeight: '600', cursor: 'pointer' }}
                                onClick={() => document.querySelector('nav button').click()} // Trigger post modal from navbar
                            >
                                Start a post
                            </button>
                        </div>
                    </div>

                    {posts.length === 0 ? (
                        <div style={{ ...postCardStyle, textAlign: 'center', padding: '40px' }}>
                            <p>No posts yet. Be the first to post!</p>
                        </div>
                    ) : (
                        posts.map(post => {
                            const isFraud = fraudulentPosts[post.id];
                            if (isFraud) {
                                return (
                                    <div key={post.id} style={{ ...postCardStyle, border: '2px solid red', backgroundColor: '#fff0f0' }}>
                                        <h3 style={{ color: 'red', margin: '0 0 8px 0' }}>⚠️ FRAUD DETECTED</h3>
                                        <p style={{ color: '#d32f2f', fontWeight: '500' }}>This post has been flagged as potential fraud: {isFraud}</p>
                                        <div style={{ opacity: 0.5, pointerEvents: 'none', filter: 'blur(2px)' }}>
                                            <div style={{ fontWeight: '600', fontSize: '14px' }}>{post.authorName || 'Anonymous'}</div>
                                            <div style={{ fontSize: '14px', marginBottom: '12px' }}>{post.content}</div>
                                        </div>
                                    </div>
                                );
                            }

                            return (
                                <div key={post.id} style={postCardStyle}>
                                    <div style={{ display: 'flex', alignItems: 'center', marginBottom: '8px' }}>
                                        <div style={{ width: '40px', height: '40px', borderRadius: '50%', backgroundColor: '#e1e9ee', marginRight: '8px', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#0a66c2', fontSize: '14px', fontWeight: 'bold' }}>
                                            {post.authorName ? post.authorName.charAt(0).toUpperCase() : 'A'}
                                        </div>
                                        <div>
                                            <div style={{ fontWeight: '600', fontSize: '14px' }}>{post.authorName || 'Anonymous'}</div>
                                            <div style={{ fontSize: '12px', color: '#666' }}>{post.timestamp ? new Date(post.timestamp).toLocaleDateString() : 'Just now'}</div>
                                        </div>
                                    </div>
                                    <div style={{ fontSize: '14px', marginBottom: '12px', whiteSpace: 'pre-wrap' }}>
                                        {post.content}
                                    </div>

                                    {post.mediaType === 'IMAGE' && post.mediaData && (
                                        <img
                                            src={`data:${post.mimeType || 'image/jpeg'};base64,${post.mediaData}`}
                                            alt="Post content"
                                            style={mediaStyle}
                                        />
                                    )}

                                    {post.mediaType === 'VIDEO' && post.mediaData && (
                                        <video controls style={mediaStyle}>
                                            <source src={`data:${post.mimeType || 'video/mp4'};base64,${post.mediaData}`} type={post.mimeType || 'video/mp4'} />
                                            Your browser does not support the video tag.
                                        </video>
                                    )}

                                    {post.mediaType === 'AUDIO' && post.mediaData && (
                                        <audio controls style={{ ...mediaStyle, height: '54px' }}>
                                            <source src={`data:${post.mimeType || 'audio/mpeg'};base64,${post.mediaData}`} type={post.mimeType || 'audio/mpeg'} />
                                            Your browser does not support the audio element.
                                        </audio>
                                    )}

                                    {post.mediaType === 'OTHER' && (
                                        <div style={{ padding: '12px', border: '1px solid #ddd', borderRadius: '4px', marginTop: '8px' }}>
                                            📎 Attachment available
                                        </div>
                                    )}

                                    <div style={{ borderTop: '1px solid #e0e0e0', marginTop: '12px', paddingTop: '8px', display: 'flex', justifyContent: 'space-around' }}>
                                        <button style={{ background: 'none', border: 'none', color: '#666', cursor: 'pointer', fontWeight: '600', padding: '8px' }}>Like</button>
                                        <button style={{ background: 'none', border: 'none', color: '#666', cursor: 'pointer', fontWeight: '600', padding: '8px' }}>Comment</button>
                                        <button style={{ background: 'none', border: 'none', color: '#666', cursor: 'pointer', fontWeight: '600', padding: '8px' }}>Share</button>
                                        <button style={{ background: 'none', border: 'none', color: '#666', cursor: 'pointer', fontWeight: '600', padding: '8px' }}>Send</button>
                                    </div>
                                </div>
                            );
                        })
                    )}
                </div>

                {/* Right Sidebar */}
                <div>
                    <div style={cardStyle}>
                        <div style={{ padding: '12px', fontSize: '16px', fontWeight: '600' }}>JobIntern News</div>
                        <ul style={{ listStyle: 'none', padding: '0 12px', margin: '0' }}>
                            <li style={{ marginBottom: '12px' }}>
                                <div style={{ fontSize: '14px', fontWeight: '600' }}>Top startups hiring</div>
                                <div style={{ fontSize: '12px', color: '#666' }}>2d ago • 10,934 readers</div>
                            </li>
                            <li style={{ marginBottom: '12px' }}>
                                <div style={{ fontSize: '14px', fontWeight: '600' }}>Tech hiring stabilizes</div>
                                <div style={{ fontSize: '12px', color: '#666' }}>4h ago • 5,213 readers</div>
                            </li>
                        </ul>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default HomePage;
