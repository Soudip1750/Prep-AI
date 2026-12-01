const pdfParse = require("pdf-parse")
const genrateInterviewReport = require("../services/ai.service")
const interviewReportModel = require("../models/interviewReport.model")

async function genrateInterviewReportController(req, res) {
    const resumeFile = req.file
    const resumeContent = await (new pdfParse.PDFParse(Uint8Array.from(resumeFile.buffer))).getText()
    const {selfDescription, jobDescription} = req.body

    const interviewReportByAI = await genrateInterviewReport({
        resume: resumeContent.text,
        selfDescription: selfDescription,
        jobDescription: jobDescription
    })

    const interviewReport = await interviewReportModel.create({
        user: req.user.id,
        resume: resumeContent.text,
        selfDescription,
        jobDescription,
        ...interviewReportByAI
    })

    res.status(201).json({
        message: "Tnterview report genrated successfully",
        interviewReport
    })
}

module.exports = {genrateInterviewReportController}