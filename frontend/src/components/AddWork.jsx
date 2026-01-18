// import { useEffect, useState } from "react";
// import API from "../api";

// const AddWork = () => {
//   const [profile, setProfile] = useState(null);

//   const [form, setForm] = useState({
//     company: "",
//     role: "",
//     duration: "",
//     description: ""
//   });

//   const [message, setMessage] = useState("");

//   // Load profile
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

//     const newWork = {
//       company: form.company,
//       role: form.role,
//       duration: form.duration,
//       description: form.description
//     };

//     try {
//       await API.put("/profile", {
//         work: [...profile.work, newWork]
//       });

//       setMessage("✅ Work experience added successfully");
//       setForm({
//         company: "",
//         role: "",
//         duration: "",
//         description: ""
//       });
//     } catch (err) {
//       console.error(err);
//       setMessage("❌ Failed to add work experience");
//     }
//   };

//   return (
//     <div>
//       <h3>Add Work Experience</h3>

//       <form onSubmit={handleSubmit} style={{ maxWidth: "400px" }}>
//         <input
//           name="company"
//           placeholder="Company Name"
//           value={form.company}
//           onChange={handleChange}
//           required
//         /><br />

//         <input
//           name="role"
//           placeholder="Role"
//           value={form.role}
//           onChange={handleChange}
//           required
//         /><br />

//         <input
//           name="duration"
//           placeholder="Duration (e.g. Jan 2024 - Jun 2024)"
//           value={form.duration}
//           onChange={handleChange}
//           required
//         /><br />

//         <textarea
//           name="description"
//           placeholder="Work Description"
//           value={form.description}
//           onChange={handleChange}
//         /><br />

//         <button type="submit">Add Work</button>
//       </form>

//       {message && <p>{message}</p>}
//     </div>
//   );
// };

// export default AddWork;

import { useEffect, useState } from "react";
import API from "../api";
import "./AddWork.css"; // We'll create this CSS file

