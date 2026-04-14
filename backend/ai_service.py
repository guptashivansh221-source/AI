"""
ai_service.py
Handles all interaction with the Google Gemini API.
Analyzes a job description and returns structured insights.
"""

import os
import json
import re
import google.generativeai as genai
from fastapi import HTTPException
from dotenv import load_dotenv

load_dotenv()


def analyze_job_description(job_description: str) -> dict:
    """
    Sends the job description to the Gemini API and returns structured analysis.

    Returns a dict with keys:
        - match_score (int, 0-100): overall role attractiveness / clarity score
        - strengths: key must-have qualifications for this role
        - missing_keywords: important ATS / industry keywords present in the JD
        - improvement_tips: actionable tips for applicants targeting this role
    """

    api_key = os.getenv("GEMINI_API_KEY")
    if not api_key:
        raise HTTPException(
            status_code=500,
            detail=(
                "GEMINI_API_KEY is not set. "
                "Please create a backend/.env file and add your key. "
                "See backend/.env.example for instructions."
            ),
        )

    genai.configure(api_key=api_key)
    model = genai.GenerativeModel("gemini-1.5-flash")

    # --- Strict prompt that forces valid JSON output ---
    prompt = f"""
You are an expert career coach and ATS specialist.
Analyze the following job description and produce a structured report for job seekers.

Your response MUST be a single, valid JSON object.
Do NOT include any explanatory text, markdown code fences (```), or formatting outside the JSON.
Return ONLY the raw JSON object, starting with {{ and ending with }}.

The JSON object must have exactly these four keys:
1. "match_score": An integer from 0 to 100 representing how clear, complete, and attractive this job description is for candidates (100 = very clear and detailed, 0 = vague or incomplete).
2. "strengths": An array of strings — the key qualifications, skills, and experience a strong candidate must have for this role.
3. "missing_keywords": An array of strings — important ATS keywords, tools, technologies, or industry terms extracted from the job description that applicants should highlight in their resume.
4. "improvement_tips": An array of actionable strings — concrete tips for a job seeker to tailor their resume and application for this specific role.

--- JOB DESCRIPTION ---
{job_description}

Now output the JSON object:
"""

    try:
        response = model.generate_content(prompt)
        raw_text = response.text.strip()
    except Exception as e:
        raise HTTPException(
            status_code=502,
            detail=f"Error communicating with the Gemini API: {str(e)}",
        )

    # Strip Markdown fences if the model adds them anyway
    cleaned = re.sub(r"^```(?:json)?\s*", "", raw_text, flags=re.IGNORECASE)
    cleaned = re.sub(r"\s*```$", "", cleaned).strip()

    try:
        result = json.loads(cleaned)
    except json.JSONDecodeError:
        raise HTTPException(
            status_code=502,
            detail=f"The AI returned an invalid JSON response. Raw output: {raw_text[:500]}",
        )

    required_keys = {"match_score", "strengths", "missing_keywords", "improvement_tips"}
    if not required_keys.issubset(result.keys()):
        raise HTTPException(
            status_code=502,
            detail=f"The AI response is missing required fields. Got keys: {list(result.keys())}",
        )

    return result
