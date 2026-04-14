"""
main.py
FastAPI application entry point for the AI Job Description Analyzer.
"""

from fastapi import FastAPI, Form, HTTPException
from fastapi.middleware.cors import CORSMiddleware

from ai_service import analyze_job_description

app = FastAPI(title="AI Job Description Analyzer API", version="1.0.0")

app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:5173",
        "http://localhost:3000",
        "http://127.0.0.1:5173",
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


@app.get("/")
def health_check():
    return {"status": "ok", "message": "AI Job Description Analyzer API is running."}


@app.post("/api/analyze")
async def analyze(
    job_description: str = Form(..., description="Job description text"),
):
    """
    Accepts a job description string and returns structured AI analysis.
    """
    if not job_description.strip():
        raise HTTPException(status_code=400, detail="Job description cannot be empty.")

    return analyze_job_description(job_description)
