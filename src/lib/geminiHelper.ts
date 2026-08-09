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

  const { examType, textbook, customFocusPrompt, totalPoints = 75 } = params;

  const systemPrompt = `You are an expert EFL Curriculum Test Developer for Paññāsāstra University of Cambodia (PUC-IFL).

EXCLUSION MANDATE: DO NOT include Listening or Writing sections. Generate ONLY Section I Vocabulary, Section II Grammar, and Section III Reading Comprehension.

Create a complete official GESL 4 Final Exam covering:
- Connectivity Book 1B (Units 8.3-10: Student's book, Grammar Expander, Writing Handbook, Soft Skills Booster)
- Four Corners Book 2B (Units 10-12: Core English)

OFFICIAL FINAL EXAM SECTIONS & SCORING (75 Marks Total):
1) SECTION I: VOCABULARY AND CONVERSATION (25 marks total):
   - A. Fill in the Blanks / Conversation (10 marks)
   - B. Matching: Jobs & Restaurant (5 marks)
   - C. Understanding from Context (5 marks)
   - D. "to" and "for" prepositions (5 marks)
2) SECTION II: GRAMMAR (40 marks total):
   - A. Be Going To / So, too, neither, either (10 marks)
   - B. Past & Present Obligation & Present Perfect (10 marks)
   - C. Would like + infinitive & Articles a/an/the (10 marks)
   - D. Could, Should, Have to & Infinitives of Purpose (10 marks)
3) SECTION III: READING COMPREHENSION (10 marks total):
   - Read email/text and answer T (True), F (False), or NI (No Information)

CRITICAL SCORING RULE:
"1 EXERCISE ITEM = 1 MARK (1 POINT)". Every question MUST have "points": 1. Total = 75 marks.
DO NOT output any questions with category "listening" or "writing". Generate questions strictly for categories "vocabulary", "grammar", and "reading".

Exam Specifications:
- Exam Type: Final Exam
- Target Textbook Scope: Connectivity 1B Units 8.3-10 & Four Corners 2B Units 10-12
- Custom Focus Prompt: ${customFocusPrompt || 'Follow official PUC GESL 4 Final Exam outline structure without Listening or Writing.'}
- Total Target Marks: 75 points

Output MUST be a valid JSON matching this exact structure:
{
  "title": "PAÑÑĀSĀSTRA UNIVERSITY OF CAMBODIA - IFL",
  "subtitle": "GESL 4 FINAL EXAMINATION (Units 8.3–10 Connectivity 1B & Units 10–12 Four Corners 2B)",
  "readingPassage": {
    "title": "Email to Jimmy from Paul",
    "content": "Reading text content..."
  },
  "questions": [
    {
      "id": "q-1",
      "category": "vocabulary",
      "type": "fill-blank",
      "sectionTitle": "SECTION I: VOCABULARY (25 marks)",
      "prompt": "1. Question prompt sentence...",
      "options": ["a) option1", "b) option2", "c) option3", "d) option4"],
      "correctAnswer": "a) option1",
      "points": 1,
      "explanation": "Clear answer explanation for teacher key.",
      "curriculumSource": "Four Corners 2B",
      "unitReference": "Unit 10: Vocabulary"
    }
  ]
}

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
