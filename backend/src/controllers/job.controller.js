const jobModel = require("../models/job.model");

/**
 * @desc    Create a new job posting
 * @route   POST /api/v1/jobs
 * @access  Private (Recruiter only)
 * @param   {Object} req.body
 * @param   {string} req.body.title
 * @param   {string} req.body.description
 * @param   {string} req.body.requirements (comma-separated)
 * @param   {number} req.body.salary
 * @param   {string} req.body.location
 * @param   {string} req.body.jobType
 * @param   {number} req.body.experience
 * @param   {number} req.body.position
 * @param   {string} req.body.companyId
 * @returns {Object} Created job document
 */
async function postJob(req, res) {
  try {
    const {
      title,
      description,
      requirements,
      salary,
      location,
      jobType,
      experience,
      position,
      companyId,
    } = req.body;
    if (
      !title ||
      !description ||
      !requirements ||
      !salary ||
      !location ||
      !jobType ||
      !experience ||
      !position ||
      !companyId
    ) {
      return res.status(400).json({
        message: "Missing fields",
        success: false,
      });
    }
    const userId = req.id;
    const job = await jobModel.create({
      title,
      description,
      requirements: requirements.split(","),
      salary: Number(salary),
      location,
      jobType,
      experienceLevel: experience,
      position,
      company: companyId,
      created_by: userId,
    });
    return res.status(201).json({
      message: "New job created successfully.",
      job,
      success: true,
    });
  } catch (error) {
    console.log("Error in postJob controller");
    return res.status(500).json({
      message: "Internal server error",
      success: false,
    });
  }
}

/**
 * @desc    Get all jobs with optional keyword search
 * @route   GET /api/v1/jobs
 * @access  Public
 * @query   {string} keyword - search term for title or description
 * @returns {Array} List of jobs sorted by latest
 */
async function getAllJobs(req, res) {
  try {
    const keyword = req.query.keyword || "";

    const query = {
      $or: [
        { title: { $regex: keyword, $options: "i" } },
        { description: { $regex: keyword, $options: "i" } },
      ],
    };

    const jobs = await jobModel
      .find(query)
      .populate({
        path: "company",
      })
      .sort({ createdAt: -1 });

    if (jobs.length === 0) {
      return res.status(404).json({
        message: "Jobs not found",
        success: false,
      });
    }

    return res.status(200).json({
      jobs,
      success: true,
    });
  } catch (error) {
    console.log("Error in getAllJobs controller : ", error);

    return res.status(500).json({
      message: "Internal server error",
      success: false,
    });
  }
}

/**
 * @desc    Get a single job by its ID
 * @route   GET /api/v1/jobs/:id
 * @access  Public
 * @param   {string} req.params.id - Job ID
 * @returns {Object} Job document
 */
async function getJobById(req, res) {
  try {
    const jobId = req.params.id;
    const job = await jobModel.findById(jobId);
    if (!job) {
      return res.status(404).json({
        message: "Job not found",
        success: false,
      });
    }
    return res.status(200).json({
      job,
      success: true,
    });
  } catch (error) {
    console.log("Error in getJobById controller : ", error);
    return res.status(500).json({
      message: "Internal server error",
      success: false,
    });
  }
}

/**
 * @desc    Get jobs created by the logged-in recruiter
 * @route   GET /api/v1/jobs/admin
 * @access  Private (Recruiter only)
 * @returns {Array} Jobs posted by the current recruiter
 */
async function getAdminJobs(req, res) {
  try {
    const adminId = req.id;

    const jobs = await jobModel
      .find({
        created_by: adminId,
      })
      .populate({
        path: "company",
      })
      .sort({ createdAt: -1 });

    if (!jobs) {
      return res.status(404).json({
        message: "Jobs not found",
        success: false,
      });
    }

    return res.status(200).json({
      jobs,
      success: true,
    });
  } catch (error) {
    console.log("Error in getAdminJobs controller : ", error);
    return res.status(500).json({
      message: "Internal server error ",
      success: false,
    });
  }
}

module.exports = { postJob, getAllJobs, getJobById, getAdminJobs };
