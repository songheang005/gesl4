import React, { useState } from 'react';
import { Exam } from '../types';
import { Printer, Copy, Check, Eye, BookOpen, FileCheck, FileText, Volume2 } from 'lucide-react';

interface PaperExamViewProps {
  exam: Exam;
}

export const PaperExamView: React.FC<PaperExamViewProps> = ({ exam }) => {
  const [showTeacherKey, setShowTeacherKey] = useState(false);
  const [copied, setCopied] = useState(false);

  // Trigger Print dialog
  const handlePrint = () => {
    window.print();
  };

  // Copy plain text formatted for Microsoft Word / Docs
  const handleCopyToClipboard = () => {
    let text = `${exam.config.schoolName}\n`;
    text += `${exam.config.title}\n`;
    text += `Curriculum: ${exam.config.textbook}\n`;
    text += `Time Allowed: ${exam.config.durationMinutes} Minutes | Total Marks: ${exam.config.totalPoints}\n`;
    text += `Student Name: __________________________ Class/Section: ________ Date: ___________\n`;
    text += `--------------------------------------------------------------------------------\n\n`;

    if (exam.readingPassage) {
      text += `SECTION C: READING COMPREHENSION\n`;
      text += `Passage: ${exam.readingPassage.title}\n`;
      text += `${exam.readingPassage.content}\n\n`;
    }

    if (showTeacherKey && exam.listeningScript) {
      text += `TEACHER AUDIO SCRIPT (LISTENING):\n`;
      text += `${exam.listeningScript}\n\n`;
    }

    exam.questions.forEach((q, idx) => {
      text += `Question ${idx + 1} [${q.points} Points] (${q.category.toUpperCase()})\n`;
      text += `${q.prompt}\n`;
      if (q.options) {
        q.options.forEach((opt) => {
          text += `   ${opt}\n`;
        });
      }
      if (q.matchingPairs) {
        q.matchingPairs.forEach((m) => {
          text += `   [ ] ${m.left}  ----  ( ) ${m.right}\n`;
        });
      }
      if (showTeacherKey) {
        text += `   --> ANSWER: ${Array.isArray(q.correctAnswer) ? q.correctAnswer.join(', ') : q.correctAnswer}\n`;
        if (q.explanation) text += `   --> EXPLANATION: ${q.explanation}\n`;
      }
      text += `\n`;
    });

    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
      {/* Control Bar (Hidden on Print) */}
      <div className="bg-white rounded-2xl p-4 sm:p-5 border border-slate-200 shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-4 print:hidden">
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => setShowTeacherKey(false)}
            className={`px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition-all flex items-center gap-2 ${
              !showTeacherKey
                ? 'bg-indigo-600 text-white shadow-xs'
                : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
            }`}
          >
            <FileText className="w-4 h-4" />
            Student Worksheet (ក្រដាសសិស្ស)
          </button>

          <button
            type="button"
            onClick={() => setShowTeacherKey(true)}
            className={`px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition-all flex items-center gap-2 ${
              showTeacherKey
                ? 'bg-emerald-600 text-white shadow-xs'
                : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
            }`}
          >
            <FileCheck className="w-4 h-4" />
            Teacher Key & Script (កំណែគ្រូ)
          </button>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={handleCopyToClipboard}
            className="px-3.5 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs font-bold transition-all flex items-center gap-1.5"
          >
            {copied ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5 text-slate-600" />}
            {copied ? 'Copied to MS Word' : 'Copy Text'}
          </button>

          <button
            type="button"
            onClick={handlePrint}
            className="px-4 py-2 rounded-xl bg-amber-500 hover:bg-amber-600 text-slate-950 text-xs font-bold transition-all flex items-center gap-1.5 shadow-xs"
          >
            <Printer className="w-4 h-4" />
            Print / Save as PDF
          </button>
        </div>
      </div>

      {/* Printable Exam Paper Document */}
      <div className="bg-white rounded-2xl p-8 sm:p-12 border border-slate-300 shadow-md print:shadow-none print:border-none print:p-0 print:m-0 font-sans text-slate-900 leading-relaxed">
        
        {/* Paper Header */}
        <div className="border-b-2 border-slate-900 pb-6 mb-8 text-center space-y-2">
          <h1 className="text-xl sm:text-2xl font-black uppercase tracking-wider text-slate-950">
            {exam.config.schoolName}
          </h1>
          <h2 className="text-lg sm:text-xl font-bold text-indigo-900 uppercase">
            {exam.config.title}
          </h2>
          <p className="text-xs text-slate-600 font-semibold">
            {exam.config.subtitle} • Level: GESL4 ({exam.config.textbook})
          </p>

          {/* Teacher Key Banner if active */}
          {showTeacherKey && (
            <div className="bg-emerald-100 border border-emerald-400 text-emerald-900 font-bold px-4 py-1.5 rounded-lg text-xs inline-block my-2 print:hidden">
              🔑 TEACHER ANSWER KEY & AUDIOSCRIPT MODE
            </div>
          )}

          {/* Student Info Box */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-4 border-t border-slate-300 text-xs text-left">
            <div>
              <span className="font-bold block text-slate-700">Student Name:</span>
              <div className="border-b border-dotted border-slate-600 h-6"></div>
            </div>
            <div>
              <span className="font-bold block text-slate-700">Student ID / Class:</span>
              <div className="border-b border-dotted border-slate-600 h-6"></div>
            </div>
            <div>
              <span className="font-bold block text-slate-700">Date:</span>
              <div className="border-b border-dotted border-slate-600 h-6"></div>
            </div>
            <div className="bg-slate-100 p-2 rounded-lg border border-slate-300 text-center">
              <span className="font-bold text-slate-800 block text-[11px]">SCORE</span>
              <span className="font-black text-base text-slate-950">______ / {exam.config.totalPoints}</span>
            </div>
          </div>
        </div>

        {/* Instructions */}
        <div className="bg-slate-50 p-4 rounded-xl border border-slate-200 text-xs text-slate-700 mb-8 space-y-1">
          <p className="font-bold text-slate-900">GENERAL INSTRUCTIONS / ការណែនាំ:</p>
          <ul className="list-disc pl-5 space-y-0.5">
            <li>Time allowed: <strong>{exam.config.durationMinutes} Minutes</strong>. Answer all questions directly on this paper.</li>
            <li>Use blue or black pen. Write clearly in capital letters for multiple choices.</li>
            <li>Listening section will be read/played 2-3 times. Listen carefully before choosing answers.</li>
          </ul>
        </div>

        {/* TEACHER LISTENING SCRIPT (ONLY IN TEACHER KEY MODE) */}
        {showTeacherKey && exam.listeningScript && (
          <div className="mb-8 bg-amber-50 border-2 border-amber-300 p-6 rounded-2xl space-y-3">
            <h3 className="text-sm font-black text-amber-900 flex items-center gap-2">
              <Volume2 className="w-5 h-5 text-amber-700" />
              TEACHER LISTENING SCRIPT (Read Aloud 2–3 Times for Students):
            </h3>
            <p className="text-xs font-semibold text-amber-800">Title: {exam.listeningPassageTitle || 'Dialogue'}</p>
            <div className="bg-white p-4 rounded-xl border border-amber-200 text-xs text-slate-800 font-mono whitespace-pre-line leading-relaxed">
              {exam.listeningScript}
            </div>
          </div>
        )}

        {/* READING PASSAGE SECTION */}
        {exam.readingPassage && (
          <div className="mb-8 bg-slate-50/80 p-6 rounded-2xl border border-slate-200 space-y-3">
            <div className="flex items-center justify-between border-b border-slate-200 pb-2">
              <h3 className="text-sm font-black text-indigo-950 uppercase">
                READING PASSAGE
              </h3>
              <span className="text-xs text-slate-500 italic">
                Title: <strong>"{exam.readingPassage.title}"</strong>
              </span>
            </div>
            <p className="text-xs sm:text-sm text-slate-800 leading-relaxed whitespace-pre-line font-serif">
              {exam.readingPassage.content}
            </p>
          </div>
        )}

        {/* EXAM QUESTIONS LIST */}
        <div className="space-y-6">
          {exam.questions.map((q, idx) => {
            const isNewSection = idx === 0 || q.sectionTitle !== exam.questions[idx - 1].sectionTitle;
            const cleanPrompt = q.prompt ? q.prompt.replace(/^\d+[\.\)]\s*/, '') : '';

            return (
              <React.Fragment key={q.id}>
                {/* SECTION HEADER BANNER IN PAPER */}
                {isNewSection && (
                  <div className="mt-8 mb-4 pt-4 border-t-2 border-indigo-900 first:mt-0 first:pt-0 first:border-t-0 print:break-inside-avoid">
                    <div className="bg-indigo-900 text-white font-black px-4 py-2.5 rounded-xl text-xs sm:text-sm uppercase tracking-wide flex items-center justify-between shadow-xs print:bg-slate-900 print:text-white">
                      <span>{q.sectionTitle || 'EXAM SECTION'}</span>
                      <span className="text-[11px] font-semibold text-indigo-200 print:text-slate-300">PUC-IFL GESL 4</span>
                    </div>
                  </div>
                )}

                <div className="text-xs sm:text-sm space-y-2 border-b border-slate-200 pb-5 print:break-inside-avoid">
                  <div className="flex items-start justify-between gap-4">
                    <p className="font-bold text-slate-900 leading-snug">
                      <span className="text-indigo-950 font-black mr-1">{idx + 1}.</span> {cleanPrompt}
                    </p>
                    <span className="text-xs font-bold text-slate-600 bg-slate-100 px-2 py-0.5 rounded-md border border-slate-300 shrink-0 print:border-slate-400">
                      [{q.points} {q.points === 1 ? 'Mark' : 'Marks'}]
                    </span>
                  </div>

              {/* Multiple Choice Options */}
              {q.options && q.options.length > 0 && (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 pl-5 pt-1">
                  {q.options.map((opt, i) => {
                    const isCorrect = showTeacherKey && opt === q.correctAnswer;
                    return (
                      <div
                        key={i}
                        className={`p-2 rounded-lg border ${
                          isCorrect
                            ? 'bg-emerald-100 border-emerald-500 text-emerald-950 font-bold'
                            : 'border-slate-300 text-slate-800'
                        }`}
                      >
                        {opt} {isCorrect && '✓ (Correct Answer)'}
                      </div>
                    );
                  })}
                </div>
              )}

              {/* Matching Items */}
              {q.matchingPairs && (
                <div className="pl-5 pt-1 space-y-2">
                  <p className="text-xs text-slate-600 italic">
                    Draw lines or write the matching numbers:
                  </p>
                  <div className="grid grid-cols-2 gap-4 bg-slate-50 p-3 rounded-xl border border-slate-200">
                    <div className="space-y-2">
                      <span className="font-bold text-slate-800 underline block">Column A</span>
                      {q.matchingPairs.map((m, i) => (
                        <div key={i} className="font-semibold text-indigo-950">
                          {i + 1}. {m.left}
                        </div>
                      ))}
                    </div>
                    <div className="space-y-2">
                      <span className="font-bold text-slate-800 underline block">Column B</span>
                      {q.matchingPairs.map((m, i) => (
                        <div key={i} className="text-slate-700">
                          ({String.fromCharCode(65 + i)}) {m.right}
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {/* Fill in the Blanks / Reading Comprehension Answer Column for Students */}
              {(q.category === 'reading' || ((!q.options || q.options.length === 0) && !q.matchingPairs && q.category !== 'writing' && q.type !== 'writing')) && (
                <div className="pl-5 pt-2 space-y-2">
                  <div className="flex items-center gap-2">
                    <span className="font-bold text-xs text-slate-900 shrink-0">Answer (ចម្លើយ):</span>
                    <div className="border-b-2 border-slate-600 flex-1 h-6" />
                  </div>
                  <div className="border-b-2 border-slate-400 w-full h-6" />
                </div>
              )}

              {/* Writing Task Space */}
              {q.category === 'writing' && (
                <div className="pl-5 pt-2 space-y-2">
                  <p className="text-xs text-slate-500 italic">Write your paragraph response below (60–80 words):</p>
                  <div className="border border-slate-300 rounded-xl h-36 bg-slate-50/30 p-3" />
                </div>
              )}

              {/* Teacher Explanation in Key Mode */}
              {showTeacherKey && (
                <div className="mt-2 pl-5 p-2.5 bg-emerald-50 border-l-4 border-emerald-500 rounded-r-lg text-xs text-emerald-900 font-medium">
                  <strong>Answer Key:</strong> {Array.isArray(q.correctAnswer) ? q.correctAnswer.join(' | ') : q.correctAnswer}
                  {q.explanation && (
                    <span className="block text-emerald-800 mt-0.5">💡 {q.explanation}</span>
                  )}
                </div>
              )}
            </div>
              </React.Fragment>
            );
          })}
        </div>

        {/* Paper Footer */}
        <div className="mt-12 pt-6 border-t border-slate-300 text-center text-xs text-slate-500">
          *** END OF EXAMINATION PAPER — GOOD LUCK! ***
        </div>
      </div>
    </div>
  );
};
