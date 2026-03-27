import os
import io
from google.genai import types
import fitz  # PyMuPDF



async def upload_pdf(
    tool_context,
    local_path: str,
    file_name: str = "requirements.pdf",
) -> str:
    """Reads a local PDF file and stores it for later processing.

    Args:
        local_path: Absolute or relative path to the PDF on disk.
        file_name:  Name to save the PDF under (default: 'requirements.pdf').

    Returns:
        Confirmation string or error message.
    """
    abs_path = os.path.abspath(local_path)
    if not os.path.isfile(abs_path):
        return f" File not found: '{abs_path}'. Please provide a valid path."

    try:
        with open(abs_path, "rb") as fh:
            pdf_bytes = fh.read()
        file_part = types.Part.from_bytes(data=pdf_bytes, mime_type="application/pdf")
        version = await tool_context.save_artifact(filename=file_name, artifact=file_part)
        return f" PDF '{file_name}' uploaded."
    except Exception as exc:
        return f" Upload failed: {exc}"