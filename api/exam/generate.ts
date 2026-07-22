import { GoogleGenAI } from '@google/genai';

export default async function handler(req: any, res: any) {
  // Support CORS for Vercel
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

  if (req.method === 'OPTIONS') {
    return res.status(200).end();
  }

  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method Not Allowed' });
  }

  try {
    const apiKey = process.env.GEMINI_API_KEY || process.env.VITE_GEMINI_API_KEY;
    if (!apiKey) {
      return res.status(400).json({
        error: 'GEMINI_API_KEY_MISSING',
        message: 'GEMINI_API_KEY environment variable is missing on Vercel. Please configure GEMINI_API_KEY or VITE_GEMINI_API_KEY in your Vercel Project Settings.'
      });
    }

    const { examType, textbook, customFocusPrompt, totalPoints } = req.body || {};

    const ai = new GoogleGenAI({
      apiKey,
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build'
        }
      }
    });

    const systemPrompt = `You are an expert EFL Curriculum Test Developer for Paññāsāstra University of Cambodia (PUC-IFL).
Create a complete GESL 4 ${examType || 'Midterm'} Exam covering:
- Connectivity Book 1b (Units 6-8.2: Food & Ordering, Places & Directions, Devices & Technology, Past Events & Vacations)
- Four Corners Book 1b (Review 1.3 & 2.1: Personalities & Comparatives, Shopping Clothes & Accessories, Health & Symptoms, Outdoor Trips, Superlatives & Too/Enough)

CRITICAL SCORING RULE:
"1 EXERCISE ITEM = 1 MARK (1 POINT)". Every individual exercise question MUST have "points": 1, except Section V Writing which is 1 task worth 15 marks.

Exam Specifications:
- Exam Type: ${examType || 'Midterm'} Exam
- Target Textbook Scope: ${textbook || 'Both Connectivity 1b and Four Corners 1b'}
- Custom Focus Prompt: ${customFocusPrompt || 'Follow exact PUC GESL 4 outline structure: Listening (10 marks), Vocabulary (A. Fill Blanks 10m, B. Context 5m, C. Matching 10m), Grammar (A. Present Continuous 10m, B. Pronouns 10m, C. Past Simple 10m, D. Superlatives 10m), Reading Comprehension (10m), and Writing (15m).'}
- Total Target Marks: ${totalPoints || 100} points

Output MUST be a valid JSON matching this exact structure:
{
  "title": "PAÑÑĀSĀSTRA UNIVERSITY OF CAMBODIA - IFL",
  "subtitle": "GESL 4 ${examType || 'Midterm'} Examination",
  "readingPassage": {
    "title": "Passage Title",
    "content": "Reading text content..."
  },
  "listeningPassageTitle": "Listening Title",
  "listeningScript": "Full teacher listening script...",
  "questions": [
    {
      "id": "q-1",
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
      contents: systemPrompt,
      config: {
        responseMimeType: 'application/json',
        temperature: 0.3,
      }
    });

    const text = response.text;
    if (!text) throw new Error('No generated output received from Gemini');

    const examData = JSON.parse(text);
    return res.status(200).json({ success: true, examData });

  } catch (err: any) {
    console.error('Error generating exam via Vercel Gemini Serverless function:', err);
    return res.status(500).json({
      error: 'GENERATION_FAILED',
      message: err.message || 'Failed to generate exam using Gemini.'
    });
  }
}
