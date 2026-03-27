import fitz  # PyMuPDF

async def extract_pdf_text(
    tool_context,
    file_name: str = "requirements.pdf",
) -> str:
    """Loads a saved PDF and extracts its text content page-by-page.

    Args:
        file_name: Filename of the previously uploaded PDF.

    Returns:
        Extracted text with page markers, or a descriptive error message.
    """
    try:
        part = await tool_context.load_artifact(filename=file_name)
    except Exception as exc:
        return f" Could not load '{file_name}': {exc}"

    if not part or not part.inline_data:
        return f" File '{file_name}' not found. Upload the PDF first."

    try:
        doc = fitz.open(stream=part.inline_data.data, filetype="pdf")
        pages = [
            f"--- Page {i + 1} ---\n{doc.load_page(i).get_text()}"
            for i in range(len(doc))
        ]
        doc.close()
        return "\n".join(pages) if pages else "⚠️ PDF appears to be empty or image-only."
    except Exception as exc:
        return f" Failed to parse PDF: {exc}"