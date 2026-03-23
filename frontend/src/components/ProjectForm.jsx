import { useState } from "react";
import API from "../api/api";
import "../styles/Form.css";

function ProjectForm({ onProjectAdded }) {
  const [formData, setFormData] = useState({
    name: "",
    description: "",
    github_url: "",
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

    if (!formData.name.trim() || !formData.description.trim()) {
      setError("Please fill in all mandatory fields");
      setLoading(false);
      return;
    }

    try {
      await API.post("/projects", formData);
      setFormData({ name: "", description: "", github_url: "" });
      if (onProjectAdded) onProjectAdded();
    } catch (err) {
      setError(err.response?.data?.message || "Failed to create project");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="form-container">
      <h2>Post Your Project</h2>
      <form onSubmit={handleSubmit}>
        {error && <div className="error-message">{error}</div>}

        <div className="form-group">
          <label htmlFor="name">Project Title *</label>
          <input
            type="text"
            id="name"
            name="name"
            value={formData.name}
            onChange={handleChange}
            placeholder="e.g., AI Resume Analyzer"
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="description">Description *</label>
          <textarea
            id="description"
            name="description"
            value={formData.description}
            onChange={handleChange}
            placeholder="Describe your project, tech stack, and what you're looking for..."
            rows="5"
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="github_url">GitHub Repository URL</label>
          <input
            type="url"
            id="github_url"
            name="github_url"
            value={formData.github_url}
            onChange={handleChange}
            placeholder="https://github.com/yourusername/reponame"
          />
        </div>

        <button type="submit" className="btn btn-primary" disabled={loading}>
          {loading ? "Creating..." : "Post Project"}
        </button>
      </form>
    </div>
  );
}

export default ProjectForm;
