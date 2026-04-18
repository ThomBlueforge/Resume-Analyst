import { type NextRequest, NextResponse } from "next/server"

export async function POST(request: NextRequest) {
  try {
    const formData = await request.formData()
    const file = formData.get("file") as File
    const analysisType = formData.get("analysis_type") as string
    const language = (formData.get("language") as string) || "english"

    if (!file) {
      return NextResponse.json({ error: "No file provided" }, { status: 400 })
    }

    const backendUrl = process.env.BACKEND_URL || "http://localhost:8000"

    const backendFormData = new FormData()
    backendFormData.append("file", file)
    backendFormData.append("analysis_type", mapAnalysisType(analysisType))
    backendFormData.append("language", language)

    try {
      const backendResponse = await fetch(`${backendUrl}/analyze-cv`, {
        method: "POST",
        body: backendFormData,
      })

      if (!backendResponse.ok) {
        throw new Error(`Backend error: ${backendResponse.status} - ${backendResponse.statusText}`)
      }

      const data = await backendResponse.json()
      return NextResponse.json(data)
    } catch (error) {
      console.error("Error connecting to backend:", error)

      // If the backend is unreachable, return a descriptive error so the UI can surface it
      return NextResponse.json({
        filename: file.name,
        analysis_type: analysisType,
        analysis: "Error connecting to backend. Please check if the Python backend is running.",
        scores: {
          punteggio_complessivo: 0,
          leggibilita: 0,
          struttura: 0,
          contenuto: 0,
        }
      })
    }
  } catch (error) {
    console.error("Error processing file:", error)
    return NextResponse.json({ error: "Failed to process file" }, { status: 500 })
  }
}

// Maps frontend analysis type names to the values expected by the backend
function mapAnalysisType(frontendType: string): string {
  const mapping: Record<string, string> = {
    general: "generale",
    technical: "tecnico",
    executive: "esecutivo",
  }
  return mapping[frontendType] || "generale"
}
