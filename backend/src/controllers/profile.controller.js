const Profile = require("../models/Profile");

// CREATE profile
exports.createProfile = async (req, res) => {
  try {
    const existingProfile = await Profile.findOne();

    if (existingProfile) {
      return res.status(400).json({
        message: "Profile already exists. Use update instead.",
      });
    }

    const profile = new Profile(req.body);
    await profile.save();

    res.status(201).json(profile);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// GET profile
exports.getProfile = async (req, res) => {
  try {
    const profile = await Profile.findOne();

    if (!profile) {
      return res.status(404).json({ message: "Profile not found" });
    }

    res.json(profile);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// UPDATE profile
exports.updateProfile = async (req, res) => {
  try {
    const profile = await Profile.findOneAndUpdate({}, req.body, {
      new: true,
      runValidators: true,
    });

    if (!profile) {
      return res.status(404).json({ message: "Profile not found" });
    }

    res.json(profile);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};


// GET projects by skill
exports.getProjectsBySkill = async (req, res) => {
  try {
    const { skill } = req.query;

    if (!skill) {
      return res.status(400).json({ message: "Skill query is required" });
    }

    const profile = await Profile.findOne();
    if (!profile) {
      return res.status(404).json({ message: "Profile not found" });
    }

    const filteredProjects = profile.projects.filter(project =>
      project.skillsUsed.some(s =>
        s.toLowerCase().includes(skill.toLowerCase())
      )
    );

    res.json(filteredProjects);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};


// GET top skills
exports.getTopSkills = async (req, res) => {
  try {
    const profile = await Profile.findOne();
    if (!profile) {
      return res.status(404).json({ message: "Profile not found" });
    }

    const skillMap = {};

    profile.skills.forEach(skill => {
      skillMap[skill] = (skillMap[skill] || 0) + 1;
    });

    profile.projects.forEach(project => {
      project.skillsUsed.forEach(skill => {
        skillMap[skill] = (skillMap[skill] || 0) + 1;
      });
    });

    const sortedSkills = Object.entries(skillMap)
      .sort((a, b) => b[1] - a[1])
      .map(([skill, count]) => ({ skill, count }));

    res.json(sortedSkills);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// SEARCH across profile
exports.searchProfile = async (req, res) => {
  try {
    const { q } = req.query;
    if (!q) {
      return res.status(400).json({ message: "Search query is required" });
    }

    const query = q.toLowerCase();
    const profile = await Profile.findOne();
    if (!profile) {
      return res.status(404).json({ message: "Profile not found" });
    }

    const skills = profile.skills.filter(skill =>
      skill.toLowerCase().includes(query)
    );

    const projects = profile.projects.filter(project =>
      project.title.toLowerCase().includes(query) ||
      project.description.toLowerCase().includes(query)
    );

    const work = profile.work.filter(job =>
      job.role.toLowerCase().includes(query) ||
      job.description.toLowerCase().includes(query)
    );

    res.json({ skills, projects, work });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};



