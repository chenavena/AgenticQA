

async def load_text_file(tool_context, file_name: str) -> str:
    """Reads a previously saved text file and returns its content.

    Args:
        file_name: Exact filename used when the file was saved.

    Returns:
        Decoded text content, or a descriptive error message.
    """
    try:
        part = await tool_context.load_artifact(filename=file_name)
    except Exception as exc:
        return f" Could not load '{file_name}': {exc}"

    if part and part.inline_data and part.inline_data.data:
        return part.inline_data.data.decode("utf-8")
    if getattr(part, "text", None):
        return part.text
    return f" File '{file_name}' exists but contains no readable text."