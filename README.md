# AI Engineering Assessment Quiz

A responsive Next.js quiz application based on the uploaded **AI Engineer practice questions.pdf**. It is designed to deploy directly to Vercel.

## Included question bank

The uploaded PDF contains **210 questions** across seven sections:

| Topic | Questions |
|---|---:|
| Artificial Intelligence (AI) | 30 |
| RAG Pipeline | 30 |
| AI Agent Tools | 30 |
| LLM APIs | 30 |
| ML Flows | 30 |
| Python Programming | 30 |
| Machine Learning (ML) | 30 |
| **Total** | **210** |

**Source note:** The uploaded PDF contains questions 1–20 in its Machine Learning (ML) section even though the section heading says 30. I restored questions 21–30 using the topics and correct-answer key from the earlier 210-question practice bank. Their wording, distractor options, and explanations have been reconstructed for this app; the first 200 questions were extracted from the PDF.

## Features

- Select 10, 25, 50, 100, or all available questions
- Filter by any of the seven technical topics
- Timed or untimed assessments
- Practice mode with immediate feedback and explanations
- Exam mode with answers revealed in the final review
- Question navigation, answer tracking, and mark-for-review
- Automatic submission when the timer expires
- Score, accuracy, skipped answers, topic breakdown, and full answer review
- Responsive layout for mobile and desktop

## Run locally

Requirements: Node.js 18.17+ (Node.js 20 LTS recommended) and npm.

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Deploy to Vercel

### Option 1: GitHub import

1. Create a new GitHub repository, for example `ai-engineering-assessment-quiz`.
2. Extract this project ZIP and push the contents of the `ai-engineering-quiz` folder to the repository root.
3. In Vercel, choose **Add New → Project** and import the GitHub repository.
4. Keep the framework preset as **Next.js** and leave the build settings at their defaults.
5. Click **Deploy**. No environment variables are required.

### Option 2: Vercel CLI

```bash
npm install
npm install -g vercel
vercel
```

Follow the prompts. For the production deployment, run `vercel --prod`.

## Project structure

```text
ai-engineering-quiz/
├── app/
│   ├── globals.css
│   ├── layout.jsx
│   └── page.jsx
├── data/
│   └── questions.json
├── .gitignore
├── next.config.mjs
├── package.json
└── README.md
```

## Editing the questions

The question bank is stored in `data/questions.json`. Each item uses this structure:

```json
{
  "id": "1-1",
  "category": "Artificial Intelligence (AI)",
  "number": 1,
  "question": "Question text",
  "options": ["Option A", "Option B", "Option C", "Option D"],
  "answer": 1,
  "explanation": "Why the answer is correct."
}
```

The `answer` field is zero-based: `0` means A, `1` means B, `2` means C, and `3` means D.
