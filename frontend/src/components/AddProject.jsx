// import { useState, useEffect } from "react";
// import API from "../api";

// const AddProject = () => {
//   const [profile, setProfile] = useState(null);

//   const [form, setForm] = useState({
//     title: "",
//     description: "",
//     skillsUsed: "",
//     links: ""
//   });

//   const [message, setMessage] = useState("");

//   // Existing profile load
//   useEffect(() => {
//     API.get("/profile")
//       .then(res => setProfile(res.data))
//       .catch(console.error);
//   }, []);

//   const handleChange = (e) => {
//     setForm({ ...form, [e.target.name]: e.target.value });
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();

//     if (!profile) return;

//     const newProject = {
//       title: form.title,
//       description: form.description,
//       skillsUsed: form.skillsUsed.split(",").map(s => s.trim()),
//       links: form.links.split(",").map(l => l.trim())
//     };

//     try {
//       await API.put("/profile", {
//         projects: [...profile.projects, newProject]
//       });

//       setMessage("✅ Project added successfully");
//       setForm({
//         title: "",
//         description: "",
//         skillsUsed: "",
//         links: ""
//       });
//     } catch (err) {
//       console.error(err);
//       setMessage("❌ Failed to add project");
//     }
//   };

//   return (
//     <div>
//       <h3>Add New Project</h3>

//       <form onSubmit={handleSubmit} style={{ maxWidth: "400px" }}>
//         <input
//           name="title"
//           placeholder="Project Title"
//           value={form.title}
//           onChange={handleChange}
//           required
//         /><br />

//         <textarea
//           name="description"
//           placeholder="Project Description"
//           value={form.description}
//           onChange={handleChange}
//           required
//         /><br />

//         <input
//           name="skillsUsed"
//           placeholder="Skills (comma separated)"
//           value={form.skillsUsed}
//           onChange={handleChange}
//           required
//         /><br />

//         <input
//           name="links"
//           placeholder="Links (comma separated)"
//           value={form.links}
//           onChange={handleChange}
//         /><br />

//         <button type="submit">Add Project</button>
//       </form>

//       {message && <p>{message}</p>}
//     </div>
//   );
// };

// export default AddProject;


import { useState, useEffect } from "react";
import API from "../api";
import "./AddProject.css"; // We'll create this CSS file

