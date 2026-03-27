Multi-Agent Test Generation System

Agent A  →  Extracts testable requirements from PDF and generates test cases
Agent B  →  Generates Playwright scripts (surgically re-generates only failing ones on feedback)
Agent C  →  Validates scripts for hallucinations, missing scenarios, edge cases, and
            coverage — produces an analysis report; loops max 5 times
Root     →  Orchestrator — drives the A → B → C(↔B) pipeline

steps to run project:
    pip install -r requirements.txt

    $env:GOOGLE_API_KEY="your_api_key_here"

    adk-web

    Give requirements full path in adk web: C:\MultiAgen\requirements.pdf

Outcomes:
-------------------
-testcases .txt file
-playwright_project.zip
-validation_report.txt


To run playwright test: 

npx playwright test tests/abTest.spec.js