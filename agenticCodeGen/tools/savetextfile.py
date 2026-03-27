import os
from google.genai import types

async def save_text_file(tool_context, file_name: str, content: str) -> str:
    """Saves a UTF-8 text string as a stored file.

    Args:
        file_name: Target filename (path separators are sanitized automatically).
        content:   Text content to persist.

    Returns:
        Confirmation string including the saved version number.
    """
    safe_name = file_name.replace("/", "_").replace("\\", "_")
    file_part = types.Part(
        inline_data=types.Blob(mime_type="text/plain", data=content.encode("utf-8"))
    )
    version = await tool_context.save_artifact(safe_name, file_part)
    return f" Saved '{safe_name}' (version {version})"