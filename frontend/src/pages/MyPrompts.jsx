import { useState, useEffect } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import API from "../api/api";
import PromptCard from "../components/PromptCard";
import "../styles/MyPrompts.css";

function MyPrompts() {
  const navigate = useNavigate();
  const location = useLocation();
  const [filter, setFilter] = useState("liked"); // "liked" or "saved"
  const [prompts, setPrompts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const token = localStorage.getItem("token");
  
  useEffect(() => {
    if (!token) {
      navigate("/login");
      return;
    }
    fetchPrompts();
  }, [filter, token, navigate, location]);

  const fetchPrompts = async () => {
    try {
      setLoading(true);
      let endpoint = filter === "liked" ? "/prompts/liked" : "/prompts/saved";
      const res = await API.get(endpoint);
      setPrompts(res.data || []);
      setError(null);
    } catch (err) {
      setError(err.response?.data?.message || "Failed to load prompts");
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handlePromptAdded = () => {
    fetchPrompts();
  };

  return (
    <div className="my-prompts-container">
      {/* Header */}
      <div className="my-prompts-header">
        <h1>My Prompts</h1>
        <p className="subtitle">View your liked and saved prompts</p>
      </div>

      {/* Filter Tabs */}
      <div className="filter-tabs">
        <button
          className={`filter-tab ${filter === "liked" ? "active" : ""}`}
          onClick={() => setFilter("liked")}
        >
          ❤️ Liked Prompts {prompts.length > 0 && filter === "liked" && `(${prompts.length})`}
        </button>
        <button
          className={`filter-tab ${filter === "saved" ? "active" : ""}`}
          onClick={() => setFilter("saved")}
        >
          🔖 Saved Prompts {prompts.length > 0 && filter === "saved" && `(${prompts.length})`}
        </button>
      </div>

      {/* Content */}
      <div className="my-prompts-content">
        {loading && <div className="loading">Loading prompts...</div>}

        {error && !loading && (
          <div className="error">{error}</div>
        )}

        {!loading && prompts.length === 0 && (
          <div className="empty-state">
            <div className="empty-icon">
              {filter === "liked" ? "❤️" : "🔖"}
            </div>
            <h2>No {filter === "liked" ? "liked" : "saved"} prompts yet</h2>
            <p>
              {filter === "liked"
                ? "Like some prompts to see them here!"
                : "Save some prompts to view them later!"}
            </p>
            <button 
              onClick={() => navigate("/prompts")} 
              className="browse-btn"
            >
              Browse All Prompts
            </button>
          </div>
        )}

        {!loading && prompts.length > 0 && (
          <div className="prompts-grid">
            {prompts.map((prompt) => (
              <PromptCard
                key={prompt.id}
                prompt={prompt}
                onPromptAdded={handlePromptAdded}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default MyPrompts;
