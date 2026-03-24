const { Router } = require("express");
const router = Router();
const companyControllers = require("../controllers/company.controller");
const authMiddleware = require("../middlewares/isAuthenticated");

router.post(
  "/register",
  authMiddleware.isAuthenticated,
  companyControllers.registerCompany,
);

router.get(
  "/get",
  authMiddleware.isAuthenticated,
  companyControllers.getCompany,
);

router.get(
  "/get/:id",
  authMiddleware.isAuthenticated,
  companyControllers.getCompanyById,
);

router.put(
  "/update/:id",
  authMiddleware.isAuthenticated,
  companyControllers.updateCompany,
);

module.exports = router;
