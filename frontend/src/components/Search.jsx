// import { useState } from "react";
// import API from "../api";

// const Search = () => {
//   const [query, setQuery] = useState("");
//   const [result, setResult] = useState(null);

//   const handleSearch = async () => {
//     const res = await API.get(`/search?q=${query}`);
//     setResult(res.data);
//   };

//   return (
//     <div>
//       <h3>Search</h3>
//       <input
//         placeholder="Search skill / project"
//         value={query}
//         onChange={e => setQuery(e.target.value)}
//       />
//       <button onClick={handleSearch}>Search</button>

//       {result && (
//         <>
//           <h4>Skills</h4>
//           <ul>
//             {result.skills.map((s, i) => <li key={i}>{s}</li>)}
//           </ul>

//           <h4>Projects</h4>
//           {result.projects.map((p, i) => (
//             <p key={i}>{p.title}</p>
//           ))}
//         </>
//       )}
//     </div>
//   );
// };

// export default Search;


import { useState } from "react";
import API from "../api";
import "./Search.css"; // We'll create this CSS file

const Search = () => {
  const [query, setQuery] = useState("");
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [activeTab, setActiveTab] = useState("all"); // "all", "skills", "projects"

  const handleSearch = async () => {
    if (!query.trim()) {
      setError("Please enter a search term");
      return;
    }

    setLoading(true);
    setError(null);
    
    try {
      const res = await API.get(`/search?q=${query}`);
      setResult(res.data);
    } catch (err) {
      console.error(err);
      setError("Failed to search. Please try again.");
      setResult(null);
    } finally {
      setLoading(false);
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === "Enter") {
      handleSearch();
    }
  };

  const handleClear = () => {
    setQuery("");
    setResult(null);
    setError(null);
  };

  const getFilteredResults = () => {
    if (!result) return { skills: [], projects: [] };
    
    if (activeTab === "skills") {
      return { skills: result.skills || [], projects: [] };
    } else if (activeTab === "projects") {
      return { skills: [], projects: result.projects || [] };
    }
    
    return { skills: result.skills || [], projects: result.projects || [] };
  };

  const filteredResults = getFilteredResults();
  const totalResults = (result?.skills?.length || 0) + (result?.projects?.length || 0);

  return (
    <div className="search-container">
      <div className="search-header">
        <h1 className="search-title">Search Portfolio</h1>
        <p className="search-subtitle">Find skills, projects, and experience</p>
      </div>

      <div className="search-section">
        <div className="search-input-container">
          <div className="search-input-wrapper">
            <div className="search-icon">🔍</div>
            <input
              type="text"
              placeholder="Search for skills, projects, technologies..."
              value={query}
              onChange={e => setQuery(e.target.value)}
              onKeyPress={handleKeyPress}
              className="search-input"
            />
            {query && (
              <button 
                className="clear-button"
                onClick={handleClear}
                aria-label="Clear search"
              >
                ✕
              </button>
            )}
          </div>
          
          <button 
            onClick={handleSearch} 
            className="search-button"
            disabled={loading}
          >
            {loading ? (
              <>
                <span className="button-spinner"></span>
                Searching...
              </>
            ) : (
              <>
                <span className="search-button-icon">🔍</span>
                Search
              </>
            )}
          </button>
        </div>
      </div>

      {/* Error Message */}
      {error && (
        <div className="error-message">
          <div className="error-icon">⚠️</div>
          <p>{error}</p>
        </div>
      )}

      {/* Results Section */}
      {result && (
        <div className="results-section">
          <div className="results-header">
            <h2 className="results-title">
              Search Results for "<span className="query-highlight">{query}</span>"
            </h2>
            <div className="results-summary">
              <span className="results-count">
                Found {totalResults} result{totalResults !== 1 ? 's' : ''}
              </span>
              <div className="results-tabs">
                <button
                  className={`tab-button ${activeTab === "all" ? "active" : ""}`}
                  onClick={() => setActiveTab("all")}
                >
                  All ({totalResults})
                </button>
                <button
                  className={`tab-button ${activeTab === "skills" ? "active" : ""}`}
                  onClick={() => setActiveTab("skills")}
                >
                  Skills ({result.skills?.length || 0})
                </button>
                <button
                  className={`tab-button ${activeTab === "projects" ? "active" : ""}`}
                  onClick={() => setActiveTab("projects")}
                >
                  Projects ({result.projects?.length || 0})
                </button>
              </div>
            </div>
          </div>

          {/* Results Content */}
          <div className="results-content">
            {/* Skills Results */}
            {(activeTab === "all" || activeTab === "skills") && filteredResults.skills.length > 0 && (
              <div className="skills-results">
                <div className="section-header">
                  <h3 className="section-title">
                    <span className="section-icon">💼</span>
                    Skills ({filteredResults.skills.length})
                  </h3>
                </div>
                <div className="skills-grid">
                  {filteredResults.skills.map((skill, i) => (
                    <div key={i} className="skill-card">
                      <div className="skill-header">
                        <span className="skill-icon">⚡</span>
                        <h4 className="skill-name">{skill}</h4>
                      </div>
                      <div className="skill-meta">
                        <span className="match-badge">Match found</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Projects Results */}
            {(activeTab === "all" || activeTab === "projects") && filteredResults.projects.length > 0 && (
              <div className="projects-results">
                <div className="section-header">
                  <h3 className="section-title">
                    <span className="section-icon">🚀</span>
                    Projects ({filteredResults.projects.length})
                  </h3>
                </div>
                <div className="projects-grid">
                  {filteredResults.projects.map((project, i) => (
                    <div key={i} className="project-card">
                      <div className="project-header">
                        <h4 className="project-title">{project.title}</h4>
                        {project.status && (
                          <span className={`project-status ${project.status}`}>
                            {project.status}
                          </span>
                        )}
                      </div>
                      <p className="project-description">
                        {project.description || "No description available"}
                      </p>
                      {project.skillsUsed && (
                        <div className="project-skills">
                          {project.skillsUsed.slice(0, 3).map((skill, idx) => (
                            <span key={idx} className="project-skill">
                              {skill}
                            </span>
                          ))}
                          {project.skillsUsed.length > 3 && (
                            <span className="more-skills">
                              +{project.skillsUsed.length - 3} more
                            </span>
                          )}
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* No Results */}
            {totalResults === 0 && (
              <div className="no-results">
                <div className="no-results-icon">🔍</div>
                <h3>No Results Found</h3>
                <p>Try a different search term or check for typos.</p>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Initial State / No Search Yet */}
      {!result && !loading && !error && (
        <div className="initial-state">
          <div className="initial-icon">🔍</div>
          <h3>Start Searching</h3>
          <p>Enter a skill, technology, or project name above to search the portfolio.</p>
        </div>
      )}
    </div>
  );
};

export default Search;
