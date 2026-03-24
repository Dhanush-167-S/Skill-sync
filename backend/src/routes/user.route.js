const { Router } = require("express");
const router = Router();
const singleUpload = require("../middlewares/multer");
const userControllers = require("../controllers/user.controller");
const validateFileMiddleware =
  require("../middlewares/validateFile").validateFile;

router.post(
  "/register",
  singleUpload,
  validateFileMiddleware,
  userControllers.register,
);
router.post("/login", userControllers.login);
router.post("/logout", userControllers.logout);

module.exports = router;
