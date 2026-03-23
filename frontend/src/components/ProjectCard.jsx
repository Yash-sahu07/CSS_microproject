import { useNavigate } from "react-router-dom";
import API from "../api/api";
import "../styles/ProjectCard.css";

function ProjectCard({ project }) {
  const navigate = useNavigate();
  const token = localStorage.getItem("token");
  let userId = null;
  if (token) {
    try {
      userId = JSON.parse(atob(token.split('.')[1])).user_id;
    } catch(e) {}
  }

  const handleDelete = async (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (window.confirm("Are you sure you want to delete this project?")) {
      try {
        await API.delete(`/projects/${project.id}`);
        window.location.reload();
      } catch (err) {
        alert(err.response?.data?.message || "Delete failed");
      }
    }
  };

  const handleCardClick = () => {
    navigate(`/projects/${project.id}`);
  };

  return (
    <div onClick={handleCardClick} className="project-card" style={{cursor: 'pointer'}}>
      <div className="project-header">
        <h3>{project.name || "Untitled Project"}</h3>
        <span className="need-badge" style={{background: '#6C63FF', color: 'white'}}>Showcase</span>
      </div>
      <p className="project-description">{project.description || "No description provided"}</p>
      <div className="project-footer">
        <div className="project-actions">
          <span className="members-count">💎 Featured</span>
          {userId && userId === project.created_by && (
            <button onClick={handleDelete} className="stat-btn delete-btn">
              🗑️ Delete
            </button>
          )}
        </div>
        <span className="arrow">→</span>
      </div>
    </div>
  );
}

export default ProjectCard;
