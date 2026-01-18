import { Link } from "react-router-dom";

const Navbar = () => {
  return (
    <nav
      style={{
        display: "flex",
        justifyContent: "space-between",
        padding: "12px 20px",
        backgroundColor: "#1e293b",
        color: "white"
      }}
    >
      <h3>Me-API Playground</h3>

      <div style={{ display: "flex", gap: "20px" }}>
        <Link to="/" style={linkStyle}>Profile</Link>
        <Link to="/update-profile" style={linkStyle}>Update Profile</Link>
        <Link to="/projects" style={linkStyle}>Projects</Link>
        <Link to="/add-project" style={linkStyle}>
          Add Project
        </Link>
        
        
        
        <Link to="/work" style={linkStyle}>Work</Link>
        <Link to="/add-work" style={linkStyle}>Add Work</Link>
        <Link to="/search" style={linkStyle}>Search</Link>

      </div>
    </nav>
  );
};

const linkStyle = {
  color: "white",
  textDecoration: "none",
  fontWeight: "500"
};

export default Navbar;
