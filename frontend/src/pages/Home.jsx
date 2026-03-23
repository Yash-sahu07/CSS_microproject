import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import API from "../api/api";
import "../styles/Home.css";
import PromptCard from "../components/PromptCard";
import ProjectCard from "../components/ProjectCard";

function Home() {
  const [prompts, setPrompts] = useState([]);
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);
    Promise.all([
      API.get("/prompts").catch(() => ({ data: [] })),
      API.get("/projects").catch(() => ({ data: [] }))
    ])
      .then(([promptsRes, projectsRes]) => {
        setPrompts(promptsRes.data.slice(0, 6));
        setProjects(projectsRes.data.slice(0, 6));
      })
      .catch(err => console.log(err))
      .finally(() => setLoading(false));
  }, []);

  return (
    <div className="home-container">
      {/* Hero Section */}
      <section className="hero-section">
        <div className="hero-content">
          <h1>DevConnect AI</h1>
          <p>Showcase Your Work • Share AI Prompts • Code Faster</p>
          <div className="hero-buttons">
            <Link to="/projects" className="btn btn-primary">
              Explore Projects
            </Link>
            <Link to="/prompts" className="btn btn-secondary">
              Browse Prompts
            </Link>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="stats-section">
        <div className="stat-card">
          <h3>500+</h3>
          <p>Active Projects</p>
        </div>
        <div className="stat-card">
          <h3>1200+</h3>
          <p>Useful Prompts</p>
        </div>
        <div className="stat-card">
          <h3>5000+</h3>
          <p>Developers</p>
        </div>
        <div className="stat-card">
          <h3>100k+</h3>
          <p>Code Snippets</p>
        </div>
      </section>

      {/* Featured Projects */}
      <section className="featured-section">
        <div className="section-header">
          <h2>Featured Projects</h2>
          <Link to="/projects" className="view-all">View All →</Link>
        </div>
        {loading ? (
          <div className="loading">Loading...</div>
        ) : projects.length > 0 ? (
          <div className="projects-grid">
            {projects.map(project => (
              <ProjectCard key={project.id} project={project} />
            ))}
          </div>
        ) : (
          <div className="empty-state">
            <p>No projects yet. Be the first to create one!</p>
          </div>
        )}
      </section>

      {/* Featured Prompts */}
      <section className="featured-section">
        <div className="section-header">
          <h2>Popular Prompts</h2>
          <Link to="/prompts" className="view-all">View All →</Link>
        </div>
        {loading ? (
          <div className="loading">Loading...</div>
        ) : prompts.length > 0 ? (
          <div className="prompts-grid">
            {prompts.map(prompt => (
              <PromptCard key={prompt.id} prompt={prompt} />
            ))}
          </div>
        ) : (
          <div className="empty-state">
            <p>No prompts yet. Share your first prompt!</p>
          </div>
        )}
      </section>

      {/* CTA Section */}
      <section className="cta-section">
        <h2>Ready to join the community?</h2>
        <p>Start sharing with developers and discovering amazing AI prompts</p>
        <Link to="/signup" className="btn btn-primary btn-large">
          Get Started Today
        </Link>
      </section>
    </div>
  );
}

export default Home;