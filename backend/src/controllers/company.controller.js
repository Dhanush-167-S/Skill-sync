const companyModel = require("../models/company.model");
const getDataUri = require("../utils/datauri");
const cloudinary = require("../utils/cloudinary");

/**
 * @desc    Register a new company
 * @route   POST /api/v1/company/register
 * @access  Private (Recruiter)
 * @details Creates a new company associated with the logged-in recruiter.
 */

async function registerCompany(req, res) {
  try {
    const { companyName } = req.body;
    if (!companyName) {
      return res.status(400).json({
        message: "Company name is required.",
        success: false,
      });
    }
    const company = await companyModel.findOne({ name: companyName });
    if (company) {
      return res.status(400).json({
        message: "This company already exists",
        success: false,
      });
    }
    const newCompany = await companyModel.create({
      name: companyName,
      userId: req.id,
    });
    return res.status(201).json({
      message: "Company registered successfully!",
      newCompany,
      success: true,
    });
  } catch (error) {
    console.log("Error in registerCompany controller : ", error);
    return res.status(500).json({
      message: "Internal server error",
      success: false,
    });
  }
}

/**
 * @desc    Get all companies created by the logged-in recruiter
 * @route   GET /api/v1/company
 * @access  Private (Recruiter)
 * @details Returns a list of companies owned by the authenticated user.
 */

async function getCompany(req, res) {
  try {
    const userId = req.id;
    const companies = await companyModel.find({ userId });
    if (companies.length === 0) {
      return res.status(404).json({
        message: "Companies not found",
        success: false,
      });
    }
    return res.status(200).json({
      companies,
      success: true,
    });
  } catch (error) {
    console.log("Error in getCompany controller");
    return res.status(500).json({
      message: "Internal server error",
      success: false,
    });
  }
}

/**
 * @desc    Get a single company by ID
 * @route   GET /api/v1/company/:id
 * @access  Private (Recruiter)
 * @details Fetches company details based on company ID.
 */

async function getCompanyById(req, res) {
  try {
    const companyId = req.params.id;
    const company = await companyModel.findById(companyId);
    if (!company) {
      return res.status(404).json({
        message: "Company not found",
        success: false,
      });
    }
    return res.status(200).json({
      company,
      success: true,
    });
  } catch (error) {
    console.log("Error in getCompanyById controller");
    return res.status(500).json({
      message: "Internal server error",
      success: false,
    });
  }
}

/**
 * @desc    Update company details and logo
 * @route   PUT /api/v1/company/:id
 * @access  Private (Recruiter)
 * @details Updates company information and uploads a new logo to Cloudinary.
 */

async function updateCompany(req, res) {
  try {
    const { name, description, website, location } = req.body;
    const file = req.file;
    const fileUri = getDataUri(file);
    const cloudResponse = await cloudinary.uploader.upload(fileUri.content, {
      folder: "jobportal/companyLogo",
      transformation: [
        { width: 500, height: 500, crop: "fill", gravity: "face" },
      ],
    });
    const logo = cloudResponse.secure_url;
    const updateData = { name, description, website, location, logo };
    const company = await companyModel.findByIdAndUpdate(
      req.params.id,
      updateData,
      { new: true },
    );
    if (!company) {
      return res.status(404).json({
        message: "Company not found",
        success: false,
      });
    }
    return res.status(200).json({
      message: "Company information updated.",
      success: true,
    });
  } catch (error) {
    console.log("Error in updateCompany controller");
    return res.status(500).json({
      message: "Internal server error",
      success: false,
    });
  }
}

module.exports = { registerCompany, getCompany, getCompanyById, updateCompany };
