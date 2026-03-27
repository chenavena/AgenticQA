import zipfile
import logging
import io
from google.adk.agents import LlmAgent
from google.adk.tools import FunctionTool
from google.genai import types
import fitz  


# In-memory ZIP staging — keyed by session to avoid cross-session collisions
_staging_areas: dict[str, dict[str, str]] = {}


def _get_staging(session_id: str) -> dict[str, str]:
    if session_id not in _staging_areas:
        _staging_areas[session_id] = {}
    return _staging_areas[session_id]

async def add_file_to_zip(tool_context, file_path: str, content: str) -> str:
    """Queues a single file to be included in the next ZIP build.

    Call this once per file, then call build_zip when all files are queued.

    Args:
        file_path: Relative path inside the ZIP (e.g. 'tests/test_login.py').
        content:   Full source code or text content for the file.

    Returns:
        Confirmation that the all files has been queued, with running total.
    """
    session_id = getattr(tool_context, "session_id", "default")
    _get_staging(session_id)[file_path] = content
    total = len(_get_staging(session_id))
    return f" Queued '{file_path}' ({total} file(s) staged so far)."


async def build_zip_package(tool_context, project_name: str) -> str:
    """Bundles all queued files into a ZIP package and saves it.

    Args:
        project_name: Base name for the ZIP (extension added automatically).

    Returns:
        Confirmation with the ZIP filename and number of files included.
    """
    session_id = getattr(tool_context, "session_id", "default")
    staged = _get_staging(session_id)

    if not staged:
        return " No files queued. Call add_file first."

    file_count = len(staged)
    buf = io.BytesIO()
    with zipfile.ZipFile(buf, "w", zipfile.ZIP_DEFLATED) as zf:
        for path, code in staged.items():
            zf.writestr(path, code)

    buf.seek(0)
    zip_part = types.Part(
        inline_data=types.Blob(mime_type="application/zip", data=buf.getvalue())
    )
    filename = f"{project_name.split('.')[0]}.zip"
    version = await tool_context.save_artifact(filename, zip_part)
    staged.clear()

    return f" ZIP '{filename}' created (version {version}) with {file_count} file(s)."

async def inspect_zip_contents(tool_context, zip_filename: str) -> str:
    """Opens a saved ZIP and returns the full content of every file inside it.

    Args:
        zip_filename: Saved name of the ZIP to inspect.

    Returns:
        Concatenated file contents with headers, or an error message.
    """
    try:
        part = await tool_context.load_artifact(filename=zip_filename)
    except Exception as exc:
        return f" Could not load '{zip_filename}': {exc}"

    if not part or not part.inline_data or not part.inline_data.data:
        return f" '{zip_filename}' is empty or not found."

    try:
        report = [f"=== Contents of {zip_filename} ==="]
        with zipfile.ZipFile(io.BytesIO(part.inline_data.data), "r") as zf:
            for info in zf.infolist():
                if not info.is_dir():
                    content = zf.read(info.filename).decode("utf-8", errors="replace")
                    report += [f"\n {info.filename}", "-" * 40, content, "-" * 40]
        return "\n".join(report)
    except Exception as exc:
        return f"Failed to read ZIP '{zip_filename}': {exc}"