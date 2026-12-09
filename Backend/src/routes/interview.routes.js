const express = require("express");
const authMiddleware = require("../middleware/auth.middleware")
const interviewController = require("../controllers/interview.controller")
const upload = require("../middleware/files.middleware")

const interviewRouter = express.Router()
/**
 * @route POST /api/interview
 * @description Genrate the new interview report on the basis of userSelfDescription, resume, jobDescription
 * @access Private.
 */
interviewRouter.post("/", authMiddleware.authUser, upload.single("resume"), interviewController.genrateInterviewReportController)

/**
 * @route GET /api/interview/report/:interviewId
 * @description Get report by interviewId
 * @access Private
 */
interviewRouter.get("/report/:interviewId", authMiddleware.authUser, interviewController.getInterviewReportByIdController)

/**
 * @route GET /api/interview/
 * @description All interview report of logged in user.
 * @access Private
 */
interviewRouter.get("/", authMiddleware.authUser, interviewController.getAllInterviewReportController)

/**
 * @route GET /api/interview/resume/pdf
 * @description generate resume pdf on the basis of user self description, resume content and job description.
 * @access private
 */
interviewRouter.post("/resume/pdf/:interviewReportId", authMiddleware.authUser, interviewController.generateResumePdfController)

module.exports = interviewRouter