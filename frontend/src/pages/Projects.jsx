import { useState, useEffect } from "react";
import API from "../api/api";
import ProjectForm from "../components/ProjectForm";
import ProjectCard from "../components/ProjectCard";
import SearchBar from "../components/SearchBar";
import "../styles/Projects.css";

function Projects() {
  const [projects, setProjects] = useState([]);
  const [filteredProjects, setFilteredProjects] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedTech, setSelectedTech] = useState("all");

  const techTags = [
    "all",
    "React",
    "Node.js",
    "Python",
    "Vue.js",
    "Django",
    "MongoDB",
    "PostgreSQL"
  ];

  useEffect(() => {
    fetchProjects();
  }, []);

  const fetchProjects = () => {
    setLoading(true);
    API.get("/projects")
      .then(res => {
        setProjects(res.data || []);
        setFilteredProjects(res.data || []);
      })
      .catch(err => console.log(err))
      .finally(() => setLoading(false));
  };

  const handleSearch = (term) => {
    setSearchTerm(term);
    filterProjects(term, selectedTech);
  };

  const handleTechFilter = (tech) => {
    setSelectedTech(tech);
    filterProjects(searchTerm, tech);
  };

  const filterProjects = (search, tech) => {
    let filtered = projects;

    if (search.trim()) {
      filtered = filtered.filter(p =>
        p.name?.toLowerCase().includes(search.toLowerCase()) ||
        p.description?.toLowerCase().includes(search.toLowerCase())
      );
    }

    if (tech !== "all") {
      filtered = filtered.filter(p =>
        p.description?.includes(tech) || p.name?.includes(tech)
      );
    }

    setFilteredProjects(filtered);
  };

  const handleProjectAdded = () => {
    setShowForm(false);
    fetchProjects();
  };

  return (
    <div className="projects-container">
      {/* Header */}
      <div className="projects-header">
        <div>
          <h1>Developer Showcase</h1>
          <p>Share your developer work and discover what others are building</p>
        </div>
        <button
          onClick={() => setShowForm(!showForm)}
          className="btn btn-primary"
        >
          {showForm ? "Cancel" : "+ Post Project"}
        </button>
      </div>

      {/* Project Form */}
      {showForm && (
        <div className="form-section">
          <ProjectForm onProjectAdded={handleProjectAdded} />
        </div>
      )}

      {/* Search and Filter */}
      <SearchBar value={searchTerm} onChange={handleSearch} placeholder="Search projects..." />

      {/* Tech Stack Filter */}
      <div className="tech-filter">
        <h3>Tech Stack:</h3>
        <div className="tech-tags">
          {techTags.map(tech => (
            <button
              key={tech}
              className={`tech-tag ${selectedTech === tech ? "active" : ""}`}
              onClick={() => handleTechFilter(tech)}
            >
              {tech}
            </button>
          ))}
        </div>
      </div>

      {/* Projects Grid */}
      {loading ? (
        <div className="loading">Loading projects...</div>
      ) : filteredProjects.length > 0 ? (
        <div className="projects-grid">
          {filteredProjects.map(project => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
      ) : (
        <div className="empty-state">
          <h3>No projects found</h3>
          <p>Be the first to post a project or try different filters</p>
        </div>
      )}
    </div>
  );
}

export default Projects;
