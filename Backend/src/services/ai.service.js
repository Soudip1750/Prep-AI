const { GoogleGenAI } =  require("@google/genai");
const {z} = require("zod");
const puppeteer = require("puppeteer")
const { zodToJsonSchema } = require("zod-to-json-schema");

const ai = new GoogleGenAI({
    apiKey: process.env.GOOGLE_GENAI_API_KEY
});

const interviewReportJsonSchema = {
  type: "object",
  properties: {
    matchScore: {
      type: "number",
      description: "A score between 0 and 100 indicating how well the candidate's profile matches the job description."
    },
    technicalQuestions: {
      type: "array",
      description: "Technical questions that can be asked in the interview along with their intention and how to answer them.",
      items: {
        type: "object",
        properties: {
          question: {
            type: "string",
            description: "The technical question that can be asked in the interview."
          },
          intention: {
            type: "string",
            description: "The intention of the interviewer behind asking this question."
          },
          answer: {
            type: "string",
            description: "How to answer this question, what points to cover, what approach to take, etc."
          }
        },
        required: ["question", "intention", "answer"]
      }
    },
    behavioralQuestions: {
      type: "array",
      description: "Behavioral questions that can be asked in the interview along with their intention and how to answer them.",
      items: {
        type: "object",
        properties: {
          question: {
            type: "string",
            description: "The behavioral question that can be asked in the interview."
          },
          intention: {
            type: "string",
            description: "The intention of the interviewer behind asking this question."
          },
          answer: {
            type: "string",
            description: "How to answer this question, what points to cover, what approach to take, etc."
          }
        },
        required: ["question", "intention", "answer"]
      }
    },
    skillGaps: {
      type: "array",
      description: "List of skill gaps in the candidate's profile along with their severity.",
      items: {
        type: "object",
        properties: {
          skill: {
            type: "string",
            description: "The skill which the candidate is lacking."
          },
          severity: {
            type: "string",
            enum: ["low", "medium", "high"],
            description: "The severity of this skill gap, i.e. how important this skill is for the job and how much it can impact the candidate's chances."
          }
        },
        required: ["skill", "severity"]
      }
    },
    preparationPlan: {
      type: "array",
      description: "A day-wise preparation plan for the candidate to follow in order to prepare for the interview effectively.",
      items: {
        type: "object",
        properties: {
          day: {
            type: "integer",
            description: "The day number in the preparation plan, starting from 1."
          },
          focus: {
            type: "string",
            description: "The main focus of this day in the preparation plan, e.g. data structures, system design, mock interviews, etc."
          },
          tasks: {
            type: "array",
            description: "List of tasks to be done on this day to follow the preparation plan, e.g. read a specific book or article, solve a set of problems, watch a video, etc.",
            items: { type: "string" }
          }
        },
        required: ["day", "focus", "tasks"]
      }
    },
    title: {
      type: "string",
      description: "The title of the job for which the interview report is generated."
    }
  },
  required: [
    "matchScore",
    "technicalQuestions",
    "behavioralQuestions",
    "skillGaps",
    "preparationPlan",
    "title"
  ]
};

 async function genrateInterviewReport({resume, selfDescription, jobDescription}) {
    const prompt = `Generate an interview report for a candidate with the following details:
                        Resume: ${resume}
                        Self Description: ${selfDescription}
                        Job Description: ${jobDescription}`

    const interviewReportSchema = z.fromJSONSchema(interviewReportJsonSchema)
    // const client = new GoogleGenAI({})
    
    const interaction = await ai.interactions.create({
        model: "gemini-3.5-flash-lite",
        input: prompt,
        response_format: {
            type: 'text',
            mime_type: 'application/json',
            schema: interviewReportJsonSchema
        },
    });

    const interviewReport = interviewReportSchema.parse(JSON.parse(interaction.output_text));
    return interviewReport
 };

 async function generatePdfFromHtml(htmlContent) {
    const browser = await puppeteer.launch({
        headless: true,
        args: ["--no-sandbox", "--disable-setuid-sandbox"]
    })
    const page = await browser.newPage();
    await page.setContent(htmlContent, { waitUntil: "networkidle0" })

    const pdfBuffer = await page.pdf({
        format: "A4", margin: {
            top: "10mm",
            bottom: "10mm",
            left: "15mm",
            right: "15mm"
        }
    })

    await browser.close()

    return pdfBuffer
};

 async function generateResumePdf({ resume, selfDescription, jobDescription }) {

    const resumePdfSchema = z.object({
        html: z.string().describe("The HTML content of the resume which can be converted to PDF using any library like puppeteer")
    })

    const prompt = `Generate a tailored, ATS-friendly, single-page HTML resume for a candidate using the following details:
                        Resume: ${resume}
                        Self Description: ${selfDescription}
                        Job Description: ${jobDescription}

                        Return a JSON object with a single field "html" containing a complete, self-contained HTML document (with embedded <style> in <head>) ready to be rendered to an A4 PDF via Puppeteer.

                        STRICT VISUAL & STRUCTURAL REQUIREMENTS (follow this exact LaTeX-style serif layout):
                        1. Page & Typography:
                           - Classic black-and-white LaTeX / academic resume style on a pure white background (#ffffff) with crisp black text (#111111) and classic blue hyperlinks (#1a4fd6, no underline unless hovered).
                           - Use a serif font family: "Georgia", "Times New Roman", Times, serif.
                           - Set body margin: 0, padding: 0 (Puppeteer already applies A4 page margins), font-size: 9.5pt–10pt, line-height: 1.28. Keep everything compact and concise so it fits strictly on 1 A4 page.
                           - Do NOT use cards, boxes, colored backgrounds, sidebars, icons, or multi-column page layouts. Use a single-column vertical flow.

                        2. Header (Centered):
                           - Candidate's full name centered at the top: 22pt–24pt, bold, margin-bottom: 4px.
                           - Single centered contact line underneath (9.5pt): pipe-separated items such as Location | Phone/Pin | Email | GitHub | LinkedIn (render GitHub, LinkedIn, Email as blue <a> links where URLs exist; only include details present in the candidate's input—never invent fake URLs or contact info).

                        3. Section Headings (Exact Order & Style):
                           - Render sections in this exact order (omit a section only if the candidate has zero relevant data for it):
                             1) EXPERIENCE
                             2) PROJECTS
                             3) SKILLS SUMMARY
                             4) CERTIFICATES
                             5) EDUCATION
                           - Each section heading must be uppercase (or small-caps), 10.5pt, letter-spacing: 0.5px, font-weight: 600, with a full-width 1px solid #111111 bottom border (padding-bottom: 2px; margin: 10px 0 6px 0).

                        4. Section Formatting Rules:
                           - EXPERIENCE:
                             * Row 1 (flex, justify-content: space-between): Bold Company/Organization name on left | Location / Work mode on right.
                             * Row 2 (flex, justify-content: space-between, italic): Role/Title on left | Date range (e.g., Month Year - Present) on right.
                             * Bulleted list (<ul> with disc bullets, margin: 3px 0 6px 18px, tight spacing) of quantified, action-verb achievements tailored to the Job Description.
                           - PROJECTS:
                             * Header row (flex, justify-content: space-between): Bold "[Project Name]" (plus " — LINK" in blue <a> if a URL is available) on left | "[Month Year - Month Year]" or "[Month Year]" on right.
                             * Bulleted list (<ul> with disc bullets, margin: 3px 0 6px 18px) of 2–3 concise impact bullets, ending with a bullet: "Tech Stack: ...".
                           - SKILLS SUMMARY:
                             * Bold sub-label "Technical Skills:" followed by indented lines (padding-left: 14px) where each category label is italic (e.g., <em>Programming Languages:</em> ..., <em>Frameworks & Libraries:</em> ..., <em>Database:</em> ..., <em>Tools & Platforms:</em> ...).
                             * Bold sub-label "Soft Skills:" followed by indented lines (padding-left: 14px) with italic skill names and brief evidence where available.
                           - CERTIFICATES:
                             * Each entry has a bold title line followed immediately by a concise 1–2 line plain paragraph description (no bullets, margin-bottom: 6px).
                           - EDUCATION:
                             * Row 1 (flex, justify-content: space-between): Bold Institution Name on left | Location on right.
                             * Row 2 (flex, justify-content: space-between, italic): Degree/Program on left | Expected/Completion Year on right.
                             * Optional Row 3 (italic): CGPA or Percentage if provided.

                        5. Content Quality:
                           - Write naturally like a real human-written resume—avoid generic AI buzzwords.
                           - Tailor wording, keywords, and emphasis to align with the Job Description without fabricating experience or skills the candidate does not have.

                        6. Strict One-Page Structure Only:
                           - The entire resume MUST fit on a single A4 page only — never spill over onto a second page.
                           - Tighten bullet lengths, margins, and line spacing if needed (while keeping text crisp and readable) so all sections fit cleanly within 1 page.
                    `

    const response = await ai.models.generateContent({
        model: "gemini-3.6-flash",
        contents: prompt,
        config: {
            responseMimeType: "application/json",
            responseSchema: z.toJSONSchema(resumePdfSchema),
        }
    })


    const jsonContent = JSON.parse(response.text)

    const pdfBuffer = await generatePdfFromHtml(jsonContent.html)

    return pdfBuffer

}
module.exports = { genrateInterviewReport, generateResumePdf }