import React, { useState } from 'react';
import { Exam, ExamType, Textbook, Question } from '../types';
import { PRESET_MIDTERM_EXAM, PRESET_FINAL_EXAM } from '../data/curriculumData';
import { Sparkles, RefreshCw, BookOpen, Clock, FileText, CheckCircle, Plus, Trash2, Edit3, AlertCircle } from 'lucide-react';

interface ExamGeneratorProps {
  currentExam: Exam;
  setCurrentExam: (exam: Exam) => void;
  onNavigateToPaper: () => void;
  onNavigateToInteractive: () => void;
}

export const ExamGenerator: React.FC<ExamGeneratorProps> = ({
  currentExam,
  setCurrentExam,
  onNavigateToPaper,
  onNavigateToInteractive
}) => {
  const [examType, setExamType] = useState<ExamType>(currentExam.config.examType);
  const [textbook, setTextbook] = useState<Textbook>(currentExam.config.textbook);
  const [schoolName, setSchoolName] = useState(currentExam.config.schoolName);
  const [durationMinutes, setDurationMinutes] = useState(currentExam.config.durationMinutes);
  const [aiCustomPrompt, setAiCustomPrompt] = useState('');
  const [isGeneratingAi, setIsGeneratingAi] = useState(false);
  const [aiError, setAiError] = useState<string | null>(null);
  const [activeQuestionTab, setActiveQuestionTab] = useState<'all' | 'vocabulary' | 'grammar' | 'reading' | 'listening' | 'writing'>('all');

  // Load Preset Midterm or Final
  const handleLoadPreset = (presetType: 'Midterm' | 'Final') => {
    if (presetType === 'Midterm') {
      setCurrentExam({
        ...PRESET_MIDTERM_EXAM,
        config: {
          ...PRESET_MIDTERM_EXAM.config,
          schoolName
        }
      });
      setExamType('Midterm');
    } else {
      setCurrentExam({
        ...PRESET_FINAL_EXAM,
        config: {
          ...PRESET_FINAL_EXAM.config,
          schoolName
        }
      });
      setExamType('Final');
    }
  };

  // Generate via Gemini AI Backend Endpoint
  const handleGenerateWithAi = async () => {
    setIsGeneratingAi(true);
    setAiError(null);

    try {
      const res = await fetch('/api/exam/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          examType,
          textbook,
          customFocusPrompt: aiCustomPrompt,
          totalPoints: currentExam.config.totalPoints || 40
        })
      });

      const data = await res.json();

      if (!res.ok || !data.success) {
        throw new Error(data.message || 'Failed to generate exam using Gemini AI.');
      }

      const generatedData = data.examData;

      // Calculate total points
      const questionsWithPoints: Question[] = (generatedData.questions || []).map((q: any, idx: number) => ({
        ...q,
        id: `ai-q-${idx + 1}`,
        points: q.points || (q.category === 'writing' ? 10 : 2)
      }));

      const totalCalculatedPoints = questionsWithPoints.reduce((acc, q) => acc + (q.points || 0), 0);

      const newExam: Exam = {
        id: `ai-exam-${Date.now()}`,
        config: {
          title: generatedData.title || `GESL4 ${examType.toUpperCase()} EXAMINATION`,
          subtitle: generatedData.subtitle || `English Test (${textbook})`,
          schoolName,
          examType,
          textbook,
          durationMinutes,
          passingScore: 60,
          totalPoints: totalCalculatedPoints,
          includeListening: true,
          includeReading: true,
          includeWriting: true,
          useAiGenerator: true
        },
        readingPassage: generatedData.readingPassage,
        listeningPassageTitle: generatedData.listeningPassageTitle,
        listeningScript: generatedData.listeningScript,
        questions: questionsWithPoints,
        createdAt: new Date().toISOString()
      };

      setCurrentExam(newExam);
    } catch (err: any) {
      console.error(err);
      setAiError(err.message || 'Error communicating with AI generator backend.');
    } finally {
      setIsGeneratingAi(false);
    }
  };

  // Remove question
  const handleDeleteQuestion = (questionId: string) => {
    const updatedQuestions = currentExam.questions.filter((q) => q.id !== questionId);
    const updatedTotalPoints = updatedQuestions.reduce((acc, q) => acc + q.points, 0);

    setCurrentExam({
      ...currentExam,
      config: {
        ...currentExam.config,
        totalPoints: updatedTotalPoints
      },
      questions: updatedQuestions
    });
  };

  // Filtered questions for preview
  const filteredQuestions = activeQuestionTab === 'all'
    ? currentExam.questions
    : currentExam.questions.filter((q) => q.category === activeQuestionTab);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      {/* Top Banner & Quick Actions */}
      <div className="bg-gradient-to-r from-slate-900 via-indigo-950 to-slate-900 text-white rounded-3xl p-6 sm:p-8 shadow-xl relative overflow-hidden">
        <div className="absolute right-0 top-0 translate-x-12 -translate-y-12 w-64 h-64 bg-indigo-500/10 rounded-full blur-3xl pointer-events-none" />

        <div className="relative z-10 space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-500/20 text-indigo-300 border border-indigo-500/30 text-xs font-semibold">
            <Sparkles className="w-3.5 h-3.5" />
            <span>GESL4 Exam Builder Engine</span>
          </div>

          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight">
            បង្កើតវិញ្ញាសារប្រឡង (Connectivity 1b & Four Corners 1b)
          </h2>
          <p className="text-slate-300 text-sm max-w-3xl leading-relaxed">
            ជ្រើសរើសទម្រង់ប្រឡងប្រចាំឆមាស (Midterm/Final Exam) ប្រើប្រាស់ Preset ផ្លូវការ ឬបង្កើតសំណួរថ្មីៗជាមួយ Gemini AI។ វិញ្ញាសារត្រូវបានរៀបចំត្រឹមត្រូវតាមកម្រិតសិក្សា GESL4 ជាមួយ Answer Key និង Listening Audio Script!
          </p>

          {/* Quick Preset Buttons */}
          <div className="pt-2 flex flex-wrap items-center gap-3">
            <span className="text-xs font-medium text-slate-400">Quick Presets:</span>
            <button
              type="button"
              onClick={() => handleLoadPreset('Midterm')}
              className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all shadow-sm ${
                currentExam.config.examType === 'Midterm'
                  ? 'bg-amber-400 text-slate-950 hover:bg-amber-300'
                  : 'bg-white/10 hover:bg-white/20 text-white'
              }`}
            >
              📘 Load Standard Midterm Exam (20 Items)
            </button>
            <button
              type="button"
              onClick={() => handleLoadPreset('Final')}
              className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all shadow-sm ${
                currentExam.config.examType === 'Final'
                  ? 'bg-amber-400 text-slate-950 hover:bg-amber-300'
                  : 'bg-white/10 hover:bg-white/20 text-white'
              }`}
            >
              📙 Load Standard Final Exam (25 Items)
            </button>
          </div>
        </div>
      </div>

      {/* Main Settings Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left Column: Exam Configuration Form */}
        <div className="lg:col-span-1 space-y-6">
          <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm space-y-5">
            <h3 className="text-base font-bold text-slate-900 border-b border-slate-100 pb-3 flex items-center gap-2">
              <BookOpen className="w-5 h-5 text-indigo-600" />
              1. Exam Configuration
            </h3>

            {/* School Name */}
            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-slate-700 block">
                School / Institution Name (ឈ្មោះសាលា/មជ្ឈមណ្ឌល):
              </label>
              <input
                type="text"
                value={schoolName}
                onChange={(e) => {
                  setSchoolName(e.target.value);
                  setCurrentExam({
                    ...currentExam,
                    config: { ...currentExam.config, schoolName: e.target.value }
                  });
                }}
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition-all"
                placeholder="E.g. CAMBODIAN EFL LANGUAGE CENTER"
              />
            </div>

            {/* Exam Type */}
            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-slate-700 block">
                Exam Type (ប្រភេទប្រឡង):
              </label>
              <div className="grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={() => setExamType('Midterm')}
                  className={`py-2 px-3 rounded-xl text-xs font-bold border transition-all ${
                    examType === 'Midterm'
                      ? 'bg-indigo-50 border-indigo-500 text-indigo-700 shadow-xs'
                      : 'border-slate-200 hover:bg-slate-50 text-slate-700'
                  }`}
                >
                  Midterm Exam (ពាក់កណ្តាលឆមាស)
                </button>
                <button
                  type="button"
                  onClick={() => setExamType('Final')}
                  className={`py-2 px-3 rounded-xl text-xs font-bold border transition-all ${
                    examType === 'Final'
                      ? 'bg-indigo-50 border-indigo-500 text-indigo-700 shadow-xs'
                      : 'border-slate-200 hover:bg-slate-50 text-slate-700'
                  }`}
                >
                  Final Exam (បញ្ចប់ឆមាស)
                </button>
              </div>
            </div>

            {/* Textbook Scope */}
            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-slate-700 block">
                Target Textbook Curriculum (សៀវភៅសិក្សា):
              </label>
              <select
                value={textbook}
                onChange={(e) => setTextbook(e.target.value as Textbook)}
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none bg-white"
              >
                <option value="Both (GESL4 Combined)">Both (Connectivity 1b & Four Corners 1b)</option>
                <option value="Connectivity 1b">Connectivity Book 1b Only</option>
                <option value="Four Corners 1b">Four Corners Book 1b Only</option>
              </select>
            </div>

            {/* Duration */}
            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-slate-700 block">
                Time Allowed (រយៈពេលប្រឡង - នាទី):
              </label>
              <div className="flex items-center gap-2">
                <Clock className="w-4 h-4 text-slate-400" />
                <input
                  type="number"
                  value={durationMinutes}
                  onChange={(e) => {
                    const mins = parseInt(e.target.value) || 60;
                    setDurationMinutes(mins);
                    setCurrentExam({
                      ...currentExam,
                      config: { ...currentExam.config, durationMinutes: mins }
                    });
                  }}
                  className="w-full px-3 py-2 rounded-xl border border-slate-300 text-sm focus:ring-2 focus:ring-indigo-500 outline-none"
                  min={15}
                  max={180}
                />
                <span className="text-xs text-slate-500 font-medium">Minutes</span>
              </div>
            </div>

            {/* AI Generator Trigger Box */}
            <div className="pt-3 border-t border-slate-100 space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-slate-900 flex items-center gap-1.5">
                  <Sparkles className="w-4 h-4 text-indigo-600" />
                  Gemini AI Exam Generator
                </span>
                <span className="text-[10px] bg-indigo-100 text-indigo-700 px-2 py-0.5 rounded-md font-semibold">
                  Smart AI
                </span>
              </div>

              <p className="text-xs text-slate-500">
                បញ្ចូលប្រធានបទពិសេស ឬរំលេចមេរៀន (ឧទាហរណ៍: "Focus on Past Simple verbs, Food ordering, and Town directions"):
              </p>

              <textarea
                value={aiCustomPrompt}
                onChange={(e) => setAiCustomPrompt(e.target.value)}
                placeholder="Optional: Enter custom topics or grammar focus to generate new tailored questions..."
                className="w-full p-3 rounded-xl border border-slate-200 text-xs focus:ring-2 focus:ring-indigo-500 outline-none h-20 resize-none"
              />

              {aiError && (
                <div className="p-3 bg-red-50 border border-red-200 rounded-xl text-xs text-red-700 flex items-start gap-2">
                  <AlertCircle className="w-4 h-4 text-red-500 shrink-0 mt-0.5" />
                  <div>
                    <strong>AI Generation Alert:</strong> {aiError}
                  </div>
                </div>
              )}

              <button
                type="button"
                onClick={handleGenerateWithAi}
                disabled={isGeneratingAi}
                className="w-full py-3 px-4 rounded-xl bg-indigo-600 hover:bg-indigo-700 disabled:bg-indigo-400 text-white font-bold text-xs sm:text-sm shadow-md transition-all flex items-center justify-center gap-2"
              >
                {isGeneratingAi ? (
                  <>
                    <RefreshCw className="w-4 h-4 animate-spin" />
                    Generating Fresh AI Exam...
                  </>
                ) : (
                  <>
                    <Sparkles className="w-4 h-4" />
                    Generate Custom Exam via Gemini
                  </>
                )}
              </button>
            </div>
          </div>
        </div>

        {/* Right Column: Active Exam Preview & Question Structure */}
        <div className="lg:col-span-2 space-y-6">
          <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-100 pb-4">
              <div>
                <h3 className="text-lg font-bold text-slate-900">
                  {currentExam.config.title}
                </h3>
                <p className="text-xs text-slate-500 mt-0.5">
                  {currentExam.config.subtitle} • Total Marks: <strong className="text-indigo-600">{currentExam.config.totalPoints} Points</strong>
                </p>
              </div>

              {/* Action buttons to jump directly to Paper or Interactive Mode */}
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={onNavigateToPaper}
                  className="px-3.5 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs font-bold transition-all flex items-center gap-1.5"
                >
                  <FileText className="w-3.5 h-3.5 text-slate-600" />
                  View Paper Mode
                </button>
                <button
                  type="button"
                  onClick={onNavigateToInteractive}
                  className="px-3.5 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold transition-all flex items-center gap-1.5 shadow-sm"
                >
                  Start Online Test
                </button>
              </div>
            </div>

            {/* Reading Passage & Listening Script Overview */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
              {currentExam.readingPassage && (
                <div className="bg-slate-50 rounded-xl p-4 border border-slate-200 space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-slate-800 flex items-center gap-1.5">
                      📖 Reading Passage
                    </span>
                    <span className="text-[10px] bg-slate-200 text-slate-700 px-1.5 py-0.5 rounded font-mono">
                      {currentExam.readingPassage.wordCount || 130} words
                    </span>
                  </div>
                  <h4 className="font-semibold text-indigo-700">"{currentExam.readingPassage.title}"</h4>
                  <p className="text-slate-600 line-clamp-3 italic">
                    {currentExam.readingPassage.content}
                  </p>
                </div>
              )}

              {currentExam.listeningScript && (
                <div className="bg-slate-50 rounded-xl p-4 border border-slate-200 space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-slate-800 flex items-center gap-1.5">
                      🎧 Listening Script (Teacher Audio)
                    </span>
                    <span className="text-[10px] bg-indigo-100 text-indigo-700 px-1.5 py-0.5 rounded font-mono">
                      Audio Included
                    </span>
                  </div>
                  <h4 className="font-semibold text-indigo-700">"{currentExam.listeningPassageTitle || 'Dialogue'}"</h4>
                  <p className="text-slate-600 line-clamp-3 italic whitespace-pre-line">
                    {currentExam.listeningScript}
                  </p>
                </div>
              )}
            </div>

            {/* Category Filter Tabs */}
            <div className="flex items-center gap-2 border-b border-slate-100 pb-2 overflow-x-auto scrollbar-none">
              <span className="text-xs font-semibold text-slate-500 mr-2 shrink-0">Filter Section:</span>
              {[
                { id: 'all', label: `All (${currentExam.questions.length})` },
                { id: 'vocabulary', label: `Vocabulary` },
                { id: 'grammar', label: `Grammar` },
                { id: 'reading', label: `Reading` },
                { id: 'listening', label: `Listening` },
                { id: 'writing', label: `Writing` }
              ].map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveQuestionTab(tab.id as any)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all whitespace-nowrap ${
                    activeQuestionTab === tab.id
                      ? 'bg-indigo-600 text-white'
                      : 'text-slate-600 hover:bg-slate-100'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            {/* Questions List */}
            <div className="space-y-4 max-h-[500px] overflow-y-auto pr-2">
              {filteredQuestions.length === 0 ? (
                <div className="p-8 text-center bg-slate-50 rounded-2xl border border-dashed border-slate-300 text-slate-500 text-xs">
                  No questions match this category.
                </div>
              ) : (
                filteredQuestions.map((q, idx) => (
                  <div
                    key={q.id}
                    className="p-4 rounded-xl border border-slate-200 bg-slate-50/50 hover:bg-slate-50 transition-all space-y-2"
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex items-center gap-2 flex-wrap">
                        <span className="w-6 h-6 rounded-lg bg-indigo-100 text-indigo-800 text-xs font-bold flex items-center justify-center shrink-0">
                          {idx + 1}
                        </span>
                        <span className="text-xs font-semibold text-slate-800">
                          {q.sectionTitle}
                        </span>
                        <span className="text-[10px] font-semibold px-2 py-0.5 rounded-md bg-slate-200 text-slate-700">
                          {q.category.toUpperCase()}
                        </span>
                        <span className="text-[10px] font-semibold px-2 py-0.5 rounded-md bg-indigo-50 text-indigo-700 border border-indigo-200">
                          {q.curriculumSource} ({q.unitReference})
                        </span>
                      </div>

                      <div className="flex items-center gap-2 shrink-0">
                        <span className="text-xs font-bold text-slate-700 bg-white px-2 py-1 rounded-md border border-slate-200">
                          {q.points} Pts
                        </span>
                        <button
                          type="button"
                          onClick={() => handleDeleteQuestion(q.id)}
                          className="p-1.5 rounded-lg text-slate-400 hover:text-red-600 hover:bg-red-50 transition-colors"
                          title="Delete Question"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>

                    <p className="text-sm font-medium text-slate-900 pl-8">
                      {q.prompt}
                    </p>

                    {q.options && q.options.length > 0 && (
                      <div className="grid grid-cols-2 gap-2 pl-8 pt-1">
                        {q.options.map((opt, i) => (
                          <div
                            key={i}
                            className={`text-xs p-2 rounded-lg border ${
                              opt === q.correctAnswer
                                ? 'bg-emerald-50 border-emerald-300 text-emerald-900 font-semibold'
                                : 'bg-white border-slate-200 text-slate-600'
                            }`}
                          >
                            {opt}
                          </div>
                        ))}
                      </div>
                    )}

                    {q.matchingPairs && (
                      <div className="pl-8 pt-1 space-y-1">
                        {q.matchingPairs.map((pair) => (
                          <div key={pair.id} className="text-xs bg-white p-2 rounded-lg border border-slate-200 flex items-center justify-between">
                            <span className="font-semibold text-indigo-900">{pair.left}</span>
                            <span className="text-slate-400">➔</span>
                            <span className="text-slate-700 italic">{pair.right}</span>
                          </div>
                        ))}
                      </div>
                    )}

                    {q.explanation && (
                      <p className="text-xs text-slate-500 pl-8 pt-1 italic">
                        💡 Key Explanation: {q.explanation}
                      </p>
                    )}
                  </div>
                ))
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
