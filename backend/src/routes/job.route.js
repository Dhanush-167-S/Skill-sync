const { Router } = require("express");
const router = Router();
const jobControllers = require("../controllers/job.controller");
const authMiddleware = require("../middlewares/isAuthenticated");

router.post("/post", authMiddleware.isAuthenticated, jobControllers.postJob);
router.get("/get", authMiddleware.isAuthenticated, jobControllers.getAllJobs);
router.get(
  "/getadminjobs",
  authMiddleware.isAuthenticated,
  jobControllers.getAdminJobs,
);
router.get(
  "/get/:id",
  authMiddleware.isAuthenticated,
  jobControllers.getJobById,
);

module.exports = router;
