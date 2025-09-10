// src/PostListPage.js
import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Link } from 'react-router-dom'; // Import Link to navigate to post details
import './PostListPage.css';

const PostListPage = () => {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchPosts = async () => {
      setLoading(true);
      try {
        const response = await axios.get('http://localhost:8080/api/posts');
        setPosts(response.data);
        setError(null);
      } catch (err) {
        setError('Failed to fetch posts. Please try again later.');
      } finally {
        setLoading(false);
      }
    };

    fetchPosts();
  }, []);  // Empty dependency array means it will only run once when the component is mounted.

  return (
    <div className="post-list-page">
      <h2>All Posts</h2>
      {loading && <p>Loading posts...</p>}
      {error && <p className="error">{error}</p>}
      {posts.length === 0 ? (
        <p>No posts available.</p>
      ) : (
        <div className="post-list">
          {posts.map((post) => (
            <div key={post.id} className="post-card">
              <h3>
                <Link to={`/posts/${post.id}`} className="post-title">{post.title}</Link>
              </h3>
              <p>{post.content.substring(0, 150)}...</p>
              
              <div className="dateStyle">Posted on: {new Date(post.createdAt).toLocaleDateString('en-US', { 
                  year: 'numeric', 
                  month: 'long', 
                  day: 'numeric', 
                  hour: 'numeric', 
                  minute: 'numeric' 
              })}</div>
              <div className="post-actions">
                <Link to={`/posts/${post.id}`} className="view-details-btn">View Details</Link>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default PostListPage;
