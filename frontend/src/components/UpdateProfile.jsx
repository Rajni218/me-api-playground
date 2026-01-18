// import { useEffect, useState } from "react";
// import API from "../api";

// const UpdateProfile = () => {
//   const [form, setForm] = useState({
//     name: "",
//     email: "",
//     education: "",
//     github: "",
//     linkedin: "",
//     portfolio: "",
//     skills: ""
//   });

//   const [loading, setLoading] = useState(false);
//   const [message, setMessage] = useState("");

//   // Load existing profile
//   useEffect(() => {
//     API.get("/profile")
//       .then((res) => {
//         const p = res.data;
//         setForm({
//           name: p.name || "",
//           email: p.email || "",
//           education: p.education || "",
//           github: p.links?.github || "",
//           linkedin: p.links?.linkedin || "",
//           portfolio: p.links?.portfolio || "",
//           skills: p.skills.join(", ")
//         });
//       })
//       .catch(console.error);
//   }, []);

//   const handleChange = (e) => {
//     setForm({ ...form, [e.target.name]: e.target.value });
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     setLoading(true);
//     setMessage("");

//     try {
//       await API.put("/profile", {
//         name: form.name,
//         email: form.email,
//         education: form.education,
//         skills: form.skills.split(",").map(s => s.trim()),
//         links: {
//           github: form.github,
//           linkedin: form.linkedin,
//           portfolio: form.portfolio
//         }
//       });

//       setMessage("✅ Profile updated successfully");
//     } catch (err) {
//       setMessage("❌ Update failed");
//       console.error(err);
//     } finally {
//       setLoading(false);
//     }
//   };

//   return (
//     <div>
//       <h3>Update Profile</h3>

//       <form onSubmit={handleSubmit} style={{ maxWidth: "400px" }}>
//         <input name="name" placeholder="Name" value={form.name} onChange={handleChange} /><br />
//         <input name="email" placeholder="Email" value={form.email} onChange={handleChange} /><br />
//         <input name="education" placeholder="Education" value={form.education} onChange={handleChange} /><br />
//         <input name="skills" placeholder="Skills (comma separated)" value={form.skills} onChange={handleChange} /><br />
//         <input name="github" placeholder="GitHub URL" value={form.github} onChange={handleChange} /><br />
//         <input name="linkedin" placeholder="LinkedIn URL" value={form.linkedin} onChange={handleChange} /><br />
//         <input name="portfolio" placeholder="Portfolio URL" value={form.portfolio} onChange={handleChange} /><br />

//         <button type="submit" disabled={loading}>
//           {loading ? "Updating..." : "Update"}
//         </button>
//       </form>

//       {message && <p>{message}</p>}
//     </div>
//   );
// };

// export default UpdateProfile;



import { useEffect, useState } from "react";
import API from "../api";
import "./UpdateProfile.css"; // We'll create this CSS file