const AddProject = () => {
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(false);
  const [profileLoading, setProfileLoading] = useState(true);

  const [form, setForm] = useState({
    title: "",
    description: "",
    skillsUsed: "",
    links: ""
  });

  const [message, setMessage] = useState("");
  const [messageType, setMessageType] = useState(""); // "success" or "error"
  const [skillTags, setSkillTags] = useState([]);
  const [linkList, setLinkList] = useState([]);

  // Existing profile load
  useEffect(() => {
    const fetchProfile = async () => {
      try {
        setProfileLoading(true);
        const res = await API.get("/profile");
        setProfile(res.data);
      } catch (error) {
        console.error("Failed to load profile:", error);
        setMessage("Failed to load profile data");
        setMessageType("error");
      } finally {
        setProfileLoading(false);
      }
    };

    fetchProfile();
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm({ ...form, [name]: value });
    
    // Clear any existing messages when user starts typing
    if (message) {
      setMessage("");
      setMessageType("");
    }

    // Update skill tags preview for skillsUsed field
    if (name === "skillsUsed") {
      const tags = value.split(",")
        .map(s => s.trim())
        .filter(s => s.length > 0);
      setSkillTags(tags);
    }

    // Update link preview for links field
    if (name === "links") {
      const links = value.split(",")
        .map(l => l.trim())
        .filter(l => l.length > 0);
      setLinkList(links);
    }
  };

  const validateForm = () => {
    if (!form.title.trim()) {
      setMessage("❌ Project title is required");
      setMessageType("error");
      return false;
    }
    if (!form.description.trim()) {
      setMessage("❌ Project description is required");
      setMessageType("error");
      return false;
    }
    if (!form.skillsUsed.trim()) {
      setMessage("❌ At least one skill is required");
      setMessageType("error");
      return false;
    }
    return true;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!validateForm()) return;
    if (!profile) {
      setMessage("❌ Profile not loaded. Please refresh the page.");
      setMessageType("error");
      return;
    }

    setLoading(true);
    setMessage("");

    // Parse skills and links
    const skillsArray = form.skillsUsed.split(",")
      .map(s => s.trim())
      .filter(s => s.length > 0);
    
    const linksArray = form.links.split(",")
      .map(l => l.trim())
      .filter(l => l.length > 0);

    const newProject = {
      title: form.title,
      description: form.description,
      skillsUsed: skillsArray,
      links: linksArray
    };

    try {
      // Note: This assumes your API supports adding projects this way
      // You might need to adjust the API call based on your backend
      await API.put("/profile", {
        projects: [...(profile.projects || []), newProject]
      });

      setMessage("✅ Project added successfully!");
      setMessageType("success");
      
      // Reset form
      setForm({
        title: "",
        description: "",
        skillsUsed: "",
        links: ""
      });
      setSkillTags([]);
      setLinkList([]);

      // Refresh profile data
      const res = await API.get("/profile");
      setProfile(res.data);

      // Clear success message after 3 seconds
      setTimeout(() => {
        if (messageType === "success") {
          setMessage("");
          setMessageType("");
        }
      }, 3000);
    } catch (err) {
      console.error(err);
      setMessage("❌ Failed to add project. Please try again.");
      setMessageType("error");
    } finally {
      setLoading(false);
    }
  };

  const handleReset = () => {
    setForm({
      title: "",
      description: "",
      skillsUsed: "",
      links: ""
    });
    setSkillTags([]);
    setLinkList([]);
    setMessage("");
    setMessageType("");
  };

  return (
    <div className="add-project-container">
      <div className="add-project-card">
        <div className="form-header">
          <h2 className="form-title">Add New Project</h2>
          <p className="form-subtitle">Showcase your work by adding a new project to your portfolio</p>
        </div>

        {profileLoading ? (
          <div className="loading-state">
            <div className="loading-spinner"></div>
            <p>Loading your profile...</p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="project-form">
            <div className="form-sections">
              {/* Basic Info Section */}
              <div className="form-section">
                <h3 className="section-title">
                  <span className="section-icon">📋</span> Project Details
                </h3>
                
                <div className="input-group">
                  <label htmlFor="title" className="input-label">
                    Project Title <span className="required">*</span>
                  </label>
                  <input
                    id="title"
                    name="title"
                    type="text"
                    placeholder="e.g., E-commerce Website, Mobile App, Dashboard"
                    value={form.title}
                    onChange={handleChange}
                    className="form-input"
                    required
                  />
                </div>

                <div className="input-group">
                  <label htmlFor="description" className="input-label">
                    Description <span className="required">*</span>
                  </label>
                  <textarea
                    id="description"
                    name="description"
                    placeholder="Describe your project, its features, and what problem it solves..."
                    value={form.description}
                    onChange={handleChange}
                    className="form-textarea"
                    rows="4"
                    required
                  />
                  <div className="char-count">
                    {form.description.length} characters
                  </div>
                </div>
              </div>

              {/* Skills Section */}
              <div className="form-section">
                <h3 className="section-title">
                  <span className="section-icon">💼</span> Technologies Used
                </h3>
                
                <div className="input-group">
                  <label htmlFor="skillsUsed" className="input-label">
                    Skills & Technologies <span className="required">*</span>
                  </label>
                  <input
                    id="skillsUsed"
                    name="skillsUsed"
                    type="text"
                    placeholder="e.g., React, Node.js, MongoDB, Python, AWS"
                    value={form.skillsUsed}
                    onChange={handleChange}
                    className="form-input"
                    required
                  />
                  <div className="input-hint">
                    Separate skills with commas (React, Node.js, MongoDB)
                  </div>
                  
                  {skillTags.length > 0 && (
                    <div className="tags-preview">
                      <div className="tags-label">Skills Preview:</div>
                      <div className="tags-container">
                        {skillTags.map((skill, index) => (
                          <span key={index} className="skill-tag">
                            {skill}
                            <button 
                              type="button"
                              className="tag-remove"
                              onClick={() => {
                                const updatedSkills = [...skillTags];
                                updatedSkills.splice(index, 1);
                                setSkillTags(updatedSkills);
                                setForm({
                                  ...form,
                                  skillsUsed: updatedSkills.join(", ")
                                });
                              }}
                            >
                              ×
                            </button>
                          </span>
                        ))}
                      </div>
                    </div>
                  )}
                </div>

                {/* Suggested Skills */}
                <div className="suggested-skills">
                  <div className="suggested-label">Quick add:</div>
                  <div className="suggested-tags">
                    {["React", "JavaScript", "Node.js", "MongoDB", "CSS", "Python", "Git", "AWS"].map((skill) => (
                      <button
                        key={skill}
                        type="button"
                        className="suggested-tag"
                        onClick={() => {
                          const currentSkills = form.skillsUsed ? form.skillsUsed.split(",").map(s => s.trim()).filter(s => s) : [];
                          if (!currentSkills.includes(skill)) {
                            const newSkills = [...currentSkills, skill];
                            setForm({
                              ...form,
                              skillsUsed: newSkills.join(", ")
                            });
                            setSkillTags(newSkills);
                          }
                        }}
                      >
                        {skill}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              {/* Links Section */}
              <div className="form-section">
                <h3 className="section-title">
                  <span className="section-icon">🔗</span> Project Links
                </h3>
                
                <div className="input-group">
                  <label htmlFor="links" className="input-label">
                    Project Links (Optional)
                  </label>
                  <input
                    id="links"
                    name="links"
                    type="text"
                    placeholder="e.g., https://github.com/username/project, https://project-demo.com"
                    value={form.links}
                    onChange={handleChange}
                    className="form-input"
                  />
                  <div className="input-hint">
                    Separate multiple links with commas
                  </div>
                  
                  {linkList.length > 0 && (
                    <div className="links-preview">
                      <div className="links-label">Links Preview:</div>
                      <div className="links-container">
                        {linkList.map((link, index) => (
                          <div key={index} className="link-item">
                            <span className="link-icon">🔗</span>
                            <a 
                              href={link} 
                              className="link-preview"
                              target="_blank"
                              rel="noopener noreferrer"
                              onClick={(e) => e.stopPropagation()}
                            >
                              {link.length > 40 ? `${link.substring(0, 40)}...` : link}
                            </a>
                            <button 
                              type="button"
                              className="link-remove"
                              onClick={() => {
                                const updatedLinks = [...linkList];
                                updatedLinks.splice(index, 1);
                                setLinkList(updatedLinks);
                                setForm({
                                  ...form,
                                  links: updatedLinks.join(", ")
                                });
                              }}
                            >
                              ×
                            </button>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>

            {/* Message Display */}
            {message && (
              <div className={`message ${messageType}`}>
                {messageType === "success" && "✅ "}
                {messageType === "error" && "❌ "}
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
                Clear Form
              </button>
              
              <button
                type="submit"
                className="form-button primary"
                disabled={loading}
              >
                {loading ? (
                  <>
                    <span className="button-spinner"></span>
                    Adding Project...
                  </>
                ) : (
                  "Add Project"
                )}
              </button>
            </div>
          </form>
        )}

        <div className="form-footer">
          <p className="form-note">
            <strong>Note:</strong> Fields marked with <span className="required">*</span> are required.
            Your project will be added to your public portfolio.
          </p>
        </div>
      </div>
    </div>
  );
};

export default AddProject;
