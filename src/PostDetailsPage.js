// src/PostDetailPage.js
import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom'; 
import axios from 'axios';
import './PostDetailsPage.css';

const PostDetailsPage = () => {
  const { id } = useParams(); 
  const [post, setPost] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  // States for like/dislike and comments
  const [likes, setLikes] = useState(0);
  const [dislikes, setDislikes] = useState(0);
  const [comments, setComments] = useState([]);
  const [newComment, setNewComment] = useState('');

  useEffect(() => {
    const fetchPost = async () => {
      setLoading(true);
      try {
        const response = await axios.get(`http://localhost:8080/api/posts/${id}`);
        setPost(response.data);
        setLikes(response.data.likes || 0); // Assuming 'likes' is part of the response data
        setDislikes(response.data.dislikes || 0); // Assuming 'dislikes' is part of the response data
        setError(null);
      } catch (err) {
        setError('Failed to fetch post details. Please try again later.');
      } finally {
        setLoading(false);
      }
    };

    const fetchComments = async () => {
      try {
        const response = await axios.get(`http://localhost:8080/api/posts/${id}/comments`);
        setComments(response.data);
      } catch (err) {
        console.error('Failed to fetch comments', err);
      }
    };

    fetchPost();
    fetchComments();
  }, [id]);

  const handleLike = () => setLikes(likes + 1);
  const handleDislike = () => setDislikes(dislikes + 1);

  const handleCommentSubmit = () => {
    if (newComment) {
      setComments([...comments, { id: comments.length + 1, text: newComment, replies: [] }]);
      setNewComment('');
    }
  };

  return (
    <div className="post-detail-page">
      <h2>Post Details</h2>
      {loading && <p>Loading post details...</p>}
      {error && <p className="error">{error}</p>}
      {post ? (
        <div className="post-detail">
          <h3>{post.title}</h3>
          <p>{post.content}</p>
          
          {/* Like/Dislike Buttons */}
          <div className="like-dislike-buttons">
            <button className="like-btn" onClick={handleLike}>Like ({likes})</button>
            <button className="dislike-btn" onClick={handleDislike}>Dislike ({dislikes})</button>
          </div>

          {/* Comment Section */}
          <div className="comment-section">
            <h4>Comments</h4>
            <div className="comment-input">
              <textarea
                value={newComment}
                onChange={(e) => setNewComment(e.target.value)}
                placeholder="Write a comment..."
              />
              <button onClick={handleCommentSubmit}>Post Comment</button>
            </div>
            {comments.map((comment) => (
              <div key={comment.id} className="comment">
                <p>{comment.text}</p>
                <div className="reply-section">
                  <textarea placeholder="Write a reply..." />
                  <button>Reply</button>
                </div>
              </div>
            ))}
          </div>
        </div>
      ) : (
        <p>No post found with ID {id}</p>
      )}
    </div>
  );
};

export default PostDetailsPage;
