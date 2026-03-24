const applicationModel = require("../models/application.model");
const jobModel = require("../models/job.model");

/**
 * @desc    Apply for a job
 * @route   POST /api/v1/application/apply/:id
 * @access  Private (Student)
 * @details Allows a logged-in user to apply for a job and prevents duplicate applications.
 */
async function applyJob(req, res) {
  try {
    const userId = req.id;
    const jobId = req.params.id;

    if (!jobId) {
      return res.status(400).json({
        message: "Job id is required.",
        success: false,
      });
    }

    const job = await jobModel.findById(jobId);

    if (!job) {
      return res.status(404).json({
        message: "Job not found",
        success: false,
      });
    }

    const existingApplication = await applicationModel.findOne({
      job: jobId,
      applicant: userId,
    });

    if (existingApplication) {
      return res.status(400).json({
        message: "You have already applied for this job",
        success: false,
      });
    }

    const newApplication = await applicationModel.create({
      job: jobId,
      applicant: userId,
    });

    job.applications.push(newApplication._id);
    await job.save();

    return res.status(201).json({
      message: "Job applied successfully.",
      success: true,
    });
  } catch (error) {
    console.log(error);
  }
}

/**
 * @desc    Get all jobs applied by the logged-in user
 * @route   GET /api/v1/application
 * @access  Private (Student)
 * @details Returns all applications made by the user along with job and company details.
 */
async function getAppliedJobs(req, res) {
  try {
    const userId = req.id;

    const application = await applicationModel
      .find({ applicant: userId })
      .sort({ createdAt: -1 })
      .populate({
        path: "job",
        options: { sort: { createdAt: -1 } },
        populate: {
          path: "company",
          options: { sort: { createdAt: -1 } },
        },
      });

    if (application.length === 0) {
      return res.status(404).json({
        message: "No Applications",
        success: false,
      });
    }

    return res.status(200).json({
      application,
      success: true,
    });
  } catch (error) {
    console.log(error);
  }
}

/**
 * @desc    Get all applicants for a specific job
 * @route   GET /api/v1/application/:id/applicants
 * @access  Private (Recruiter)
 * @details Allows recruiters to view users who applied for their job.
 */
async function getApplicants(req, res) {
  try {
    const jobId = req.params.id;

    const job = await jobModel.findById(jobId).populate({
      path: "applications",
      options: { sort: { createdAt: -1 } },
      populate: {
        path: "applicant",
      },
    });

    if (!job) {
      return res.status(404).json({
        message: "Job not found.",
        success: false,
      });
    }

    return res.status(200).json({
      job,
      success: true,
    });
  } catch (error) {
    console.log(error);
  }
}

/**
 * @desc    Update application status
 * @route   PUT /api/v1/application/status/:id
 * @access  Private (Recruiter)
 * @details Allows recruiters to update application status (accepted/rejected/pending).
 */
async function updateStatus(req, res) {
  try {
    const { status } = req.body;
    const applicationId = req.params.id;

    if (!status) {
      return res.status(400).json({
        message: "status is required",
        success: false,
      });
    }

    const application = await applicationModel.findOne({ _id: applicationId });

    if (!application) {
      return res.status(404).json({
        message: "Application not found.",
        success: false,
      });
    }

    application.status = status.toLowerCase();
    await application.save();

    return res.status(200).json({
      message: "Status updated successfully.",
      success: true,
    });
  } catch (error) {
    console.log(error);
  }
}

module.exports = {
  applyJob,
  getAppliedJobs,
  getApplicants,
  updateStatus,
};
