import { type NextRequest, NextResponse } from "next/server"
import { PDFDocument, rgb, StandardFonts } from "pdf-lib"

export async function POST(req: NextRequest) {
  try {
    const formData = await req.formData()

    const file = formData.get("file") as File
    const jobDescription = formData.get("job_description") as string
    const targetPosition = formData.get("target_position") as string
    const language = formData.get("language") as string

    if (!file) {
      return NextResponse.json({ error: "No file provided" }, { status: 400 })
    }

    const backendFormData = new FormData()
    backendFormData.append("file", file)
    backendFormData.append("job_description", jobDescription)
    backendFormData.append("target_position", targetPosition)
    backendFormData.append("language", language)

    // Call the internal tailored-CV API to get the AI-generated content
    const backendResponse = await fetch(new URL("/api/generate-tailored-cv", req.url).toString(), {
      method: "POST",
      headers: {
        "x-skip-rewrite": "true",
      },
      body: backendFormData,
    })

    if (!backendResponse.ok) {
      const errorText = await backendResponse.text()
      throw new Error(`API error: ${backendResponse.status} - ${errorText}`)
    }

    const data = await backendResponse.json()
    const cvContent = data.tailored_cv

    const pdfDoc = await PDFDocument.create()

    const page = pdfDoc.addPage([595.28, 841.89]) // A4

    const helveticaFont = await pdfDoc.embedFont(StandardFonts.Helvetica)
    const helveticaBold = await pdfDoc.embedFont(StandardFonts.HelveticaBold)
    const timesRomanBold = await pdfDoc.embedFont(StandardFonts.TimesRomanBold)

    const margin = 50
    let y = page.getHeight() - margin
    const width = page.getWidth() - 2 * margin

    const primaryColor = rgb(0.1, 0.4, 0.7)  // Professional blue
    const secondaryColor = rgb(0.2, 0.2, 0.2) // Dark grey for body text

    const paragraphs = cvContent.split("\n")

    let isHeader = true // The first non-empty line is rendered as the candidate name
    let isSectionTitle = false

    for (const paragraph of paragraphs) {
      if (paragraph.trim() === "") continue

      // Render the candidate name in large type
      if (isHeader) {
        page.drawText(paragraph.trim(), {
          x: margin,
          y,
          size: 24,
          font: timesRomanBold,
          color: primaryColor,
        })
        y -= 30
        isHeader = false
        continue
      }

      // Section title: all-caps line or a separator line
      if (paragraph.includes("-------------") || /^[A-Z\s\-_:]+$/.test(paragraph.trim())) {
        if (paragraph.includes("-------------")) continue // Skip divider lines

        y -= 20 // Extra breathing room before each section

        if (y < 100) {
          const newPage = pdfDoc.addPage([595.28, 841.89])
          y = newPage.getHeight() - margin
        }

        page.drawText(paragraph.trim(), {
          x: margin,
          y,
          size: 14,
          font: helveticaBold,
          color: primaryColor,
        })

        // Underline the section title
        y -= 10
        page.drawLine({
          start: { x: margin, y },
          end: { x: margin + width, y },
          thickness: 1,
          color: primaryColor,
        })

        y -= 15
        isSectionTitle = true
        continue
      }

      // Sub-headings: lines that contain "|" or ":"
      if (paragraph.includes("|") || paragraph.includes(":")) {
        const parts = paragraph.includes("|") ? paragraph.split("|") : paragraph.split(":")

        if (parts.length >= 2) {
          const title = parts[0].trim()
          const content = parts
            .slice(1)
            .join(paragraph.includes("|") ? " | " : ": ")
            .trim()

          page.drawText(title, {
            x: margin,
            y,
            size: 11,
            font: helveticaBold,
            color: secondaryColor,
          })

          const titleWidth = helveticaBold.widthOfTextAtSize(title, 11) + 5

          page.drawText(content, {
            x: margin + titleWidth,
            y,
            size: 11,
            font: helveticaFont,
            color: secondaryColor,
          })

          y -= 15
          continue
        }
      }

      const hasBullet = paragraph.trim().startsWith("-") || paragraph.trim().startsWith("•")

      if (y < 100) {
        const newPage = pdfDoc.addPage([595.28, 841.89])
        y = newPage.getHeight() - margin
      }

      page.drawText(hasBullet ? paragraph.trim() : paragraph, {
        x: hasBullet ? margin + 10 : margin,
        y,
        size: 11,
        font: helveticaFont,
        color: secondaryColor,
      })

      y -= 15

      if (isSectionTitle) {
        y -= 5
        isSectionTitle = false
      }
    }

    // Footer with target position and generation date
    const footerText = `Tailored CV for ${targetPosition || "position"} - ${new Date().toLocaleDateString()}`
    page.drawText(footerText, {
      x: page.getWidth() / 2 - helveticaFont.widthOfTextAtSize(footerText, 8) / 2,
      y: 30,
      size: 8,
      font: helveticaFont,
      color: rgb(0.5, 0.5, 0.5),
    })

    const pdfBytes = await pdfDoc.save()

    return new NextResponse(pdfBytes, {
      headers: {
        "Content-Type": "application/pdf",
        "Content-Disposition": `attachment; filename="CV_${targetPosition.replace(/\s+/g, "_") || "Tailored"}.pdf"`,
      },
    })
  } catch (error) {
    console.error("Error generating PDF:", error)
    return NextResponse.json(
      { error: `An error occurred: ${error instanceof Error ? error.message : String(error)}` },
      { status: 500 },
    )
  }
}
