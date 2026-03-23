import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import API from "../../api/api";
import "../../styles/PromptDetail.css";

function PromptDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [prompt, setPrompt] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [likes, setLikes] = useState(0);
  const [isLiked, setIsLiked] = useState(false);
  const [isSaved, setIsSaved] = useState(false);
  const [showImproviseModal, setShowImproviseModal] = useState(false);
  const [featureDescription, setFeatureDescription] = useState("");
  const [generatedPrompt, setGeneratedPrompt] = useState("");
  const [improvising, setImprovising] = useState(false);

  const token = localStorage.getItem("token");
  let userId = null;
  if (token) {
    try {
      userId = JSON.parse(atob(token.split('.')[1])).user_id;
    } catch(e) {}
  }

  useEffect(() => {
    fetchPrompt();
  }, [id]);

  const fetchPrompt = async () => {
    try {
      setLoading(true);
      const res = await API.get(`/prompts/${id}`);
      setPrompt(res.data);
      const likeCount = res.data.liked_by ? res.data.liked_by.length : 0;
      setLikes(likeCount);
      if (userId && res.data.liked_by && res.data.liked_by.includes(userId)) {
        setIsLiked(true);
      }
      if (res.data.is_saved) {
        setIsSaved(true);
      }
      setError(null);
    } catch (err) {
      setError(err.response?.data?.message || "Failed to load prompt");
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleLike = async () => {
    if (!userId) {
      alert("Please login to like prompts");
      return;
    }
    try {
      const res = await API.post(`/prompts/like/${id}`);
      setLikes(res.data.like_count);
      setIsLiked(res.data.is_liked);
    } catch (err) {
      console.error(err);
    }
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(prompt.content || "");
    alert("Prompt copied to clipboard!");
  };

  const handleSave = async () => {
    if (!userId) {
      alert("Please login to save prompts");
      return;
    }

    try {
      if (isSaved) {
        // Unsave
        await API.post(`/prompts/unsave/${id}`);
        setIsSaved(false);
      } else {
        // Save
        await API.post(`/prompts/save/${id}`);
        setIsSaved(true);
      }
    } catch (err) {
      console.error(err);
      alert("Failed to save/unsave prompt");
    }
  };

  const [chatHistory, setChatHistory] = useState([]);

  const handleImprovise = async () => {
    if (!featureDescription.trim()) {
      alert("Please enter a message");
      return;
    }

    const userMessage = { role: "user", content: featureDescription };
    const updatedHistory = [...chatHistory, userMessage];
    
    setChatHistory(updatedHistory);
    setFeatureDescription("");
    setImprovising(true);

    try {
      const res = await API.post(`/prompts/improvise/${id}`, {
        feature_description: userMessage.content,
        chat_history: updatedHistory.slice(0, -1) // Send previous history
      });
      
      const assistantMessage = { role: "assistant", content: res.data.generated_prompt };
      setChatHistory([...updatedHistory, assistantMessage]);
      setGeneratedPrompt(res.data.generated_prompt);
    } catch (err) {
      console.error(err);
      alert(err.response?.data?.message || "Failed to generate response");
    } finally {
      setImprovising(false);
    }
  };

  const handleCopyGenerated = (text) => {
    navigator.clipboard.writeText(text);
    alert("Prompt copied to clipboard!");
  };

  const handleDelete = async () => {
    if (window.confirm("Are you sure you want to delete this prompt?")) {
      try {
        await API.delete(`/prompts/${id}`);
        navigate("/prompts");
      } catch (err) {
        alert(err.response?.data?.message || "Delete failed");
      }
    }
  };

  if (loading) {
    return (
      <div className="prompt-detail-container">
        <div className="loading">Loading prompt...</div>
      </div>
    );
  }

  if (error || !prompt) {
    return (
      <div className="prompt-detail-container">
        <div className="error">{error || "Prompt not found"}</div>
        <button onClick={() => navigate("/prompts")} className="back-btn">
          ← Back to Prompts
        </button>
      </div>
    );
  }

  return (
    <div className="prompt-detail-container">
      <button onClick={() => navigate("/prompts")} className="back-btn">
        ← Back to Prompts
      </button>

      <div className="prompt-detail-content">
        <div className="prompt-detail-header">
          <h1>{prompt.title || "Untitled Prompt"}</h1>
          {userId && userId === prompt.created_by && (
            <button onClick={handleDelete} className="delete-btn-large">
              🗑️ Delete Prompt
            </button>
          )}
        </div>

        <div className="prompt-detail-body">
          <section className="content-section">
            <h2>Prompt Content</h2>
            <div className="prompt-full-content">
              {prompt.content || "No content provided"}
            </div>
          </section>

          <section className="actions-section">
            <button 
              className={`action-btn like-btn ${isLiked ? 'liked' : ''}`}
              onClick={handleLike}
            >
              ❤️ Like ({likes})
            </button>
            <button className="action-btn copy-btn" onClick={handleCopy}>
              📋 Copy
            </button>
            <button 
              className="action-btn save-btn" 
              onClick={handleSave}
            >
              {isSaved ? "💾 Saved" : "🔖 Save"}
            </button>
            {userId && (
              <button 
                className="action-btn improvise-btn" 
                onClick={() => setShowImproviseModal(true)}
              >
                🧠 Chat & Improvise
              </button>
            )}
          </section>

          {prompt.category && (
            <section className="category-section">
              <h3>Category</h3>
              <span className="category-badge">{prompt.category}</span>
            </section>
          )}

          {prompt.created_at && (
            <section className="meta-section">
              <p className="created-date">
                Created: {new Date(prompt.created_at).toLocaleDateString()}
              </p>
            </section>
          )}
        </div>
      </div>

      {showImproviseModal && (
        <div className="modal-overlay" onClick={() => setShowImproviseModal(false)}>
          <div className="modal-content chat-modal" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h2>Prompt Chatbot (Gemini AI)</h2>
              <button 
                className="close-btn" 
                onClick={() => {
                  setShowImproviseModal(false);
                  setChatHistory([]);
                }}
              >
                ×
              </button>
            </div>
            <div className="modal-body">
              <div className="chat-container">
                {chatHistory.length === 0 && (
                  <div className="chat-message assistant">
                    Hello! I can help you improve or refine this prompt. What would you like to do with it?
                  </div>
                )}
                {chatHistory.map((msg, index) => (
                  <div key={index} className={`chat-message ${msg.role}`}>
                    {msg.content}
                    {msg.role === 'assistant' && (
                      <button 
                        className="copy-latest-btn" 
                        onClick={() => handleCopyGenerated(msg.content)}
                      >
                        📋 Copy Prompt
                      </button>
                    )}
                  </div>
                ))}
                {improvising && (
                  <div className="chat-message assistant">
                    Thinking... 🤖
                  </div>
                )}
              </div>
              <div className="chat-input-area">
                <textarea
                  value={featureDescription}
                  onChange={(e) => setFeatureDescription(e.target.value)}
                  placeholder="Ask me to refine, expand, or change the prompt..."
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' && !e.shiftKey) {
                      e.preventDefault();
                      handleImprovise();
                    }
                  }}
                />
                <button 
                  className="send-btn" 
                  onClick={handleImprovise}
                  disabled={improvising || !featureDescription.trim()}
                >
                  Send
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default PromptDetail;
