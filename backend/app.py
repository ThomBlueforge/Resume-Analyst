from fastapi import FastAPI, HTTPException, File, Form, UploadFile
from fastapi.middleware.cors import CORSMiddleware
import anthropic
import os
import PyPDF2
import io
from typing import Optional, Dict, Any
import docx2txt
from analyze_cv import analyze_cv_with_anthropic
from dotenv import load_dotenv
import httpx

load_dotenv()

app = FastAPI(title="CV Analysis API")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # Restrict this in production (e.g. your frontend domain)
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

ANTHROPIC_API_KEY = os.environ.get("ANTHROPIC_API_KEY")
if not ANTHROPIC_API_KEY:
    print("WARNING: ANTHROPIC_API_KEY not found in environment variables.")
    print("Make sure your .env file contains: ANTHROPIC_API_KEY=your_api_key")

client = anthropic.Anthropic(
    api_key=ANTHROPIC_API_KEY,
    http_client=httpx.Client()
)


def extract_text_from_pdf(file_content: bytes) -> Optional[str]:
    """Extract plain text from a PDF file."""
    try:
        pdf_reader = PyPDF2.PdfReader(io.BytesIO(file_content))
        text = ""
        for page in pdf_reader.pages:
            text += page.extract_text() + "\n"
        return text
    except Exception as e:
        print(f"Error extracting text from PDF: {e}")
        return None


def extract_text_from_docx(file_content: bytes) -> Optional[str]:
    """Extract plain text from a DOCX file."""
    try:
        text = docx2txt.process(io.BytesIO(file_content))
        return text
    except Exception as e:
        print(f"Error extracting text from DOCX: {e}")
        return None


def extract_text_from_cv(file_content: bytes, filename: str) -> Optional[str]:
    """Dispatch text extraction based on file extension."""
    if filename.lower().endswith('.pdf'):
        return extract_text_from_pdf(file_content)
    elif filename.lower().endswith('.docx'):
        return extract_text_from_docx(file_content)
    elif filename.lower().endswith('.txt'):
        return file_content.decode('utf-8')
    return None


@app.post("/analyze-cv")
async def analyze_cv(
    file: UploadFile = File(...),
    analysis_type: str = Form("generale"),  # Options: generale, tecnico, esecutivo
    language: str = Form("english")          # Options: english, italian, french
):
    try:
        if not ANTHROPIC_API_KEY:
            raise HTTPException(
                status_code=500,
                detail="ANTHROPIC_API_KEY not found. Check your .env file."
            )

        file_content = await file.read()
        cv_text = extract_text_from_cv(file_content, file.filename)

        if not cv_text:
            raise HTTPException(
                status_code=400,
                detail="Could not extract text from the file. Supported formats: PDF, DOCX, TXT"
            )

        result = analyze_cv_with_anthropic(cv_text, analysis_type, language, ANTHROPIC_API_KEY)

        return {
            "filename": file.filename,
            "analysis": result["analysis"],
            "scores": result["scores"],
            "analysis_type": analysis_type
        }

    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))


@app.get("/health")
async def health_check():
    return {"status": "healthy", "api_key_configured": bool(ANTHROPIC_API_KEY)}


if __name__ == "__main__":
    import uvicorn
    print("Starting CV Analysis API...")
    print(f"ANTHROPIC_API_KEY {'found' if ANTHROPIC_API_KEY else 'NOT FOUND — check your .env file'}")
    print("Frontend available at http://localhost:3000/")
    uvicorn.run(app, host="127.0.0.1", port=8000)
