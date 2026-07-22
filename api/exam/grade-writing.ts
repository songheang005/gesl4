import { GoogleGenAI } from '@google/genai';

export default async function handler(req: any, res: any) {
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
        message: 'GEMINI_API_KEY environment variable is missing on Vercel. Please configure GEMINI_API_KEY or VITE_GEMINI_API_KEY in Vercel Project Settings.'
      });
    }

    const { prompt, studentWriting, maxPoints = 15 } = req.body || {};

    if (!studentWriting || !studentWriting.trim()) {
      return res.status(200).json({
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
    return res.status(200).json({ success: true, ...evaluation });

  } catch (err: any) {
    console.error('Error evaluating writing via Vercel Gemini:', err);
    return res.status(500).json({
      error: 'EVALUATION_FAILED',
      message: err.message || 'Failed to evaluate writing response.'
    });
  }
}
