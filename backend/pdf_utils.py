"""
pdf_utils.py
Utility for safely extracting plain text from an uploaded PDF file using PyMuPDF (fitz).
"""

import fitz  # PyMuPDF
from fastapi import HTTPException


def extract_text_from_pdf(file_bytes: bytes) -> str:
    """
    Accepts the raw bytes of a PDF file and returns extracted plain text.
    Raises an HTTPException with a user-friendly message on failure.
    """
    try:
        doc = fitz.open(stream=file_bytes, filetype="pdf")
        text_parts = []
        for page in doc:
            text_parts.append(page.get_text("text"))
        doc.close()
        full_text = "\n".join(text_parts).strip()

        if not full_text:
            raise HTTPException(
                status_code=422,
                detail="Could not extract text from the PDF. "
                       "Please ensure the file is a text-based PDF (not a scanned image).",
            )
        return full_text

    except HTTPException:
        raise
    except Exception as e:
        raise HTTPException(
            status_code=400,
            detail=f"Failed to parse the PDF file: {str(e)}",
        )
