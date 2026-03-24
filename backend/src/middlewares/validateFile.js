function validateFile(req, res, next) {
  if (!req.file) {
    return res.status(400).json({
      message: "File is required",
      success: false,
    });
  }

  next();
}

module.exports = { validateFile };
