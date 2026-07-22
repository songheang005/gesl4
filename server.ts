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

      const prompt = `You are an expert EFL Exam Developer and Curriculum Specialist creating an official Paññāsāstra University of Cambodia (PUC-IFL) GESL 4 Exam.
Syllabus Scope:
- Connectivity Book 1b (Units 6-8.2: Food & Ordering, Places & Directions, Devices & Technology, Past Events & Vacations)
- Four Corners Book 1b (Review 1.3 & 2.1: Personalities & Comparatives, Shopping Clothes & Accessories, Health & Symptoms, Outdoor Trips, Superlatives & Too/Enough)

CRITICAL SCORING RULE:
"1 EXERCISE ITEM = 1 MARK (1 POINT)". Every individual exercise question MUST have "points": 1, except Section V Writing which is 1 task worth 15 marks.

Exam Specifications:
- Exam Type: ${examType || 'Midterm'} Exam
- Target Textbook Scope: ${textbook || 'Both Connectivity 1b and Four Corners 1b'}
- Custom Focus Prompt: ${customFocusPrompt || 'Follow exact PUC GESL 4 outline structure: Listening (10 marks), Vocabulary (A. Fill Blanks 10m, B. Context 5m, C. Matching 10m), Grammar (A. Present Continuous 10m, B. Pronouns 10m, C. Past Simple 10m, D. Superlatives 10m), Reading Comprehension (10m), and Writing (15m).'}
- Total Target Marks: ${totalPoints} points

Output MUST be a valid JSON matching this exact structure:
{
  "title": "PAÑÑĀSĀSTRA UNIVERSITY OF CAMBODIA - IFL",
  "subtitle": "GESL 4 ${examType?.toUpperCase() || 'MIDTERM'} EXAM (Units 6-8.2 Connectivity 1B & Four Corners 1B)",
  "readingPassage": {
    "title": "Reading Passage Title",
    "content": "A 120-160 word reading passage appropriate for GESL4 level containing target vocabulary (vacations, devices, personality, places) and grammar."
  },
  "listeningPassageTitle": "Listening Audio Script Title",
  "listeningScript": "A 6-8 line dialogue between 2 speakers featuring target structures.",
  "questions": [
    {
      "id": "q1",
      "category": "listening",
      "type": "multiple-choice",
      "sectionTitle": "SECTION I: LISTENING (10 marks)",
      "prompt": "1. Question prompt sentence...",
      "options": ["A) option1", "B) option2", "C) option3", "D) option4"],
      "correctAnswer": "B) option2",
      "points": 1,
      "explanation": "Clear answer explanation for teacher key.",
      "curriculumSource": "Connectivity 1b",
      "unitReference": "Unit 7: Electronics"
    }
  ]
}

Ensure the generated questions strictly follow the PUC GESL 4 Outline sections where 1 exercise item = 1 mark:
1) SECTION I: LISTENING (10 items, 1 mark each = 10 marks total)
2) SECTION II: VOCABULARY:
   - A. Fill in the Blanks (10 items, 1 mark each = 10 marks total, choose from word box: blonde, device, obsolete, upload, intonation, power strip, etc.)
   - B. Understanding from Context (5 items, 1 mark each = 5 marks total, circle option: e.g. habits (often/hardly ever), tempting (hard/easy))
   - C. Matching (1 item with 10 matching pairs = 10 marks total, e.g. best-seller, round-trip ticket, sore throat)
3) SECTION III: GRAMMAR:
   - A. Present Continuous Tense (10 items, 1 mark each = 10 marks total, e.g. My dad is cleaning (clean) the backyard)
   - B. Subject and Object Pronouns (10 items, 1 mark each = 10 marks total, e.g. When will him/her/me/you be ready?)
   - C. Past Simple Tense (10 items, 1 mark each = 10 marks total, e.g. Where did you have (you/have) breakfast?)
   - D. Superlatives & Too/Enough (10 items, 1 mark each = 10 marks total, e.g. Chinese is the most difficult; coffee is too hot to drink)
4) SECTION IV: READING COMPREHENSION (10 items based on reading passage, 1 mark each = 10 marks total)
5) SECTION V: WRITING (1 task, 15 marks total, ~50-60 words on mobile phone reliance, trip story, person admired, or place in Cambodia).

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
