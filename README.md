# CareerBridge TN

A browser-based resume-to-job-description matching tool for students and early-career job seekers. It analyzes skill and keyword overlap, resume structure and evidence of impact with transparent heuristic scoring.

## Features

- Paste a resume or load a supported text, PDF or DOCX file.
- Compare a job description with your resume and see matched and missing keywords.
- Review section and evidence scores and actionable suggestions.
- English and Tamil interface options.
- Resume analysis runs in the browser; this repository does not contain real resumes, account credentials or backend data.

## Run locally

```bash
python3 -m http.server 8080
```

Open http://localhost:8080. PDF and DOCX parsing loads third-party libraries from pinned CDN URLs, which require internet access. The core text analyzer works without these libraries.

## Tests

```bash
node --test tests/analyze.test.cjs
```

This is a heuristic resume improvement tool, not an employer's ATS or a guarantee of hiring outcomes.
