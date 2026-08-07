import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';
import { createServer as createViteServer } from 'vite';
import { GoogleGenAI } from '@google/genai';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // Health check endpoint
  app.get('/api/health', (req, res) => {
    res.json({ status: 'ok', service: 'EFL Exam Generator Backend (PUC GESL4 Outline Compliant)' });
  });

  // AI Exam Generator Endpoint using Gemini 3.6 Flash
  app.post('/api/exam/generate', async (req, res) => {
    try {
      const apiKey = process.env.GEMINI_API_KEY;
      if (!apiKey) {
        return res.status(400).json({
          error: 'GEMINI_API_KEY_MISSING',
          message: 'Gemini API key is not configured. Please configure your API key in Settings > Secrets.'
        });
      }

      const { examType, textbook, customFocusPrompt, totalPoints = 100 } = req.body;

      const ai = new GoogleGenAI({
        apiKey,
        httpOptions: {
          headers: {
            'User-Agent': 'aistudio-build'
          }
        }
      });

      const isFinal = (examType || '').toLowerCase() === 'final';

      const prompt = `You are an expert EFL Exam Developer and Curriculum Specialist creating an official Paññāsāstra University of Cambodia (PUC-IFL) GESL 4 Exam.

EXCLUSION MANDATE: DO NOT include Section I Listening or Section V Writing. Generate ONLY Section I Vocabulary, Section II Grammar, and Section III Reading Comprehension.

${isFinal ? `OFFICIAL FINAL EXAM SYLLABUS SCOPE:
- Connectivity Book 1B (Units 8.3-10: Student's book, Grammar Expander, Writing Handbook, Soft Skills Booster)
- Four Corners Book 2B (Units 10-12: Core English)

OFFICIAL FINAL EXAM SECTIONS & SCORING (75 Marks Total):
1) SECTION I: VOCABULARY AND CONVERSATION (25 marks total):
   - A. Fill in the Blanks / Conversation (10 marks)
   - B. Matching: Jobs & Restaurant (5 marks)
   - C. Understanding from Context (5 marks)
   - D. "to" and "for" (5 marks)
2) SECTION II: GRAMMAR (40 marks total):
   - A. Be Going To / So, too, neither, either (10 marks)
   - B. Past & Present Obligation & Present Perfect (10 marks)
   - C. Would like + infinitive & Articles a/an/the (10 marks)
   - D. Could, Should, Have to & Infinitives of Purpose (10 marks)
3) SECTION III: READING COMPREHENSION (10 marks total - Read email/text and answer T (True), F (False), or NI (No Information))` : `OFFICIAL MIDTERM EXAM SYLLABUS SCOPE:
- Connectivity Book 1b (Units 6-8.2: Food & Ordering, Places & Directions, Devices & Technology, Past Events & Vacations)
- Four Corners Book 1b (Review 1.3 & 2.1: Personalities & Comparatives, Shopping Clothes & Accessories, Health & Symptoms, Outdoor Trips, Superlatives & Too/Enough)

OFFICIAL MIDTERM EXAM SECTIONS & SCORING (75 Marks Total):
1) SECTION I: VOCABULARY (25 marks total):
   - A. Fill in the Blanks (10 items = 10 marks)
   - B. Understanding from Context (5 items = 5 marks)
   - C. Matching (10 items = 10 marks)
2) SECTION II: GRAMMAR (40 marks total):
   - A. Present Continuous Tense (10 items = 10 marks)
   - B. Subject and Object Pronouns (10 items = 10 marks)
   - C. Past Simple Tense (10 items = 10 marks)
   - D. Superlatives & Too/Enough (10 items = 10 marks)
