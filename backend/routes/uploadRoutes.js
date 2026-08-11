const express = require("express");
const router = express.Router();

const upload = require("../middleware/uploadMiddleware");
const { uploadFile } = require("../controllers/uploadController");

// POST /api/upload
router.post("/", upload.single("document"), uploadFile);

module.exports = router;