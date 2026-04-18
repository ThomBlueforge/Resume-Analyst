import { type NextRequest, NextResponse } from "next/server"

const ANTHROPIC_API_KEY = process.env.ANTHROPIC_API_KEY

export async function POST(req: NextRequest) {
  try {
    if (!ANTHROPIC_API_KEY) {
      throw new Error("ANTHROPIC_API_KEY not found in environment variables")
    }

    const formData = await req.formData()

    const file = formData.get("file") as File
    const jobDescription = formData.get("job_description") as string
    const targetPosition = formData.get("target_position") as string
    const language = formData.get("language") as string

    if (!file) {
      return NextResponse.json({ error: "No file provided" }, { status: 400 })
    }

    // Extract raw text from the uploaded file.
    // PDFs and DOCX files are handled server-side by the Python backend for full fidelity;
    // plain text files are read directly here.
    let cvText = ""
    try {
      if (
        file.type === "application/pdf" ||
        file.type === "application/vnd.openxmlformats-officedocument.wordprocessingml.document"
      ) {
        // Binary formats: read as UTF-8 buffer (best-effort; use the Python backend for richer extraction)
        const arrayBuffer = await file.arrayBuffer()
        cvText = Buffer.from(arrayBuffer).toString("utf-8")
      } else {
        cvText = await file.text()
      }
    } catch (error) {
      console.error("Error extracting file text:", error)
      cvText = "Could not extract text from the file"
    }

    // Dynamic import avoids bundling issues with the Anthropic SDK in the Edge runtime
    const { default: Anthropic } = await import("anthropic")

    const anthropic = new Anthropic({
      apiKey: ANTHROPIC_API_KEY,
    })

    const prompt = `
    Here is a resume:
    ${cvText}

    Target position: ${targetPosition}

    Job description:
    ${jobDescription}

    Language: ${language}

    Analyze this resume and tailor it for the target position based on the job description.
    Highlight the most relevant skills and experiences.
    Format the resume professionally with clear sections (contact, summary, experience, skills, education, etc.).
    Respond in the language specified above.

    Output format:
    - Start with the candidate name and professional title
    - Use section titles in UPPERCASE followed by "-------------"
    - Use dashes (-) for bullet points
    - Use "Title | Content" format for experiences and education entries
    - Clearly separate each section
    `

    const response = await anthropic.messages.create({
      model: "claude-haiku-4-5-20251001",
      max_tokens: 4000,
      messages: [
        {
          role: "user",
          content: prompt,
        },
      ],
    })

    const tailoredCV = response.content[0].text

    return NextResponse.json({
      filename: file.name,
      original_cv: cvText,
      tailored_cv: tailoredCV,
      target_position: targetPosition,
      language: language,
    })
  } catch (error) {
    console.error("Error generating tailored CV:", error)
    return NextResponse.json(
      { error: `An error occurred: ${error instanceof Error ? error.message : String(error)}` },
      { status: 500 },
    )
  }
}
