import { NextResponse } from "next/server"

export async function GET() {
  try {
    const backendUrl = process.env.BACKEND_URL || "http://127.0.0.1:8000"

    const response = await fetch(`${backendUrl}/health`)

    if (!response.ok) {
      return NextResponse.json({ status: "error", message: "Python backend is unavailable" }, { status: 503 })
    }

    const data = await response.json()
    return NextResponse.json(data)
  } catch (error) {
    console.error("Health check failed:", error)
    return NextResponse.json({ status: "error", message: "Could not reach the Python backend" }, { status: 503 })
  }
}
