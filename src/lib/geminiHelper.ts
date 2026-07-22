import { GoogleGenAI } from '@google/genai';

export interface ExamGenerationParams {
  examType: string;
  textbook: string;
  customFocusPrompt?: string;
  totalPoints?: number;
}

function getApiKey(): string {
  const metaEnv = (import.meta as any)?.env || {};
  const procEnv = (typeof process !== 'undefined' && process?.env) || {};
  return (
    metaEnv.VITE_GEMINI_API_KEY ||
    metaEnv.GEMINI_API_KEY ||
    procEnv.VITE_GEMINI_API_KEY ||
    procEnv.GEMINI_API_KEY ||
    ''
  );
}

export async function generateExamWithGemini(params: ExamGenerationParams) {
  // 1. Try server API route first
  try {
    const res = await fetch('/api/exam/generate', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(params)
    });

    const contentType = res.headers.get('content-type') || '';
    if (res.ok && contentType.includes('application/json')) {
      const data = await res.json();
      if (data.success && data.examData) {
        return data.examData;
      }
      throw new Error(data.message || 'Server API returned unsuccessful generation response.');
    } else {
      console.warn('Backend API endpoint returned non-JSON or error. Attempting direct client Gemini fallback...');
    }
  } catch (err: any) {
    console.warn('Backend server call failed, attempting client-side Gemini fallback:', err?.message);
  }

  // 2. Client-side fallback if API key is available
  const clientApiKey = getApiKey();

  if (!clientApiKey) {
    throw new Error(
      'Gemini API key is missing. On Vercel: Please add GEMINI_API_KEY or VITE_GEMINI_API_KEY in your Vercel Project Settings -> Environment Variables, then redeploy.'
    );
  }

  const ai = new GoogleGenAI({
    apiKey: clientApiKey,
    httpOptions: {
      headers: {
        'User-Agent': 'aistudio-build'
      }
    }
  });

  const { examType, textbook, customFocusPrompt, totalPoints = 100 } = params;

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
- Total Target Marks: ${totalPoints} points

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
  if (!text) throw new Error('No output received from Gemini');

  return JSON.parse(text);
}

export interface GradeWritingParams {
  prompt?: string;
  studentWriting: string;
  maxPoints?: number;
}

export async function gradeWritingWithGemini(params: GradeWritingParams) {
  // 1. Try server API route first
  try {
    const res = await fetch('/api/exam/grade-writing', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(params)
    });

    const contentType = res.headers.get('content-type') || '';
    if (res.ok && contentType.includes('application/json')) {
      const data = await res.json();
      if (data.success) {
        return data;
      }
      throw new Error(data.message || 'Writing evaluation API failed.');
    } else {
      console.warn('Backend grade-writing endpoint returned non-JSON. Fallback to client Gemini call...');
    }
  } catch (err: any) {
    console.warn('Backend server call failed, attempting client-side Gemini fallback:', err?.message);
  }

  // 2. Client-side fallback if API key is available
  const clientApiKey = getApiKey();

  if (!clientApiKey) {
    throw new Error(
      'Gemini API key missing. On Vercel: Add GEMINI_API_KEY or VITE_GEMINI_API_KEY in Vercel Project Settings -> Environment Variables, then redeploy.'
    );
  }

  const ai = new GoogleGenAI({
    apiKey: clientApiKey,
    httpOptions: {
      headers: {
        'User-Agent': 'aistudio-build'
      }
    }
  });

  const { prompt, studentWriting, maxPoints = 15 } = params;

  if (!studentWriting || !studentWriting.trim()) {
    return {
      score: 0,
      maxPoints,
      feedback: 'No writing response submitted by the student.',
      strengths: [],
      areasToImprove: ['Complete the writing prompt in 50-60 words']
    };
  }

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

  return JSON.parse(text);
}