3) SECTION III: READING COMPREHENSION (10 marks total)`}

CRITICAL SCORING RULE:
"1 EXERCISE ITEM = 1 MARK (1 POINT)". Every individual question MUST have "points": 1.
DO NOT output any questions with category "listening" or "writing". Generate questions strictly for categories "vocabulary", "grammar", and "reading".

Exam Specifications:
- Exam Type: ${examType || 'Final'} Exam
- Target Textbook Scope: ${textbook || (isFinal ? 'Connectivity 1B Units 8.3-10 & Four Corners 2B Units 10-12' : 'Connectivity 1B Units 6-8.2 & Four Corners 1B')}
- Custom Focus Prompt: ${customFocusPrompt || 'Follow exact PUC GESL 4 official outline structure without Listening or Writing.'}
- Total Target Marks: 75 points

Output MUST be a valid JSON matching this exact structure:
{
  "title": "PAÑÑĀSĀSTRA UNIVERSITY OF CAMBODIA - IFL",
  "subtitle": "GESL 4 ${examType?.toUpperCase() || 'FINAL'} EXAM (${isFinal ? 'Units 8.3–10 Connectivity 1B & Units 10–12 Four Corners 2B' : 'Units 6-8.2 Connectivity 1B & Four Corners 1B'})",
  "readingPassage": {
    "title": "Reading Passage Title",
    "content": "A 120-160 word passage appropriate for GESL4 level."
  },
  "questions": [
    {
      "id": "q1",
      "category": "vocabulary",
      "type": "multiple-choice",
      "sectionTitle": "SECTION I: VOCABULARY (25 marks)",
      "prompt": "1. Question prompt sentence...",
      "options": ["a. option1", "b. option2", "c. option3", "d. option4"],
      "correctAnswer": "b. option2",
      "points": 1,
      "explanation": "Clear answer explanation for teacher key.",
      "curriculumSource": "${isFinal ? 'Four Corners 2B' : 'Connectivity 1b'}",
      "unitReference": "Unit Reference"
    }
  ]
}

Ensure all English sentences are grammatically pristine and clear for Cambodian EFL learners.`;

      const response = await ai.models.generateContent({
        model: 'gemini-3.6-flash',
        contents: prompt,
        config: {
          responseMimeType: 'application/json',
          temperature: 0.7,
        }
      });

      const responseText = response.text;
      if (!responseText) {
        throw new Error('No content returned from Gemini API.');
      }

      const generatedData = JSON.parse(responseText);
      return res.json({ success: true, examData: generatedData });

    } catch (err: any) {
      console.error('Error generating exam via Gemini:', err);
      return res.status(500).json({
        error: 'GENERATION_FAILED',
        message: err.message || 'Failed to generate custom exam with AI.'
      });
    }
  });

  // AI Writing Evaluation Endpoint
  app.post('/api/exam/grade-writing', async (req, res) => {
    try {
      const apiKey = process.env.GEMINI_API_KEY;
      if (!apiKey) {
        return res.status(400).json({
          error: 'GEMINI_API_KEY_MISSING',
          message: 'Gemini API key is missing. Please configure your API key in Settings.'
        });
      }

      const { prompt, studentWriting, maxPoints = 15 } = req.body;

      if (!studentWriting || !studentWriting.trim()) {
        return res.json({
          success: true,
          score: 0,
          maxPoints,
          feedback: 'No writing response submitted by the student.',
          strengths: [],
          areasToImprove: ['Complete the writing prompt in 50-60 words']
        });
      }

      const ai = new GoogleGenAI({
        apiKey,
        httpOptions: {
          headers: {
            'User-Agent': 'aistudio-build'
          }
        }
      });

      const gradePrompt = `You are a strict yet encouraging Paññāsāstra University of Cambodia (PUC-IFL) EFL Teacher grading a GESL 4 level student's short essay.

Writing Prompt: "${prompt || 'Write a short paragraph (~50-60 words)'}"
Student Response: "${studentWriting}"
Maximum Points: ${maxPoints}

Evaluation Criteria:
1. Topic Relevance & Task Completion (~50-60 words target): up to ${Math.round(maxPoints * 0.3)} pts
2. Grammar & Tense Accuracy (Simple Past, Present Continuous, Pronouns): up to ${Math.round(maxPoints * 0.35)} pts
3. Vocabulary Range & Word Choice (Connectivity 1B & Four Corners 1B vocabulary): up to ${Math.round(maxPoints * 0.2)} pts
4. Mechanics (Spelling, Punctuation, Capitalization): up to ${Math.round(maxPoints * 0.15)} pts

Output JSON ONLY matching this format:
{
  "score": <number between 0 and ${maxPoints}>,
  "maxPoints": ${maxPoints},
  "feedback": "<2-3 sentence constructive feedback for the student in polite English with Khmer summary line if helpful>",
  "strengths": ["<strength 1>", "<strength 2>"],
  "areasToImprove": ["<area 1>", "<area 2>"]
}`;

      const response = await ai.models.generateContent({
        model: 'gemini-3.6-flash',
        contents: gradePrompt,
        config: {
          responseMimeType: 'application/json',
          temperature: 0.3,
        }
      });

      const text = response.text;
      if (!text) throw new Error('No evaluation output received from Gemini');

      const evaluation = JSON.parse(text);
      return res.json({ success: true, ...evaluation });

    } catch (err: any) {
      console.error('Error evaluating writing via Gemini:', err);
      return res.status(500).json({
        error: 'EVALUATION_FAILED',
        message: err.message || 'Failed to evaluate writing response.'
      });
    }
  });

  // Vite middleware for dev or Static serving for production
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*all', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`GESL4 EFL Exam App running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
