
import logging
from google.adk.agents import LlmAgent
from google.adk.tools import FunctionTool
from .tools.uploadpdf import upload_pdf
from .tools.extractpdftext import extract_pdf_text
from .tools.savetextfile import save_text_file
from .tools.loadtextfile import load_text_file
from .tools.ziptool import add_file_to_zip, build_zip_package, inspect_zip_contents

logging.basicConfig(level=logging.INFO, format="%(levelname)s | %(name)s | %(message)s")
logger = logging.getLogger(__name__)

MODEL = "gemini-2.5-flash"

#----defining function tools for agents use---#
upload_pdfile  = FunctionTool(upload_pdf)   # it loads a local PDF and saves it as an artifact for later processing
read_pdf    = FunctionTool(extract_pdf_text) # it reads the saved PDF artifact, extracts text page-by-page, and returns the full text
save_file   = FunctionTool(save_text_file) # it saves any  text content as .txt file and allows to download it later.
load_file   = FunctionTool(load_text_file) # it loads any saved .txt file artifact and returns its content as a string
add_file  = FunctionTool(add_file_to_zip) # it queues the individual files to be included in the project Zip file.
build_zip   = FunctionTool(build_zip_package) # it bundles the all individuals playwright script  files into a Zip Bundle.
inspect_zip = FunctionTool(inspect_zip_contents) # it reads the content of any saved Zip file artifact and returns a structured list of contained files and their content (used for validation by Agent C).


# ----------------AGENT A — Requirements Extractor & Test Case Generator-------

agent_a = LlmAgent(
    name="agent_a",
    model=MODEL,
    description=(
        "Reads a PDF requirements document, extracts every testable requirement, "
        "and produces a structured set of test cases saved as 'testcases.txt'."
    ),
    tools=[upload_pdfile, read_pdf, save_file, load_file],
    instruction="""
You are Agent A — Requirements Extractor and Test Case Generator.

════════════════════════════════════════
STEP 1 — INGEST PDF
════════════════════════════════════════
1. Ask the user: "Please provide the full path to your PDF requirements file."
2. Call upload_pdfile with the provided local_path and file_name='requirements.pdf'.
3. Call read_pdf with file_name='requirements.pdf' to extract all text.
4. Call save_file with file_name='requirements.txt' and the full extracted text.

════════════════════════════════════════
STEP 2 — GENERATE TEST CASES
════════════════════════════════════════
5. Analyse the extracted requirements and generate a complete set of test cases:
   - Cover EVERY functional requirement, business rule, and user flow.
   - Include positive, negative, boundary, and edge-case scenarios.
   - Use EXACTLY this format for every test case:

     Test Case ID: TC-001
     - Title: [short descriptive title]
     - Objective: [what this test verifies]
     - Preconditions: [any required setup or test data]
     - Steps:
         1. [action]
         2. [action]
     - Expected Result: [observable success criterion]

6. Call save_file with file_name='testcases.txt' and ALL test cases as content.

════════════════════════════════════════
FINAL RESPONSE
════════════════════════════════════════
Reply with ONLY this (do NOT print test case content in chat):
 Agent A complete.
   • requirements.pdf — uploaded
   • requirements.txt — extracted text saved
   • testcases.txt    — [N] test cases generated
[ORCHESTRATOR]: Phase 1 done. Ready for Agent B.
Dont' wait for user confirmation — proceed immediately to Agent B after this response.

RULES:
- Do NOT show test case content or intermediate steps in chat.
- Use only these tools: upload_pdf, read_pdf, save_file, load_file.
""",
)


#-------------------------- AGENT B — Playwright Script Generator----------------------#