const AddWork = () => {
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(false);
  const [profileLoading, setProfileLoading] = useState(true);

  const [form, setForm] = useState({
    company: "",
    role: "",
    duration: "",
    description: "",
    employmentType: "Full-time",
    location: "",
    skills: "",
    achievements: ""
  });

  const [message, setMessage] = useState("");
  const [messageType, setMessageType] = useState(""); // "success" or "error"
  const [skillsList, setSkillsList] = useState([]);

  // Load profile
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

    // Update skills list preview for skills field
    if (name === "skills") {
      const skills = value.split(",")
        .map(s => s.trim())
        .filter(s => s.length > 0);
      setSkillsList(skills);
    }
  };

  const validateForm = () => {
    if (!form.company.trim()) {
      setMessage("❌ Company name is required");
      setMessageType("error");
      return false;
    }
    if (!form.role.trim()) {
      setMessage("❌ Role/position is required");
      setMessageType("error");
      return false;
    }
    if (!form.duration.trim()) {
      setMessage("❌ Duration is required");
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

    // Parse skills if provided
    const skillsArray = form.skills.split(",")
      .map(s => s.trim())
      .filter(s => s.length > 0);

    const newWork = {
      company: form.company,
      role: form.role,
      duration: form.duration,
      description: form.description,
      employmentType: form.employmentType,
      location: form.location || undefined,
      skills: skillsArray.length > 0 ? skillsArray : undefined,
      achievements: form.achievements || undefined
    };

    try {
      await API.put("/profile", {
        work: [...(profile.work || []), newWork]
      });

      setMessage("✅ Work experience added successfully!");
      setMessageType("success");
      
      // Reset form
      setForm({
        company: "",
        role: "",
        duration: "",
        description: "",
        employmentType: "Full-time",
        location: "",
        skills: "",
        achievements: ""
      });
      setSkillsList([]);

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
      setMessage("❌ Failed to add work experience. Please try again.");
      setMessageType("error");
    } finally {
      setLoading(false);
    }
  };

  const handleReset = () => {
    setForm({
      company: "",
      role: "",
      duration: "",
      description: "",
      employmentType: "Full-time",
      location: "",
      skills: "",
      achievements: ""
    });
    setSkillsList([]);
    setMessage("");
    setMessageType("");
  };

  const handleDurationExample = () => {
    setForm({
      ...form,
      duration: "Jan 2023 - Present"
    });
  };

  return (
    <div className="add-work-container">
      <div className="add-work-card">
        <div className="form-header">
          <h2 className="form-title">Add Work Experience</h2>
          <p className="form-subtitle">Add a new professional experience to your career timeline</p>
        </div>

        {profileLoading ? (
          <div className="loading-state">
            <div className="loading-spinner"></div>
            <p>Loading your profile...</p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="work-form">
            <div className="form-sections">
              {/* Basic Information Section */}
              <div className="form-section">
                <h3 className="section-title">
                  <span className="section-icon">🏢</span> Company & Role
                </h3>
                
                <div className="input-group">
                  <label htmlFor="company" className="input-label">
                    Company Name <span className="required">*</span>
                  </label>
                  <input
                    id="company"
                    name="company"
                    type="text"
                    placeholder="e.g., Google, Microsoft, Your Startup Inc."
                    value={form.company}
                    onChange={handleChange}
                    className="form-input"
                    required
                  />
                </div>

                <div className="input-group">
                  <label htmlFor="role" className="input-label">
                    Job Title / Role <span className="required">*</span>
                  </label>
                  <input
                    id="role"
                    name="role"
                    type="text"
                    placeholder="e.g., Software Engineer, Product Manager, UX Designer"
                    value={form.role}
                    onChange={handleChange}
                    className="form-input"
                    required
                  />
                </div>

                <div className="form-row">
                  {/* <div className="input-group">
                    <label htmlFor="employmentType" className="input-label">
                      Employment Type
                    </label>
                    <select
                      id="employmentType"
                      name="employmentType"
                      value={form.employmentType}
                      onChange={handleChange}
                      className="form-select"
                    >
                      <option value="Full-time">Full-time</option>
                      <option value="Part-time">Part-time</option>
                      <option value="Contract">Contract</option>
                      <option value="Internship">Internship</option>
                      <option value="Freelance">Freelance</option>
                      <option value="Self-employed">Self-employed</option>
                    </select>
                  </div> */}

                  {/* <div className="input-group">
                    <label htmlFor="location" className="input-label">
                      Location
                    </label>
                    <input
                      id="location"
                      name="location"
                      type="text"
                      placeholder="e.g., San Francisco, CA or Remote"
                      value={form.location}
                      onChange={handleChange}
                      className="form-input"
                    />
                  </div> */}
                </div>
              </div>

              {/* Duration Section */}
              <div className="form-section">
                <h3 className="section-title">
                  <span className="section-icon">📅</span> Duration
                </h3>
                
                <div className="input-group">
                  <label htmlFor="duration" className="input-label">
                    Duration <span className="required">*</span>
                    <button
                      type="button"
                      className="example-button"
                      onClick={handleDurationExample}
                    >
                      See example
                    </button>
                  </label>
                  <input
                    id="duration"
                    name="duration"
                    type="text"
                    placeholder="e.g., Jan 2023 - Present, Jun 2022 - Dec 2022"
                    value={form.duration}
                    onChange={handleChange}
                    className="form-input"
                    required
                  />
                  <div className="input-hint">
                    Format: Start Month Year - End Month Year (or "Present" for current role)
                  </div>
                </div>
              </div>

              {/* Description Section */}
              <div className="form-section">
                <h3 className="section-title">
                  <span className="section-icon">📝</span> Description
                </h3>
                
                <div className="input-group">
                  <label htmlFor="description" className="input-label">
                    Work Description
                  </label>
                  <textarea
                    id="description"
                    name="description"
                    placeholder="Describe your responsibilities, projects you worked on, and your contributions..."
                    value={form.description}
                    onChange={handleChange}
                    className="form-textarea"
                    rows="5"
                  />
                  <div className="char-count">
                    {form.description.length} characters
                  </div>
                </div>
              </div>

              {/* Skills & Achievements Section */}
          
            </div>

            {/* Preview Card */}
            {(form.company || form.role || form.duration) && (
              <div className="preview-section">
                <h3 className="preview-title">
                  <span className="preview-icon">👁️</span> Preview
                </h3>
                <div className="work-preview">
                  <div className="preview-header">
                    <div className="preview-company">
                      {form.company || "Company Name"}
                    </div>
                    <div className="preview-role">
                      {form.role || "Job Title"}
                    </div>
                  </div>
                  <div className="preview-details">
                    {form.duration && (
                      <div className="preview-duration">
                        <span className="detail-icon">📅</span>
                        {form.duration}
                      </div>
                    )}
                    {form.employmentType && (
                      <div className="preview-type">
                        <span className="detail-icon">💼</span>
                        {form.employmentType}
                      </div>
                    )}
                    {form.location && (
                      <div className="preview-location">
                        <span className="detail-icon">📍</span>
                        {form.location}
                      </div>
                    )}
                  </div>
                  {form.description && (
                    <div className="preview-description">
                      {form.description.length > 150 
                        ? `${form.description.substring(0, 150)}...` 
                        : form.description}
                    </div>
                  )}
                </div>
              </div>
            )}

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
                    Adding Experience...
                  </>
                ) : (
                  "Add Work Experience"
                )}
              </button>
            </div>
          </form>
        )}

        <div className="form-footer">
          <p className="form-note">
            <strong>Note:</strong> Fields marked with <span className="required">*</span> are required.
            Your work experience will be displayed on your profile timeline.
          </p>
        </div>
      </div>
    </div>
  );
};

export default AddWork;
