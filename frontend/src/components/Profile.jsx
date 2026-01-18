// import { useEffect, useState } from "react";
// import API from "../api";

// const Profile = () => {
//   const [profile, setProfile] = useState(null);

//   useEffect(() => {
//     API.get("/profile")
//       .then(res => setProfile(res.data))
//       .catch(err => console.error(err));
//   }, []);

//   if (!profile) return <p>Loading profile...</p>;

//   return (
//     <div>
//       <h2>{profile.name}</h2>
//       <p>{profile.email}</p>
//       <p>{profile.education}</p>

//       <h4>Skills</h4>
//       <ul>
//         {profile.skills.map((skill, i) => (
//           <li key={i}>{skill}</li>
//         ))}
//       </ul>

//       <h4>Links</h4>
//       <a href={profile.links.github}>GitHub</a> |{" "}
//       <a href={profile.links.linkedin}>LinkedIn</a>
//     </div>
//   );
// };

// export default Profile;


import { useEffect, useState } from "react";
import API from "../api";
import "./Profile.css"; // We'll create this CSS file

const Profile = () => {
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    setLoading(true);
    API.get("/profile")
      .then((res) => {
        setProfile(res.data);
        setLoading(false);
      })
      .catch((err) => {
        console.error(err);
        setError("Failed to load profile. Please try again later.");
        setLoading(false);
      });
  }, []);

  if (loading) {
    return (
      <div className="profile-loading">
        <div className="loading-spinner"></div>
        <p>Loading profile...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="profile-error">
        <div className="error-icon">⚠️</div>
        <p>{error}</p>
        <button 
          className="retry-button"
          onClick={() => window.location.reload()}
        >
          Retry
        </button>
      </div>
    );
  }

  if (!profile) {
    return (
      <div className="profile-error">
        <div className="error-icon">❌</div>
        <p>No profile data available.</p>
      </div>
    );
  }

  return (
    <div className="profile-container">
      <div className="profile-card">
        {/* Profile Header with Avatar */}
        <div className="profile-header">
          <div className="avatar-container">
            <div className="avatar">
              {profile.name ? profile.name.charAt(0).toUpperCase() : "U"}
            </div>
          </div>
          <div className="profile-info">
            <h2 className="profile-name">{profile.name}</h2>
            <p className="profile-email">{profile.email}</p>
            <p className="profile-education">{profile.education}</p>
          </div>
        </div>

        {/* Skills Section */}
        <div className="profile-section">
          <h3 className="section-title">
            <span className="section-icon">💼</span> Skills
          </h3>
          <div className="skills-container">
            {profile.skills.map((skill, i) => (
              <div className="skill-tag" key={i}>
                {skill}
              </div>
            ))}
          </div>
        </div>

        {/* Links Section */}
        <div className="profile-section">
          <h3 className="section-title">
            <span className="section-icon">🔗</span> Connect With Me
          </h3>
          <div className="links-container">
            <a 
              href={profile.links.github} 
              className="profile-link github-link"
              target="_blank"
              rel="noopener noreferrer"
            >
              <span className="link-icon">🐙</span>
              <span className="link-text">GitHub</span>
            </a>
            <a 
              href={profile.links.linkedin} 
              className="profile-link linkedin-link"
              target="_blank"
              rel="noopener noreferrer"
            >
              <span className="link-icon">💼</span>
              <span className="link-text">LinkedIn</span>
            </a>
          </div>
        </div>

        {/* Optional Additional Info */}
        {profile.bio && (
          <div className="profile-section">
            <h3 className="section-title">
              <span className="section-icon">📝</span> About Me
            </h3>
            <p className="profile-bio">{profile.bio}</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Profile;