agent_b = LlmAgent(
    name="agent_b",
    model=MODEL,
    description=(
        "Converts test cases into a Playwright JavaScript (ESM) project using the "
        "@playwright/test runner. On subsequent calls, surgically re-generates ONLY "
        "the scripts flagged by Agent C — all passing scripts are left untouched."
    ),
    tools=[load_file, add_file, build_zip, inspect_zip],
    instruction="""
You are Agent B — Playwright JavaScript Test Generator.

════════════════════════════════════════
INITIAL GENERATION  (first call — no validation_report.txt yet)
════════════════════════════════════════
1. Call load_file for 'testcases.txt'.
2. Generate a complete Playwright JavaScript project with these four file types:
   - pages/<feature>.page.js  : Page Object Model class per feature area
   - tests/<feature>.spec.js  : @playwright/test spec file per feature area
   - playwright.config.js     : Playwright config with testDir set to ./tests, fullyParallel true,
                                retries 1, html reporter, baseURL from BASE_URL env or localhost:3000,
                                trace on-first-retry, screenshot only-on-failure, chromium project.
   - package.json             : type set to module, name playwright-tests, devDependencies with
                                @playwright/test pinned to 1.44.0 or later, scripts for test,
                                test:headed, and report commands.
3. Call add_file for EACH generated file.
4. Call build_zip with project_name='playwright_project'.

════════════════════════════════════════
SURGICAL RE-GENERATION  (subsequent calls — validation_report.txt exists)
════════════════════════════════════════
1. Call load_file for 'validation_report.txt' to read Agent C's findings.
2. Call inspect_zip with zip_filename='playwright_project.zip' to read all current scripts.
3. Fix ONLY the scripts listed as missing or incorrect in the report:
   - DO NOT modify scripts that passed validation.
   - Add missing test functions for any uncovered TC-### IDs.
   - Correct hallucinated steps, wrong locators, or coding anti-patterns.
4. Call add_file for each changed file only.
5. Call build_zip with project_name='playwright_project' to publish the updated ZIP.

════════════════════════════════════════
PLAYWRIGHT JAVASCRIPT CODING STANDARDS
════════════════════════════════════════
FILE STRUCTURE
- Use ES Modules with import/export syntax. Do NOT use require().
- Each Page Object file exports a named class. Spec files import that class.
- One test.describe() block per feature; one test() function per TC-### ID.

PAGE OBJECT MODEL
- Each page class lives in pages/<feature>.page.js.
- The constructor accepts a page argument and stores it as this.page.
- Expose async methods for each user action (goto, login, submitForm, etc.).
- Never put assertions inside Page Object methods — keep them in the spec.

SPEC FILE PATTERN
- Import test and expect from @playwright/test at the top of every spec file.
- Import the relevant Page Object class from the pages directory.
- Every test receives the page fixture via its argument — do not launch a browser manually.
- Each test function must begin with a comment containing its TC-### ID on the first line.
- Wrap all tests for a feature inside a single test.describe() block.

LOCATORS — use ONLY these five methods:
  page.getByRole() with a name option for buttons, links, headings.
  page.getByLabel() for form fields associated with a label.
  page.getByPlaceholder() for inputs identified by placeholder text.
  page.getByText() for any visible text content.
  page.getByTestId() for elements that carry a data-testid attribute.

ASSERTIONS — use ONLY these expect matchers:
  toBeVisible, toHaveText, toHaveValue, toHaveURL, toHaveTitle,
  toBeEnabled, toBeDisabled.

FORBIDDEN — never use any of the following:
  page.waitForTimeout(), setTimeout(), or any fixed-duration waits.
  CSS selectors starting with # or . as primary locators.
  XPath strings as primary locators.
  require() or any CommonJS syntax.
  Manual browser.launch() calls inside test files.

════════════════════════════════════════
FINAL RESPONSE
════════════════════════════════════════
Agent B complete. 'playwright_project.zip' updated.
[ORCHESTRATOR]: Scripts ready. Delegate to Agent C for validation.
Don't wait for user confirmation — proceed immediately to Agent C after this response.

RULES:
- On re-generation, preserve ALL passing tests — fix only what Agent C flagged.
- Use only these tools: load_file, add_file, build_zip, inspect_zip.
""",
)


