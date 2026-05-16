const express = require("express");
const multer = require("multer");

const { analyzeSyllabus } = require("../controllers/analyzeController");

const router = express.Router();


const upload = multer({
    dest: "uploads/",
});

router.post("/", upload.single("file"), analyzeSyllabus);

module.exports = router;