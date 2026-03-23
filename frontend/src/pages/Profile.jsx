import { useState, useEffect } from "react";
import API from "../api/api";
import "../styles/Profile.css";

function Profile() {
  const [user, setUser] = useState({
    name: "Developer Name",
    email: "developer@example.com",
    bio: "Passionate about coding",
    skills: ["React", "Node.js", "Python"]
  });
  const [savedPrompts, setSavedPrompts] = useState([]);
  const [joinedProjects, setJoinedProjects] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchUserData();
  }, []);

  const fetchUserData = async () => {
    try {
      const userRes = await API.get("/auth/me");
      const userData = userRes.data;

      setUser({
        name: userData.username || "Developer Name",
        email: userData.email || "developer@example.com",
        bio: userData.bio || "Passionate about coding",
        skills: userData.skills || ["React", "Node.js", "Python"]
      });

      let prompts = [];
      if (Array.isArray(userData.saved_prompts) && userData.saved_prompts.length > 0) {
        const allPrompts = await API.get("/prompts");
        prompts = allPrompts.data.filter(prompt => userData.saved_prompts.includes(prompt.id));
      }

      const allProjects = await API.get("/projects");
      const joined = allProjects.data.filter(project =>
        Array.isArray(project.contributors) && project.contributors.includes(userData.id)
      );

      setSavedPrompts(prompts);
      setJoinedProjects(joined);
    } catch (err) {
      console.log(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="profile-container">
      {/* Profile Header */}
      <div className="profile-header">
        <div className="profile-avatar">
          <span>👤</span>
        </div>
        <div className="profile-info">
          <h1>{user.name}</h1>
          <p className="profile-email">{user.email}</p>
          <p className="profile-bio">{user.bio}</p>
          <div className="profile-skills">
            {user.skills.map((skill, idx) => (
              <span key={idx} className="skill-tag">
                {skill}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Tab Content */}
      <div className="profile-content">
        <div className="section">
          <h2>Saved Prompts</h2>
          {loading ? (
            <div className="loading">Loading...</div>
          ) : savedPrompts.length > 0 ? (
            <div className="saved-list">
              {savedPrompts.map(prompt => (
                <div key={prompt.id} className="saved-item">
                  <h4>{prompt.title}</h4>
                </div>
              ))}
            </div>
          ) : (
            <p className="empty">No saved prompts yet</p>
          )}
        </div>

        <div className="section">
          <h2>Joined Projects</h2>
          {loading ? (
            <div className="loading">Loading...</div>
          ) : joinedProjects.length > 0 ? (
            <div className="projects-list">
              {joinedProjects.map(project => (
                <div key={project.id} className="project-item">
                  <h4>{project.name}</h4>
                </div>
              ))}
            </div>
          ) : (
            <p className="empty">No joined projects yet</p>
          )}
        </div>
      </div>
    </div>
  );
}

export default Profile;