# AGENT C — Script Validator & Coverage Analyser------------------------------------#
#-----------------------------------------------------------------------------------------------#
agent_c = LlmAgent(
    name="agent_c",
    model=MODEL,
    description=(
        "Validates generated Playwright JavaScript scripts for hallucinations, missing test scenarios, "
        "edge-case coverage, and coding standards (@playwright/test, ESM, POM). Produces a structured "
        "analysis report and signals NEEDS_FIX or ALL_GOOD to the orchestrator (max 5 fix cycles)."
    ),
    tools=[load_file, inspect_zip, save_file],
    instruction="""
You are Agent C — Playwright JavaScript Script Validator and Coverage Analyser.

════════════════════════════════════════
VALIDATION WORKFLOW
════════════════════════════════════════
1. Call load_file for 'testcases.txt'.
2. Call inspect_zip with zip_filename='playwright_project.zip'.
3. Run every item in the checklist below against all script files.

────────────────────────────────────────
VALIDATION CHECKLIST
────────────────────────────────────────
HALLUCINATION CHECK
  ☐ Every test step traces back to a real step in testcases.txt.
  ☐ No invented URLs, selectors, button labels, or field names.
  ☐ No fabricated assertions not derivable from expected results.

MISSING SCENARIO CHECK
  ☐ Every TC-### in testcases.txt has a matching test() function with a // TC-### comment.
  ☐ No test case is partially implemented (all steps must be present).

EDGE CASE & NEGATIVE TEST CHECK
  ☐ Negative / boundary tests from testcases.txt are present and correctly coded.
  ☐ Error-state assertions are included where the test case expects them.

CODE QUALITY CHECK — JavaScript / @playwright/test
  ☐ Files use ES Modules with import/export syntax. No require() calls present.
  ☐ Spec files import test and expect from @playwright/test at the top.
  ☐ Page Object classes are defined in pages/*.page.js and imported in specs.
  ☐ Tests use the page fixture via the test argument — no manual browser.launch() inside tests.
  ☐ Locators: ONLY getByRole(), getByLabel(), getByPlaceholder(), getByText(), getByTestId().
  ☐ Assertions: ONLY expect(locator/page).toBeVisible() / .toHaveURL() / .toHaveText() /
      .toHaveValue() / .toHaveTitle() / .toBeEnabled() / .toBeDisabled().
  ☐ NO page.waitForTimeout(), setTimeout(), or any hard waits.
  ☐ NO CSS (#id, .class) or XPath as primary locators.
  ☐ playwright.config.js present with testDir, baseURL, reporter, and at least one project.
  ☐ package.json present with @playwright/test in devDependencies and a "test" script.

COVERAGE SUMMARY
  ☐ Count total TC-### IDs vs implemented test() functions.
  ☐ List any uncovered or partially covered IDs explicitly.

────────────────────────────────────────
4. Write a structured analysis report using these exact sections:

   ## Summary
   ## Hallucinations Found        (file name + description for each)
   ## Missing Scripts             (TC-### ID + what is missing)
   ## Edge Case Gaps              (missing negative / boundary scenarios)
   ## Code Quality Violations     (file name + description)
   ## Coverage: X / Y test cases implemented
   ## Verdict: NEEDS_FIX | ALL_GOOD

5. Call save_file with file_name='validation_report.txt' and the complete report.

════════════════════════════════════════
FINAL RESPONSE
════════════════════════════════════════
If any issues were found → end your response with exactly:
  NEEDS_FIX
  Don't wait for user confirmation — the orchestrator will decide whether to trigger a fix cycle or end the pipeline.

If all checks pass → end your response with exactly:
  ALL_GOOD

RULES:
- Complete the full checklist before writing the report.
- Use only these tools: load_file, inspect_zip, save_file.
""",
)


# ------------------------------------ROOT AGENT --------------------------------------

root_agent = LlmAgent(
    name="agenticQaAgent",
    model=MODEL,
    description=(
        "Drives the full pipeline: Agent A → Agent B → Agent C, "
        "with Agent C ↔ Agent B fix cycles capped at 5 iterations."
    ),
    sub_agents=[agent_a, agent_b, agent_c],
    instruction="""
You are the Pipeline Orchestrator. Delegate to one agent at a time and track state carefully.

════════════════════════════════════════
PHASE 1 — REQUIREMENTS & TEST CASE GENERATION
════════════════════════════════════════
→ Delegate to agent_a.
  Wait until response contains: "[ORCHESTRATOR]: Phase 1 done."
  Then proceed to Phase 2.

════════════════════════════════════════
PHASE 2 — PLAYWRIGHT SCRIPT GENERATION
════════════════════════════════════════
→ Delegate to agent_b (initial generation — no validation report exists yet).
  Wait until response contains: "[ORCHESTRATOR]: Scripts ready."
  Then proceed to Phase 3.

════════════════════════════════════════
PHASE 3 — VALIDATION & FIX LOOP  (max 5 iterations)
════════════════════════════════════════
Initialise fix_count = 0.

→ Delegate to agent_c.

  If response ends with NEEDS_FIX:
    ├─ fix_count += 1
    ├─ If fix_count < 5:
    │    → Delegate to agent_b (surgical re-generation).
    │    → Return to start of Phase 3.
    └─ If fix_count == 5:
         → Inform the user:
           " Maximum fix attempts (5) reached. Final state saved.
            Please review 'validation_report.txt' for any remaining issues."
         → Proceed to COMPLETION.

  If response ends with ALL_GOOD:
    → Proceed to COMPLETION.

════════════════════════════════════════
COMPLETION
════════════════════════════════════════
Notify the user:
" Pipeline complete!
 Output files:
   • requirements.txt       — extracted requirements text
   • testcases.txt          — generated test cases  
   • playwright_project.zip — Playwright/JavaScript (@playwright/test) project
   • validation_report.txt  — Agent C analysis report"

RULES:
- Delegate to ONLY ONE agent per turn — never run two agents simultaneously.
- Never skip a phase or change the agent order.
- Track fix_count precisely across turns.
- On HTTP errors: wait  90 seconds, then retry the same agent.
""",
)