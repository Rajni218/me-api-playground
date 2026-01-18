// import { useEffect, useState } from "react";
// import API from "../api";

// const Projects = () => {
//   const [projects, setProjects] = useState([]);
//   const [skill, setSkill] = useState("");
//   const [loading, setLoading] = useState(false);

//   // Load all projects initially
//   useEffect(() => {
//     fetchAllProjects();
//   }, []);

//   const fetchAllProjects = async () => {
//     try {
//       setLoading(true);
//       const res = await API.get("/profile");
//       setProjects(res.data.projects);
//     } catch (err) {
//       console.error(err);
//     } finally {
//       setLoading(false);
//     }
//   };

//   const filterBySkill = async () => {
//     if (!skill.trim()) {
//       fetchAllProjects();
//       return;
//     }

//     try {
//       setLoading(true);
//       const res = await API.get(`/projects?skill=${skill}`);
//       setProjects(res.data);
//     } catch (err) {
//       console.error(err);
//     } finally {
//       setLoading(false);
//     }
//   };

//   return (
//     <div>
//       <h3>Projects</h3>

//       {/* Skill Filter */}
//       <div style={{ marginBottom: "15px" }}>
//         <input
//           type="text"
//           placeholder="Filter by skill (e.g. React)"
//           value={skill}
//           onChange={(e) => setSkill(e.target.value)}
//         />
//         <button onClick={filterBySkill} style={{ marginLeft: "10px" }}>
//           Filter
//         </button>
//         <button onClick={fetchAllProjects} style={{ marginLeft: "5px" }}>
//           Reset
//         </button>
//       </div>

//       {loading && <p>Loading projects...</p>}

//       {!loading && projects.length === 0 && (
//         <p>No projects found for this skill.</p>
//       )}

//       {!loading &&
//         projects.map((p, i) => (
//           <div key={i} style={{ marginBottom: "12px" }}>
//             <h4>{p.title}</h4>
//             <p>{p.description}</p>
//             <small>
//               <b>Skills:</b> {p.skillsUsed.join(", ")}
//             </small>
//           </div>
//         ))}
//     </div>
//   );
// };

// export default Projects;

import { useEffect, useState } from "react";
import API from "../api";
import "./Projects.css"; // We'll create this CSS file

