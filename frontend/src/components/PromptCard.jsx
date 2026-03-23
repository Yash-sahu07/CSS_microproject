import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import API from "../api/api";
import "../styles/PromptCard.css";

function PromptCard({ prompt, onPromptAdded }) {
  const navigate = useNavigate();
  const [likes, setLikes] = useState(prompt.liked_by ? prompt.liked_by.length : 0);
  const [isLiked, setIsLiked] = useState(false);
  const [isSaved, setIsSaved] = useState(false);

  const token = localStorage.getItem("token");
  let userId = null;
  if (token) {
    try {
      userId = JSON.parse(atob(token.split('.')[1])).user_id;
    } catch(e) {}
  }

  useEffect(() => {
    if (userId && prompt.liked_by && prompt.liked_by.includes(userId)) {
      setIsLiked(true);
    }
    if (prompt.is_saved) {
      setIsSaved(true);
    }
  }, [userId, prompt.liked_by, prompt.is_saved]);

  const handleLike = async (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (!userId) {
      alert("Please login to like prompts");
      return;
    }
    try {
      const res = await API.post(`/prompts/like/${prompt.id}`);
      setLikes(res.data.like_count);
      setIsLiked(res.data.is_liked);
    } catch (err) {
      console.log(err);
    }
  };

  const handleSave = async (e) => {
    e.preventDefault();
    e.stopPropagation();
    
    if (!userId) {
      alert("Please login to save prompts");
      return;
    }

    try {
      if (isSaved) {
        // Unsave
        await API.post(`/prompts/unsave/${prompt.id}`);
        setIsSaved(false);
      } else {
        // Save
        await API.post(`/prompts/save/${prompt.id}`);
        setIsSaved(true);
      }
    } catch (err) {
      console.error(err);
      alert("Failed to save/unsave prompt");
    }
  };

  const handleCopy = (e) => {
    e.preventDefault();
    navigator.clipboard.writeText(prompt.content || "");
    alert("Prompt copied to clipboard!");
  };

  const handleDelete = async (e) => {
    e.preventDefault();
    if (window.confirm("Are you sure you want to delete this prompt?")) {
      try {
        await API.delete(`/prompts/${prompt.id}`);
        if(onPromptAdded) onPromptAdded(); // Reusing callback for redraw if available
        else window.location.reload();
      } catch (err) {
        alert(err.response?.data?.message || "Delete failed");
      }
    }
  };

  const handleCardClick = () => {
    navigate(`/prompts/${prompt.id}`);
  };

  const handleImprovise = (e) => {
    e.preventDefault();
    e.stopPropagation();
    navigate(`/prompts/${prompt.id}`);
  };

  return (
    <div onClick={handleCardClick} className="prompt-card" style={{cursor: 'pointer'}}>
      <div className="prompt-header">
        <h3>{prompt.title || "Untitled Prompt"}</h3>
        <button className="save-btn" onClick={handleSave} style={{border: 'none', background: 'transparent', cursor: 'pointer', fontSize: '1.2rem'}}>
          {isSaved ? "💾 Saved" : "🔖 Save"}
        </button>
      </div>
      <p className="prompt-content">{(prompt.content || "").substring(0, 150)}...</p>
      <div className="prompt-footer">
        <div className="prompt-stats">
          <button 
            className={`stat-btn like-btn ${isLiked ? 'liked' : ''}`} 
            onClick={handleLike}
          >
            ❤️ {likes}
          </button>
          <button className="stat-btn copy-btn" onClick={handleCopy}>
            📋 Copy
          </button>
          {userId && (
            <button className="stat-btn improvise-btn" onClick={handleImprovise}>
              🧠 Improvise
            </button>
          )}
          {userId && userId === prompt.created_by && (
            <button onClick={handleDelete} className="stat-btn delete-btn">
              🗑️ Delete
            </button>
          )}
        </div>
        <span className="created-date">
          {prompt.created_at ? new Date(prompt.created_at).toLocaleDateString() : 'Just now'}
        </span>
      </div>
    </div>
  );
}

export default PromptCard;
