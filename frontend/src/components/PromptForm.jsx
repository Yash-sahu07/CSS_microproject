import { useState } from "react";
import API from "../api/api";
import "../styles/Form.css";

function PromptForm({ onPromptAdded }) {
  const [formData, setFormData] = useState({
    title: "",
    content: "",
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    if (!formData.title.trim() || !formData.content.trim()) {
      setError("Please fill in all fields");
      setLoading(false);
      return;
    }

    try {
      await API.post("/prompts", formData);
      setFormData({ title: "", content: "" });
      if (onPromptAdded) onPromptAdded();
    } catch (err) {
      setError(err.response?.data?.message || "Failed to add prompt");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="form-container">
      <h2>Share Your Prompt</h2>
      <form onSubmit={handleSubmit}>
        {error && <div className="error-message">{error}</div>}

        <div className="form-group">
          <label htmlFor="title">Prompt Title *</label>
          <input
            type="text"
            id="title"
            name="title"
            value={formData.title}
            onChange={handleChange}
            placeholder="e.g., Generate React Login Form"
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="content">Prompt Content *</label>
          <textarea
            id="content"
            name="content"
            value={formData.content}
            onChange={handleChange}
            placeholder="Write your AI prompt here. Be specific and clear..."
            rows="7"
            required
          />
        </div>

        <button type="submit" className="btn btn-primary" disabled={loading}>
          {loading ? "Sharing..." : "Share Prompt"}
        </button>
      </form>
    </div>
  );
}

export default PromptForm;
