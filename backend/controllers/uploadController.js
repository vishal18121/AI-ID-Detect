const path = require("path");
const { analyzeDocument } = require("../services/aiService");

const uploadFile = async (req, res) => {
  if (!req.file) {
    return res.status(400).json({
      success: false,
      message: "No file uploaded",
    });
  }

  const filePath = path.join(__dirname, "..", "uploads", req.file.filename);

  const prediction = await analyzeDocument(filePath);

  res.json({
    success: true,
    prediction,
  });
};

module.exports = {
  uploadFile,
};