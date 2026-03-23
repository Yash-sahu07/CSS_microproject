import React, { useState } from 'react';

const CommentBox = ({ promptId }) => {
  const [comments, setComments] = useState([]);
  const [newComment, setNewComment] = useState('');

  const handleAddComment = (e) => {
    e.preventDefault();
    if (newComment.trim()) {
      setComments([
        ...comments,
        {
          id: comments.length + 1,
          text: newComment,
          timestamp: new Date().toLocaleString(),
        },
      ]);
      setNewComment('');
    }
  };

  return (
    <div className="comment-box">
      <h4>Comments</h4>
      <form onSubmit={handleAddComment}>
        <textarea
          value={newComment}
          onChange={(e) => setNewComment(e.target.value)}
          placeholder="Add a comment..."
          rows="3"
        />
        <button type="submit">Post Comment</button>
      </form>
      <div className="comments-list">
        {comments.map((comment) => (
          <div key={comment.id} className="comment-item">
            <p>{comment.text}</p>
            <small>{comment.timestamp}</small>
          </div>
        ))}
      </div>
    </div>
  );
};

export default CommentBox;
