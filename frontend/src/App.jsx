import { Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Profile from "./components/Profile";
import Projects from "./components/Projects";
import Search from "./components/Search";
import UpdateProfile from "./components/UpdateProfile";
import AddProject from "./components/AddProject";
import Work from "./components/Work";
import AddWork from "./components/AddWork";

const App = () => {
  return (
    <>
      <Navbar />
      <div style={{ padding: "20px" }}>
        <Routes>
          <Route path="/" element={<Profile />} />
          <Route path="/projects" element={<Projects />} />
          <Route path="/search" element={<Search />} />
          <Route path="/update-profile" element={<UpdateProfile />} />
          <Route path="/add-project" element={<AddProject />} />
          <Route path="/work" element={<Work />} />
          <Route path="/add-work" element={<AddWork />} />
        </Routes>
      </div>
    </>
  );
};

export default App;
