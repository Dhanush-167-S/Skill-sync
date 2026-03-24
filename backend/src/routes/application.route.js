const { Router } = require("express");
const isAuthenticated =
  require("../middlewares/isAuthenticated").isAuthenticated;
const {
  applyJob,
  getApplicants,
  getAppliedJobs,
  updateStatus,
} = require("../controllers/application.controller");

const router = Router();

router.post("/apply/:id", isAuthenticated, applyJob);

router.get("/get", isAuthenticated, getAppliedJobs);

router.get("/:id/applicants", isAuthenticated, getApplicants);

router.put("/status/:id/update", isAuthenticated, updateStatus);

module.exports = router;
