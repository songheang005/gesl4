import React, { useState, useEffect } from 'react';
import { Exam, StudentSubmission, Question } from '../types';
import { ListeningAudioPlayer } from './ListeningAudioPlayer';
import { Clock, CheckCircle2, AlertCircle, Award, RotateCcw, Send, HelpCircle, FileEdit } from 'lucide-react';

interface InteractiveTestViewProps {
  exam: Exam;
  onSaveSubmission: (submission: StudentSubmission) => void;
  onNavigateToGrading: () => void;
}

export const InteractiveTestView: React.FC<InteractiveTestViewProps> = ({
  exam,
  onSaveSubmission,
  onNavigateToGrading
}) => {
  const [studentName, setStudentName] = useState('');
  const [studentId, setStudentId] = useState('');
  const [className, setClassName] = useState('GESL4 - Class A');
  const [isTestStarted, setIsTestStarted] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  // Student answers state: questionId -> answer value
  const [answers, setAnswers] = useState<Record<string, any>>({});

  // Timer state
  const [secondsRemaining, setSecondsRemaining] = useState(exam.config.durationMinutes * 60);
  const [timeSpent, setTimeSpent] = useState(0);

  // Current submission result after submit
  const [currentResult, setCurrentResult] = useState<StudentSubmission | null>(null);

  useEffect(() => {
    let timer: any;
    if (isTestStarted && !isSubmitted && secondsRemaining > 0) {
      timer = setInterval(() => {
        setSecondsRemaining((prev) => prev - 1);
        setTimeSpent((prev) => prev + 1);
      }, 1000);
    } else if (secondsRemaining <= 0 && isTestStarted && !isSubmitted) {
      handleSubmitExam();
    }
    return () => clearInterval(timer);
  }, [isTestStarted, isSubmitted, secondsRemaining]);

  const handleStartExam = () => {
    if (!studentName.trim()) {
      alert('Please enter Student Name before starting the test.');
      return;
    }
    setIsTestStarted(true);
  };

  const handleSelectAnswer = (questionId: string, value: any) => {
    setAnswers((prev) => ({
      ...prev,
      [questionId]: value
    }));
  };

  const handleSubmitExam = () => {
    if (!isSubmitted) {
      // Calculate Auto-Score for objective questions
      let autoScore = 0;
      let maxAutoScore = 0;
      let maxManualScore = 0;

      exam.questions.forEach((q) => {
        if (q.category === 'writing' || q.type === 'writing') {
          maxManualScore += q.points;
        } else {
          maxAutoScore += q.points;
          const studentAns = answers[q.id];

          if (studentAns !== undefined && studentAns !== null) {
            if (q.type === 'matching' && Array.isArray(q.correctAnswer)) {
              // Matching score check
              const studentMatches = typeof studentAns === 'object' ? studentAns : {};
              let matchedCount = 0;
              q.matchingPairs?.forEach((pair) => {
                if (studentMatches[pair.left] === pair.right) {
                  matchedCount++;
                }
              });
              if (q.matchingPairs && q.matchingPairs.length > 0) {
                const fraction = matchedCount / q.matchingPairs.length;
                autoScore += Math.round(fraction * q.points);
              }
            } else if (typeof q.correctAnswer === 'string') {
              const cleanCorrect = q.correctAnswer.trim().toLowerCase();
              const cleanStudent = String(studentAns || '').trim().toLowerCase();
              if (cleanStudent.length > 0 && (cleanStudent === cleanCorrect || cleanCorrect.includes(cleanStudent) || cleanStudent.includes(cleanCorrect))) {
                autoScore += q.points;
              }
            }
          }
        }
      });

      const totalScore = autoScore;
      const totalMaxScore = maxAutoScore + maxManualScore;
      const percentage = Math.round((totalScore / totalMaxScore) * 100);

      let gradeLetter = 'F';
      if (percentage >= 90) gradeLetter = 'A';
      else if (percentage >= 80) gradeLetter = 'B';
      else if (percentage >= 70) gradeLetter = 'C';
      else if (percentage >= 60) gradeLetter = 'D';

      const newSubmission: StudentSubmission = {
        id: `sub-${Date.now()}`,
        examId: exam.id,
        studentName,
        studentId: studentId || 'N/A',
        className,
        submittedAt: new Date().toLocaleString(),
        answers,
        autoScore,
        maxAutoScore,
        manualScore: 0,
        maxManualScore,
        totalScore,
        totalMaxScore,
        percentage,
        gradeLetter,
        teacherFeedback: {},
        timeSpentSeconds: timeSpent,
        isFullyGraded: maxManualScore === 0
      };

      setCurrentResult(newSubmission);
      onSaveSubmission(newSubmission);
      setIsSubmitted(true);
    }
  };

  const formatTime = (totalSecs: number) => {
    const mins = Math.floor(totalSecs / 60);
    const secs = totalSecs % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  // Calculate Answered Questions & Visual Progress
  const totalQuestions = exam.questions.length;
  const answeredQuestionsCount = exam.questions.filter((q) => {
    const studentAns = answers[q.id];
    if (studentAns === undefined || studentAns === null) return false;
    if (q.type === 'matching') {
      if (typeof studentAns === 'object') {
        return Object.keys(studentAns).length > 0;
      }
      return false;
    }
    return String(studentAns).trim().length > 0;
  }).length;
  const progressPercent = totalQuestions > 0 ? Math.round((answeredQuestionsCount / totalQuestions) * 100) : 0;

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      {/* 1. START TEST MODAL / FORM */}
      {!isTestStarted && !isSubmitted && (
        <div className="bg-white rounded-3xl p-8 border border-slate-200 shadow-xl max-w-2xl mx-auto space-y-6">
          <div className="text-center space-y-2">
            <div className="w-16 h-16 bg-indigo-100 text-indigo-600 rounded-2xl flex items-center justify-center mx-auto text-2xl shadow-inner">
              📝
            </div>
            <h2 className="text-2xl font-bold text-slate-900">{exam.config.title}</h2>
            <p className="text-xs text-slate-500 font-medium">
              {exam.config.subtitle} • Time Limit: {exam.config.durationMinutes} Mins • Total Questions: {totalQuestions}
            </p>
          </div>

          <div className="space-y-4 pt-2">
            <div>
              <label className="text-xs font-bold text-slate-700 block mb-1">
                Student Full Name (ឈ្មោះពេញសិស្ស) *:
              </label>
              <input
                type="text"
                value={studentName}
                onChange={(e) => setStudentName(e.target.value)}
                placeholder="E.g. Chan Sokha"
                className="w-full px-4 py-3 rounded-xl border border-slate-300 text-sm focus:ring-2 focus:ring-indigo-500 outline-none"
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="text-xs font-bold text-slate-700 block mb-1">
                  Student ID (អត្តលេខ):
                </label>
                <input
                  type="text"
                  value={studentId}
                  onChange={(e) => setStudentId(e.target.value)}
                  placeholder="E.g. GESL4-082"
                  className="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-sm focus:ring-2 focus:ring-indigo-500 outline-none"
                />
              </div>

              <div>
                <label className="text-xs font-bold text-slate-700 block mb-1">
                  Class / Section (ថ្នាក់រៀន):
                </label>
                <input
                  type="text"
                  value={className}
                  onChange={(e) => setClassName(e.target.value)}
                  placeholder="E.g. GESL4 - Class A"
                  className="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-sm focus:ring-2 focus:ring-indigo-500 outline-none"
                />
              </div>
            </div>

            <div className="bg-slate-50 p-4 rounded-xl border border-slate-200 text-xs text-slate-600 space-y-1">
              <p className="font-bold text-slate-800">📌 Test Guidelines:</p>
              <ul className="list-disc pl-4 space-y-0.5">
                <li>Make sure your device audio is turned on if listening questions are included.</li>
                <li>Multiple choice questions are auto-graded immediately upon submission.</li>
                <li>Track your answered questions via the live visual progress bar at the top of the test.</li>
              </ul>
            </div>

            <button
              type="button"
              onClick={handleStartExam}
              className="w-full py-3.5 px-6 rounded-2xl bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-base shadow-lg transition-all"
            >
              🚀 Start Interactive Exam Now
            </button>
          </div>
        </div>
      )}

      {/* 2. LIVE TEST TAKING VIEW */}
      {isTestStarted && !isSubmitted && (
        <div className="space-y-6">
          {/* Top Sticky Header with Timer & Visual Progress */}
          <div className="bg-slate-900 text-white p-4 sm:p-5 rounded-2xl shadow-xl sticky top-20 z-30 space-y-3 border border-slate-800">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div>
                <span className="text-xs text-indigo-300 font-semibold uppercase tracking-wider block">
                  {studentName} • {className}
                </span>
                <h3 className="text-base font-bold text-white">{exam.config.title}</h3>
              </div>

              <div className="flex flex-wrap items-center gap-3">
                {/* Visual Progress Badge */}
                <div className="flex items-center gap-2 bg-slate-800 px-3.5 py-1.5 rounded-xl border border-slate-700 text-xs">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                  <span className="text-slate-300 font-medium">
                    Answered: <strong className="text-white font-mono">{answeredQuestionsCount}</strong> / <span className="font-mono">{totalQuestions}</span>
                  </span>
                  <span className="bg-indigo-900/80 text-indigo-300 text-[11px] font-bold px-2 py-0.5 rounded-md border border-indigo-700/50">
                    {progressPercent}%
                  </span>
                </div>

                {/* Timer Badge */}
                <div className="flex items-center gap-2 bg-slate-800 px-3.5 py-1.5 rounded-xl border border-slate-700">
                  <Clock className="w-4 h-4 text-amber-400 animate-spin" />
                  <span className="font-mono font-bold text-sm text-amber-300">
                    {formatTime(secondsRemaining)}
                  </span>
                </div>

                <button
                  type="button"
                  onClick={handleSubmitExam}
                  className="px-5 py-2 rounded-xl bg-emerald-500 hover:bg-emerald-600 text-slate-950 font-bold text-xs sm:text-sm shadow-md transition-all flex items-center gap-2 shrink-0"
                >
                  <Send className="w-4 h-4" />
                  Submit Exam
                </button>
              </div>
            </div>

            {/* Visual Progress Bar */}
            <div className="space-y-1">
              <div className="flex items-center justify-between text-[11px] text-slate-400 font-medium">
                <span>Test Progress Indicator</span>
                <span>{answeredQuestionsCount} of {totalQuestions} questions completed</span>
              </div>
              <div className="w-full bg-slate-800 h-2.5 rounded-full overflow-hidden border border-slate-700/60 p-0.5">
                <div
                  className="bg-gradient-to-r from-indigo-500 via-indigo-400 to-emerald-400 h-full rounded-full transition-all duration-300 ease-out shadow-xs"
                  style={{ width: `${progressPercent}%` }}
                />
              </div>
            </div>
          </div>


          {/* LISTENING AUDIO PLAYER SECTION */}
          {exam.listeningScript && (
            <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-3">
              <h3 className="text-sm font-bold text-slate-900 flex items-center gap-2">
                🎧 LISTENING SECTION
              </h3>
              <p className="text-xs text-slate-500">
                Click Play below to listen to the dialogue before answering the listening questions.
              </p>
              <ListeningAudioPlayer
                script={exam.listeningScript}
                title={exam.listeningPassageTitle || 'Dialogue Track'}
                maxPlays={3}
              />
            </div>
          )}

          {/* READING PASSAGE SECTION */}
          {exam.readingPassage && (
            <div className="bg-slate-50 p-6 rounded-2xl border border-slate-200 space-y-3">
              <h3 className="text-sm font-bold text-indigo-950">
                📖 READING PASSAGE: "{exam.readingPassage.title}"
              </h3>
              <p className="text-xs sm:text-sm text-slate-800 leading-relaxed font-serif whitespace-pre-line bg-white p-4 rounded-xl border border-slate-200">
                {exam.readingPassage.content}
              </p>
            </div>
          )}

          {/* QUESTIONS LIST */}
          <div className="space-y-6">
            {exam.questions.map((q, idx) => {
              const isNewSection = idx === 0 || q.sectionTitle !== exam.questions[idx - 1].sectionTitle;
              const cleanPrompt = q.prompt ? q.prompt.replace(/^\d+[\.\)]\s*/, '') : '';

              return (
                <React.Fragment key={q.id}>
                  {/* SECTION HEADER BANNER */}
                  {isNewSection && (
                    <div className="mt-8 mb-4 pt-2 first:mt-0">
                      <div className="bg-gradient-to-r from-indigo-900 to-indigo-800 text-white font-black px-5 py-3 rounded-2xl text-xs sm:text-sm uppercase tracking-wide flex items-center justify-between shadow-xs">
                        <span>{q.sectionTitle || 'EXAM SECTION'}</span>
                        <span className="text-xs font-semibold text-indigo-200">Interactive Online Test</span>
                      </div>
                    </div>
                  )}

                  <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-xs space-y-4">
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex items-center gap-2">
                        <span className="w-7 h-7 rounded-xl bg-indigo-600 text-white font-bold text-xs flex items-center justify-center shrink-0 shadow-2xs">
                          {idx + 1}
                        </span>
                        <span className="text-xs font-bold text-slate-700 bg-slate-100 px-2.5 py-1 rounded-lg">
                          {q.sectionTitle}
                        </span>
                      </div>

                      <span className="text-xs font-bold px-2.5 py-1 rounded-md bg-indigo-50 text-indigo-700 border border-indigo-200">
                        {q.points} {q.points === 1 ? 'Point' : 'Points'}
                      </span>
                    </div>

                    <p className="text-sm font-semibold text-slate-900 leading-relaxed">
                      {cleanPrompt}
                    </p>

                {/* Multiple Choice Render */}
                {q.options && q.options.length > 0 && (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-2">
                    {q.options.map((opt, i) => {
                      const isSelected = answers[q.id] === opt;
                      return (
                        <button
                          key={i}
                          type="button"
                          onClick={() => handleSelectAnswer(q.id, opt)}
                          className={`p-3 rounded-xl border text-left text-xs sm:text-sm font-medium transition-all ${
                            isSelected
                              ? 'bg-indigo-600 border-indigo-600 text-white shadow-xs'
                              : 'bg-slate-50/50 hover:bg-slate-100 border-slate-200 text-slate-800'
                          }`}
                        >
                          {opt}
                        </button>
                      );
                    })}
                  </div>
                )}

                {/* Fill in the Blanks / Reading Comprehension Sentence Input Render */}
                {(!q.options || q.options.length === 0) && !q.matchingPairs && q.category !== 'writing' && q.type !== 'writing' && (
                  <div className="pt-2 space-y-1.5">
                    <label className="text-xs font-bold text-slate-700 block">
                      {q.category === 'reading' ? 'Answer in a complete sentence (សរសេរចម្លើយជាប្រយោគពេញលេញ):' : 'Your Answer (ចម្លើយ):'}
                    </label>
                    <input
                      type="text"
                      value={answers[q.id] || ''}
                      onChange={(e) => handleSelectAnswer(q.id, e.target.value)}
                      placeholder={q.category === 'reading' ? 'E.g. Peter is waiting for Lalita at the cafeteria...' : 'Type your answer here...'}
                      className="w-full px-4 py-3 rounded-xl border border-slate-300 text-sm focus:ring-2 focus:ring-indigo-500 outline-none shadow-2xs"
                    />
                  </div>
                )}

                {/* Matching Pairs Render */}
                {q.matchingPairs && (
                  <div className="space-y-3 pt-2">
                    <p className="text-xs text-slate-500 font-medium">Select matching pair for each item:</p>
                    {q.matchingPairs.map((pair) => {
                      const currentMatches = answers[q.id] || {};
                      return (
                        <div key={pair.id} className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 p-3 bg-slate-50 rounded-xl border border-slate-200 text-xs">
                          <span className="font-bold text-indigo-900 sm:w-1/2">{pair.left}</span>
                          <select
                            value={currentMatches[pair.left] || ''}
                            onChange={(e) => {
                              const updatedMatches = { ...currentMatches, [pair.left]: e.target.value };
                              handleSelectAnswer(q.id, updatedMatches);
                            }}
                            className="px-3 py-2 rounded-lg border border-slate-300 bg-white text-xs outline-none focus:ring-2 focus:ring-indigo-500 sm:w-1/2"
                          >
                            <option value="">-- Choose Match --</option>
                            {q.matchingPairs?.map((m) => (
                              <option key={m.id} value={m.right}>{m.right}</option>
                            ))}
                          </select>
                        </div>
                      );
                    })}
                  </div>
                )}

                {/* Writing Task Render */}
                {q.category === 'writing' && (
                  <div className="pt-2 space-y-2">
                    <textarea
                      value={answers[q.id] || ''}
                      onChange={(e) => handleSelectAnswer(q.id, e.target.value)}
                      placeholder="Type your writing task response here (60–80 words)..."
                      className="w-full p-4 rounded-xl border border-slate-300 text-sm focus:ring-2 focus:ring-indigo-500 outline-none h-36 resize-y"
                    />
                    <div className="flex justify-between text-xs text-slate-500">
                      <span>Target word count: 60–80 words</span>
                      <span>Word Count: <strong>{(answers[q.id] || '').trim().split(/\s+/).filter(Boolean).length}</strong> words</span>
                    </div>
                  </div>
                )}
              </div>
                </React.Fragment>
              );
            })}
          </div>

          {/* Bottom Submit Trigger */}
          <div className="text-center pt-6">
            <button
              type="button"
              onClick={handleSubmitExam}
              className="py-4 px-10 rounded-2xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-lg shadow-xl transition-all"
            >
              ✅ Complete & Submit Examination
            </button>
          </div>
        </div>
      )}

      {/* 3. POST-SUBMIT RESULTS & ANSWER ANALYSIS */}
      {isSubmitted && currentResult && (
        <div className="space-y-8">
          {/* Score Header Card */}
          <div className="bg-gradient-to-r from-slate-900 via-indigo-950 to-slate-900 text-white rounded-3xl p-8 shadow-xl text-center space-y-6">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 text-xs font-semibold">
              <CheckCircle2 className="w-4 h-4" /> Exam Submitted Successfully
            </div>

            <div className="space-y-2">
              <h2 className="text-3xl font-bold">{studentName}'s Test Results</h2>
              <p className="text-xs text-slate-300">
                {exam.config.title} • Submitted at {currentResult.submittedAt}
              </p>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 max-w-2xl mx-auto text-slate-900">
              <div className="bg-white p-4 rounded-2xl shadow-sm text-center">
                <span className="text-[10px] font-bold text-slate-500 block">AUTO SCORE</span>
                <span className="text-2xl font-black text-indigo-600">
                  {currentResult.autoScore} / {currentResult.maxAutoScore}
                </span>
              </div>

              <div className="bg-white p-4 rounded-2xl shadow-sm text-center">
                <span className="text-[10px] font-bold text-slate-500 block">PERCENTAGE</span>
                <span className="text-2xl font-black text-emerald-600">
                  {currentResult.percentage}%
                </span>
              </div>

              <div className="bg-white p-4 rounded-2xl shadow-sm text-center">
                <span className="text-[10px] font-bold text-slate-500 block">GRADE</span>
                <span className="text-2xl font-black text-amber-500">
                  {currentResult.gradeLetter}
                </span>
              </div>

              <div className="bg-white p-4 rounded-2xl shadow-sm text-center">
                <span className="text-[10px] font-bold text-slate-500 block">WRITING STATUS</span>
                <span className="text-xs font-bold text-slate-700 mt-1.5 block">
                  {currentResult.maxManualScore > 0 ? 'Pending Teacher' : 'Graded'}
                </span>
              </div>
            </div>

            {currentResult.maxManualScore > 0 && (
              <p className="text-xs text-amber-300 bg-amber-950/40 p-3 rounded-xl border border-amber-500/30 inline-block">
                📝 Note: Writing response is submitted for manual teacher evaluation in the Teacher Grading Panel.
              </p>
            )}

            <div className="pt-2 flex justify-center gap-3">
              <button
                type="button"
                onClick={onNavigateToGrading}
                className="px-5 py-2.5 rounded-xl bg-amber-400 hover:bg-amber-500 text-slate-950 font-bold text-xs sm:text-sm shadow-md transition-all"
              >
                Go to Teacher Grading Panel ➔
              </button>
            </div>
          </div>

          {/* DETAILED ANSWER ANALYSIS */}
          <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm space-y-6">
            <h3 className="text-base font-bold text-slate-900 border-b border-slate-100 pb-3">
              🔍 Question-by-Question Answer Analysis (ការវិភាគចម្លើយ)
            </h3>

            <div className="space-y-4">
              {exam.questions.map((q, idx) => {
                const studentAns = answers[q.id];
                const isWriting = q.category === 'writing';

                let isCorrect = false;
                if (!isWriting && studentAns !== undefined) {
                  if (typeof q.correctAnswer === 'string') {
                    isCorrect = String(studentAns).trim().toLowerCase() === q.correctAnswer.trim().toLowerCase();
                  }
                }

                return (
                  <div
                    key={q.id}
                    className={`p-4 rounded-xl border space-y-2 ${
                      isWriting
                        ? 'bg-amber-50/50 border-amber-200'
                        : isCorrect
                        ? 'bg-emerald-50/50 border-emerald-200'
                        : 'bg-red-50/50 border-red-200'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-xs font-bold text-slate-800">
                        {idx + 1}. {q.prompt}
                      </span>
                      <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                        isWriting
                          ? 'bg-amber-200 text-amber-900'
                          : isCorrect
                          ? 'bg-emerald-200 text-emerald-900'
                          : 'bg-red-200 text-red-900'
                      }`}>
                        {isWriting ? 'Writing Task' : isCorrect ? 'Correct ✓' : 'Incorrect ✗'}
                      </span>
                    </div>

                    <div className="text-xs space-y-1 pt-1">
                      <p className="text-slate-700">
                        <strong>Student Answer:</strong> {typeof studentAns === 'object' ? JSON.stringify(studentAns) : (studentAns || 'No Answer')}
                      </p>
                      {!isWriting && (
                        <p className="text-emerald-800 font-semibold">
                          <strong>Correct Answer:</strong> {Array.isArray(q.correctAnswer) ? q.correctAnswer.join(', ') : q.correctAnswer}
                        </p>
                      )}
                      {q.explanation && (
                        <p className="text-slate-500 italic">
                          💡 Teacher Key Note: {q.explanation}
                        </p>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