const Projects = () => {
  const [projects, setProjects] = useState([]);
  const [skill, setSkill] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [activeFilter, setActiveFilter] = useState("all");

  // Load all projects initially
  useEffect(() => {
    fetchAllProjects();
  }, []);

  const fetchAllProjects = async () => {
    try {
      setLoading(true);
      setError(null);
      setActiveFilter("all");
      const res = await API.get("/profile");
      setProjects(res.data.projects || []);
    } catch (err) {
      console.error(err);
      setError("Failed to load projects. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const filterBySkill = async () => {
    if (!skill.trim()) {
      fetchAllProjects();
      return;
    }

    try {
      setLoading(true);
      setError(null);
      setActiveFilter(skill);
      const res = await API.get(`/projects?skill=${skill}`);
      setProjects(res.data || []);
    } catch (err) {
      console.error(err);
      setError("Failed to filter projects. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === "Enter") {
      filterBySkill();
    }
  };

  // Extract unique skills from all projects for quick filters
  const allSkills = Array.from(
    new Set(projects.flatMap((p) => p.skillsUsed || [])),
  );

  const handleQuickFilter = (skill) => {
    setSkill(skill);
    // In a real app, we would trigger the API call here
    // For now, we'll filter locally to show the UI
    if (skill === "all") {
      fetchAllProjects();
    } else {
      const filtered = projects.filter(
        (p) => p.skillsUsed && p.skillsUsed.includes(skill),
      );
      setProjects(filtered);
      setActiveFilter(skill);
    }
  };

  return (
    <div className="projects-container">
      <header className="projects-header">
        <h2 className="projects-title">My Projects</h2>
        <p className="projects-subtitle">
          A showcase of my development work and skills
        </p>
      </header>

      {/* Skill Filter Section */}
      <div className="filter-section">
        <div className="filter-controls">
          <div className="search-container">
            <input
              type="text"
              placeholder="Search by skill (e.g. React, Node.js, Python)"
              value={skill}
              onChange={(e) => setSkill(e.target.value)}
              onKeyPress={handleKeyPress}
              className="skill-input"
            />
            <button
              onClick={filterBySkill}
              className="filter-button primary"
              disabled={loading}
            >
              {loading ? "Filtering..." : "Filter Projects"}
            </button>
            <button
              onClick={fetchAllProjects}
              className="filter-button secondary"
              disabled={loading}
            >
              Reset
            </button>
          </div>

          {/* Quick Filter Skills */}
          {/* {allSkills.length > 0 && (
            <div className="quick-filters">
              <span className="quick-filters-label">Quick filters:</span>
              <button
                className={`skill-chip ${activeFilter === "all" ? "active" : ""}`}
                onClick={() => handleQuickFilter("all")}
              >
                All Projects
              </button>
              {allSkills.slice(0, 6).map((s, i) => (
                <button
                  key={i}
                  className={`skill-chip ${activeFilter === s ? "active" : ""}`}
                  onClick={() => handleQuickFilter(s)}
                >
                  {s}
                </button>
              ))}
            </div>
          )} */}
        </div>
      </div>

      {/* Loading State */}
      {loading && (
        <div className="loading-state">
          <div className="spinner"></div>
          <p>Loading projects...</p>
        </div>
      )}

      {/* Error State */}
      {error && !loading && (
        <div className="error-state">
          <div className="error-icon">⚠️</div>
          <p className="error-message">{error}</p>
          <button className="retry-button" onClick={fetchAllProjects}>
            Try Again
          </button>
        </div>
      )}

      {/* Empty State */}
      {!loading && !error && projects.length === 0 && (
        <div className="empty-state">
          <div className="empty-icon">📁</div>
          <h3>No projects found</h3>
          <p>
            No projects match your filter criteria. Try a different skill or
            reset to view all projects.
          </p>
          <button className="reset-button" onClick={fetchAllProjects}>
            View All Projects
          </button>
        </div>
      )}

      {/* Projects Grid */}
      {!loading && !error && projects.length > 0 && (
        <>
          <div className="projects-info">
            <p className="results-count">
              Showing <span className="count">{projects.length}</span> project
              {projects.length !== 1 ? "s" : ""}
              {activeFilter !== "all" && ` for "${activeFilter}"`}
            </p>
          </div>

          <div className="projects-grid">
            {projects.map((project, i) => (
              <div className="project-card" key={i}>
                <div className="project-header">
                  <h3 className="project-title">{project.title}</h3>
                  <div className="project-status">
                    {project.status === "completed" && (
                      <span className="status-badge completed">Completed</span>
                    )}
                    {project.status === "in-progress" && (
                      <span className="status-badge in-progress">
                        In Progress
                      </span>
                    )}
                    {project.status === "planned" && (
                      <span className="status-badge planned">Planned</span>
                    )}
                  </div>
                </div>

                <p className="project-description">{project.description}</p>

                <div className="project-skills">
                  <h4 className="skills-title">Technologies Used</h4>
                  <div className="skills-list">
                    {project.skillsUsed &&
                      project.skillsUsed.map((skill, idx) => (
                        <span className="project-skill-tag" key={idx}>
                          {skill}
                        </span>
                      ))}
                  </div>
                </div>

                <div className="project-footer">
                  {project.links && project.links.length > 0 ? (
                    project.links.map((link, linkIndex) => (
                      <a
                        key={linkIndex}
                        href={link}
                        className="project-link github-link"
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        <span className="link-icon">🔗</span>
                        {link.includes("github") ? "View Project" : "View Code"}
                      </a>
                    ))
                  ) : (
                    <div className="no-links">Links not available</div>
                  )}
                </div>
              </div>
            ))}
          </div>
        </>
      )}
    </div>
  );
};

export default Projects;