const UpdateProfile = () => {
  const [form, setForm] = useState({
    name: "",
    email: "",
    education: "",
    github: "",
    linkedin: "",
    portfolio: "",
    skills: ""
  });

  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const [messageType, setMessageType] = useState(""); // "success" or "error"
  const [profileLoaded, setProfileLoaded] = useState(false);

  // Load existing profile
  useEffect(() => {
    const loadProfile = async () => {
      try {
        const res = await API.get("/profile");
        const p = res.data;
        setForm({
          name: p.name || "",
          email: p.email || "",
          education: p.education || "",
          github: p.links?.github || "",
          linkedin: p.links?.linkedin || "",
          portfolio: p.links?.portfolio || "",
          skills: p.skills?.join(", ") || ""
        });
        setProfileLoaded(true);
      } catch (error) {
        console.error("Failed to load profile:", error);
        setMessage("Failed to load existing profile");
        setMessageType("error");
      }
    };

    loadProfile();
  }, []);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    // Clear any existing messages when user starts typing
    if (message) {
      setMessage("");
      setMessageType("");
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage("");

    // Validate required fields
    if (!form.name || !form.email) {
      setMessage("❌ Name and email are required");
      setMessageType("error");
      setLoading(false);
      return;
    }

    try {
      await API.put("/profile", {
        name: form.name,
        email: form.email,
        education: form.education,
        skills: form.skills.split(",").map(s => s.trim()).filter(s => s.length > 0),
        links: {
          github: form.github,
          linkedin: form.linkedin,
          portfolio: form.portfolio
        }
      });

      setMessage("✅ Profile updated successfully!");
      setMessageType("success");
      
      // Clear message after 3 seconds
      setTimeout(() => {
        if (messageType === "success") {
          setMessage("");
          setMessageType("");
        }
      }, 3000);
    } catch (err) {
      setMessage("❌ Update failed. Please try again.");
      setMessageType("error");
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleReset = () => {
    // Reload original data
    API.get("/profile")
      .then((res) => {
        const p = res.data;
        setForm({
          name: p.name || "",
          email: p.email || "",
          education: p.education || "",
          github: p.links?.github || "",
          linkedin: p.links?.linkedin || "",
          portfolio: p.links?.portfolio || "",
          skills: p.skills?.join(", ") || ""
        });
        setMessage("Form reset to original values");
        setMessageType("info");
      })
      .catch(console.error);
  };

  return (
    <div className="update-profile-container">
      <div className="update-profile-card">
        <div className="form-header">
          <h2 className="form-title">Update Your Profile</h2>
          <p className="form-subtitle">Edit your information and save changes</p>
        </div>

        {!profileLoaded && !messageType && (
          <div className="loading-section">
            <div className="loading-spinner-small"></div>
            <p>Loading your profile...</p>
          </div>
        )}

        <form onSubmit={handleSubmit} className="profile-form">
          <div className="form-grid">
            {/* Personal Info Section */}
            <div className="form-section">
              <h3 className="section-title">
                <span className="section-icon">👤</span> Personal Information
              </h3>
              
              <div className="input-group">
                <label htmlFor="name" className="input-label">
                  Full Name <span className="required">*</span>
                </label>
                <input
                  id="name"
                  name="name"
                  type="text"
                  placeholder="Enter your full name"
                  value={form.name}
                  onChange={handleChange}
                  className="form-input"
                  required
                />
              </div>

              <div className="input-group">
                <label htmlFor="email" className="input-label">
                  Email Address <span className="required">*</span>
                </label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  placeholder="your.email@example.com"
                  value={form.email}
                  onChange={handleChange}
                  className="form-input"
                  required
                />
              </div>

              <div className="input-group">
                <label htmlFor="education" className="input-label">
                  Education
                </label>
                <input
                  id="education"
                  name="education"
                  type="text"
                  placeholder="e.g., B.Tech Computer Science"
                  value={form.education}
                  onChange={handleChange}
                  className="form-input"
                />
              </div>
            </div>

            {/* Skills Section */}
            <div className="form-section">
              <h3 className="section-title">
                <span className="section-icon">💼</span> Skills & Expertise
              </h3>
              
              <div className="input-group">
                <label htmlFor="skills" className="input-label">
                  Skills (comma separated)
                </label>
                <input
                  id="skills"
                  name="skills"
                  type="text"
                  placeholder="e.g., React, Node.js, MongoDB, Python"
                  value={form.skills}
                  onChange={handleChange}
                  className="form-input"
                />
                <div className="input-hint">
                  Separate skills with commas (React, Node.js, MongoDB)
                </div>
                {form.skills && (
                  <div className="skills-preview">
                    {form.skills.split(",").map((skill, index) => {
                      const trimmedSkill = skill.trim();
                      return trimmedSkill ? (
                        <span key={index} className="skill-preview-tag">
                          {trimmedSkill}
                        </span>
                      ) : null;
                    })}
                  </div>
                )}
              </div>
            </div>

            {/* Links Section */}
            <div className="form-section">
              <h3 className="section-title">
                <span className="section-icon">🔗</span> Online Presence
              </h3>
              
              <div className="input-group">
                <label htmlFor="github" className="input-label">
                  <span className="link-icon">🐙</span> GitHub URL
                </label>
                <input
                  id="github"
                  name="github"
                  type="url"
                  placeholder="https://github.com/yourusername"
                  value={form.github}
                  onChange={handleChange}
                  className="form-input"
                />
              </div>

              <div className="input-group">
                <label htmlFor="linkedin" className="input-label">
                  <span className="link-icon">💼</span> LinkedIn URL
                </label>
                <input
                  id="linkedin"
                  name="linkedin"
                  type="url"
                  placeholder="https://linkedin.com/in/yourprofile"
                  value={form.linkedin}
                  onChange={handleChange}
                  className="form-input"
                />
              </div>

              <div className="input-group">
                <label htmlFor="portfolio" className="input-label">
                  <span className="link-icon">🌐</span> Portfolio URL
                </label>
                <input
                  id="portfolio"
                  name="portfolio"
                  type="url"
                  placeholder="https://yourportfolio.dev"
                  value={form.portfolio}
                  onChange={handleChange}
                  className="form-input"
                />
              </div>
            </div>
          </div>

          {/* Message Display */}
          {message && (
            <div className={`message ${messageType}`}>
              {messageType === "success" && "✅ "}
              {messageType === "error" && "❌ "}
              {messageType === "info" && "ℹ️ "}
              {message}
            </div>
          )}

          {/* Form Actions */}
          <div className="form-actions">
            <button
              type="button"
              onClick={handleReset}
              className="form-button secondary"
              disabled={loading}
            >
              Reset
            </button>
            
            <button
              type="submit"
              className="form-button primary"
              disabled={loading}
            >
              {loading ? (
                <>
                  <span className="button-spinner"></span>
                  Updating...
                </>
              ) : (
                "Update Profile"
              )}
            </button>
          </div>
        </form>

        <div className="form-footer">
          <p className="form-note">
            <strong>Note:</strong> Fields marked with <span className="required">*</span> are required.
            Your profile information will be visible to others.
          </p>
        </div>
      </div>
    </div>
  );
};

export default UpdateProfile;
