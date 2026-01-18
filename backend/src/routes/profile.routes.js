const express = require("express");
const router = express.Router();

const {
  createProfile,
  getProfile,
  updateProfile,
  getProjectsBySkill,
  getTopSkills,
  searchProfile
} = require("../controllers/profile.controller");

router.post("/profile", createProfile);
router.get("/profile", getProfile);
router.put("/profile", updateProfile);
router.get("/projects", getProjectsBySkill);
router.get("/skills/top", getTopSkills);
router.get("/search", searchProfile);

module.exports = router;
