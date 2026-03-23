import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import API from "../../api/api";
import "../../styles/ProjectDetail.css";

function ProjectDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [project, setProject] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const token = localStorage.getItem("token");
  let userId = null;
  if (token) {
    try {
      userId = JSON.parse(atob(token.split('.')[1])).user_id;
    } catch(e) {}
  }

  useEffect(() => {
    fetchProject();
  }, [id]);

  const fetchProject = async () => {
    try {
      setLoading(true);
      const res = await API.get(`/projects/${id}`);
      setProject(res.data);
      setError(null);
    } catch (err) {
      setError(err.response?.data?.message || "Failed to load project");
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async () => {
    if (window.confirm("Are you sure you want to delete this project?")) {
      try {
        await API.delete(`/projects/${id}`);
        navigate("/projects");
      } catch (err) {
        alert(err.response?.data?.message || "Delete failed");
      }
    }
  };

  if (loading) {
    return (
      <div className="project-detail-container">
        <div className="loading">Loading project...</div>
      </div>
    );
  }

  if (error || !project) {
    return (
      <div className="project-detail-container">
        <div className="error">{error || "Project not found"}</div>
        <button onClick={() => navigate("/projects")} className="back-btn">
          ← Back to Projects
        </button>
      </div>
    );
  }

  return (
    <div className="project-detail-container">
      <button onClick={() => navigate("/projects")} className="back-btn">
        ← Back to Projects
      </button>

      <div className="project-detail-content">
        <div className="project-detail-header">
          <div>
            <h1>{project.name || "Untitled Project"}</h1>
            <span className="showcase-badge">Showcase</span>
          </div>
          {userId && userId === project.created_by && (
            <button onClick={handleDelete} className="delete-btn-large">
              🗑️ Delete Project
            </button>
          )}
        </div>

        <div className="project-detail-body">
          <section className="description-section">
            <h2>Description</h2>
            <p className="full-description">
              {project.description || "No description provided"}
            </p>
          </section>

          {project.github_url && (
            <section className="github-section">
              <h2>GitHub Repository</h2>
              <a 
                href={project.github_url} 
                target="_blank" 
                rel="noopener noreferrer"
                className="github-link"
              >
                🔗 View Repository
              </a>
            </section>
          )}

          {project.tech_stack && project.tech_stack.length > 0 && (
            <section className="tech-stack-section">
              <h2>Tech Stack</h2>
              <div className="tech-tags">
                {project.tech_stack.map((tech, idx) => (
                  <span key={idx} className="tech-tag">
                    {tech}
                  </span>
                ))}
              </div>
            </section>
          )}

          {project.created_at && (
            <section className="meta-section">
              <p className="created-date">
                Created: {new Date(project.created_at).toLocaleDateString()}
              </p>
            </section>
          )}
        </div>
      </div>
    </div>
  );
}

export default ProjectDetail;
