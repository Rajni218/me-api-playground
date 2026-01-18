// import { useEffect, useState } from "react";
// import API from "../api";

// const Work = () => {
//   const [work, setWork] = useState([]);
//   const [loading, setLoading] = useState(true);

//   useEffect(() => {
//     API.get("/profile")
//       .then(res => {
//         setWork(res.data.work || []);
//         setLoading(false);
//       })
//       .catch(err => {
//         console.error(err);
//         setLoading(false);
//       });
//   }, []);

//   if (loading) return <p>Loading work experience...</p>;

//   if (work.length === 0) return <p>No work experience added yet.</p>;

//   return (
//     <div>
//       <h3>Work Experience</h3>

//       {work.map((w, i) => (
//         <div key={i} style={{ marginBottom: "15px" }}>
//           <h4>{w.role}</h4>
//           <p><b>Company:</b> {w.company}</p>
//           <p><b>Duration:</b> {w.duration}</p>
//           <p>{w.description}</p>
//         </div>
//       ))}
//     </div>
//   );
// };

// export default Work;


import { useEffect, useState } from "react";
import API from "../api";
import "./Work.css"; // We'll create this CSS file

const Work = () => {
  const [work, setWork] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [expandedCard, setExpandedCard] = useState(null);

  useEffect(() => {
    const fetchWorkExperience = async () => {
      try {
        setLoading(true);
        const res = await API.get("/profile");
        setWork(res.data.work || []);
      } catch (err) {
        console.error(err);
        setError("Failed to load work experience. Please try again later.");
      } finally {
        setLoading(false);
      }
    };

    fetchWorkExperience();
  }, []);

  const toggleCardExpansion = (index) => {
    if (expandedCard === index) {
      setExpandedCard(null);
    } else {
      setExpandedCard(index);
    }
  };

  const formatDuration = (duration) => {
    // Format duration if needed
    return duration;
  };

  const getInitials = (company) => {
    if (!company) return "??";
    return company
      .split(" ")
      .map(word => word[0])
      .join("")
      .toUpperCase()
      .substring(0, 2);
  };

  // Calculate total experience
  const calculateTotalExperience = () => {
    if (work.length === 0) return "0 years";
    
    // This is a simple implementation - you might want to parse actual dates
    const totalMonths = work.reduce((total, job) => {
      const match = job.duration?.match(/(\d+)/);
      if (match) {
        return total + parseInt(match[1]);
      }
      return total;
    }, 0);
    
    const years = Math.floor(totalMonths / 12);
    const months = totalMonths % 12;
    
    if (years === 0) return `${months} month${months !== 1 ? 's' : ''}`;
    if (months === 0) return `${years} year${years !== 1 ? 's' : ''}`;
    return `${years} year${years !== 1 ? 's' : ''} ${months} month${months !== 1 ? 's' : ''}`;
  };

  if (loading) {
    return (
      <div className="work-loading">
        <div className="loading-spinner"></div>
        <p>Loading work experience...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="work-error">
        <div className="error-icon">⚠️</div>
        <h3>Unable to Load Experience</h3>
        <p>{error}</p>
        <button 
          className="retry-button"
          onClick={() => window.location.reload()}
        >
          Try Again
        </button>
      </div>
    );
  }

  if (work.length === 0) {
    return (
      <div className="work-empty">
        <div className="empty-icon">💼</div>
        <h3>No Work Experience Added</h3>
        <p>Work experience hasn't been added to the profile yet.</p>
      </div>
    );
  }

  return (
    <div className="work-container">
      <header className="work-header">
        <div className="header-content">
          <h1 className="work-title">Work Experience</h1>
          <p className="work-subtitle">Professional journey and career milestones</p>
          
          {work.length > 0 && (
            <div className="experience-summary">
              {/* <div className="summary-item">
                <span className="summary-icon">📅</span>
                <div className="summary-details">
                  <span className="summary-label">Total Experience</span>
                  <span className="summary-value">{calculateTotalExperience()}</span>
                </div>
              </div> */}
              <div className="summary-item">
                <span className="summary-icon">💼</span>
                <div className="summary-details">
                  <span className="summary-label">Roles</span>
                  <span className="summary-value">{work.length}</span>
                </div>
              </div>
            </div>
          )}
        </div>
      </header>

      <main className="work-timeline">
        <div className="timeline-container">
          {/* Timeline Line */}
          <div className="timeline-line"></div>
          
          {/* Work Experience Cards */}
          {work.map((job, index) => (
            <div 
              className={`timeline-card ${expandedCard === index ? 'expanded' : ''}`} 
              key={index}
              onClick={() => toggleCardExpansion(index)}
            >
              <div className="card-header">
                <div className="company-avatar">
                  {job.company ? getInitials(job.company) : "??"}
                </div>
                
                <div className="job-info">
                  <div className="job-title-row">
                    <h3 className="job-title">{job.role || "Role not specified"}</h3>
                    <span className="timeline-dot"></span>
                  </div>
                  <div className="company-details">
                    <span className="company-name">
                      <span className="company-icon">🏢</span>
                      {job.company || "Company not specified"}
                    </span>
                    <span className="job-duration">
                      <span className="duration-icon">📅</span>
                      {formatDuration(job.duration) || "Duration not specified"}
                    </span>
                  </div>
                </div>
{/*                 
                <button 
                  className={`expand-button ${expandedCard === index ? 'expanded' : ''}`}
                  onClick={(e) => {
                    e.stopPropagation();
                    toggleCardExpansion(index);
                  }}
                  aria-label={expandedCard === index ? "Collapse details" : "Expand details"}
                >
                  {expandedCard === index ? "−" : "+"}
                </button> */}
              </div>

              <div className="card-content">
                <div className="description-section">
                  <p className="job-description">
                    {job.description || "No description provided."}
                  </p>
                </div>
                
                {/* Additional Info Section - Expandable */}
                {/* {expandedCard === index && (
                  <div className="additional-details">
                    <div className="details-section">
                      <h4 className="details-title">Key Responsibilities</h4>
                      <ul className="responsibilities-list">
                        {job.responsibilities ? (
                          Array.isArray(job.responsibilities) ? (
                            job.responsibilities.map((resp, i) => (
                              <li key={i} className="responsibility-item">
                                <span className="bullet">•</span>
                                {resp}
                              </li>
                            ))
                          ) : (
                            <li className="responsibility-item">
                              <span className="bullet">•</span>
                              {job.responsibilities}
                            </li>
                          )
                        ) : (
                          <li className="no-responsibilities">
                            No specific responsibilities listed.
                          </li>
                        )}
                      </ul>
                    </div>
                    
                    {job.skills && job.skills.length > 0 && (
                      <div className="skills-section">
                        <h4 className="skills-title">Skills Applied</h4>
                        <div className="job-skills">
                          {job.skills.map((skill, skillIndex) => (
                            <span key={skillIndex} className="job-skill-tag">
                              {skill}
                            </span>
                          ))}
                        </div>
                      </div>
                    )}
                    
                    {job.achievements && (
                      <div className="achievements-section">
                        <h4 className="achievements-title">
                          <span className="achievement-icon">🏆</span>
                          Key Achievements
                        </h4>
                        <p className="achievements-text">{job.achievements}</p>
                      </div>
                    )}
                  </div>
                )} */}
              </div>
              
              <div className="card-footer">
                <div className="card-index">
                  <span className="index-number">{index + 1}</span>
                  <span className="index-label">/{work.length}</span>
                </div>
                <div className="employment-type">
                  {job.employmentType && (
                    <span className={`type-badge ${job.employmentType.toLowerCase()}`}>
                      {job.employmentType}
                    </span>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </main>

     
    </div>
  );
};

export default Work;
