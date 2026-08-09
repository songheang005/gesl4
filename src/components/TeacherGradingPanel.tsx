import React, { useState } from 'react';
import { StudentSubmission, Exam } from '../types';
import { gradeWritingWithGemini } from '../lib/geminiHelper';
import { GraduationCap, CheckCircle2, User, Clock, Award, MessageSquare, Save, Download, FileText, Sparkles, Bot, Loader2, AlertCircle, ThumbsUp, Target } from 'lucide-react';

interface TeacherGradingPanelProps {
  exam: Exam;
  submissions: StudentSubmission[];
  onUpdateSubmission: (updatedSub: StudentSubmission) => void;
}

export const TeacherGradingPanel: React.FC<TeacherGradingPanelProps> = ({
  exam,
  submissions,
  onUpdateSubmission
}) => {
  const [selectedSubId, setSelectedSubId] = useState<string | null>(
    submissions.length > 0 ? submissions[0].id : null
  );

  const selectedSubmission = submissions.find((s) => s.id === selectedSubId);

  // Manual writing score & feedback state
  const [manualScoreInput, setManualScoreInput] = useState<number>(
    selectedSubmission?.manualScore || 0
  );
  const [teacherComment, setTeacherComment] = useState<string>(
    selectedSubmission?.teacherFeedback['writing']?.comment || ''
  );
  const [saveSuccess, setSaveSuccess] = useState(false);

  // AI Evaluation State
  const [isAiGrading, setIsAiGrading] = useState(false);
  const [aiEvaluation, setAiEvaluation] = useState<{
    score: number;
    maxPoints: number;
    feedback: string;
    strengths: string[];
    areasToImprove: string[];
  } | null>(null);
  const [aiError, setAiError] = useState<string | null>(null);

  // Handle selecting submission
  const handleSelectSubmission = (sub: StudentSubmission) => {
    setSelectedSubId(sub.id);
    setManualScoreInput(sub.manualScore || 0);
    setTeacherComment(sub.teacherFeedback['writing']?.comment || '');
    setSaveSuccess(false);
    setAiEvaluation(null);
    setAiError(null);
  };

  // Find writing question
  const writingQuestion = exam.questions.find((q) => q.category === 'writing' || q.type === 'writing');

  // AI Writing Evaluation Trigger
  const handleAiGradeWriting = async () => {
    if (!selectedSubmission || !writingQuestion) return;

    const studentWritingText = selectedSubmission.answers[writingQuestion.id] || '';
    if (!studentWritingText.trim()) {
      setAiError('Student has not submitted any essay text for AI evaluation.');
      return;
    }

    setIsAiGrading(true);
    setAiError(null);

    try {
      const data = await gradeWritingWithGemini({
        prompt: writingQuestion.prompt,
        studentWriting: studentWritingText,
        maxPoints: writingQuestion.points || selectedSubmission.maxManualScore || 15
      });

      setAiEvaluation({
        score: data.score,
        maxPoints: data.maxPoints,
        feedback: data.feedback,
        strengths: data.strengths || [],
        areasToImprove: data.areasToImprove || []
      });

      // Auto-fill teacher inputs with AI recommendation
      setManualScoreInput(data.score);
      setTeacherComment(data.feedback);

    } catch (err: any) {
      console.error('AI Grading error:', err);
      setAiError(err.message || 'Failed to evaluate writing with AI.');
    } finally {
      setIsAiGrading(false);
    }
  };

  // Save manual score adjustment
  const handleSaveGrading = () => {
    if (!selectedSubmission) return;

    const maxWritingPoints = selectedSubmission.maxManualScore || 10;
    const clampedScore = Math.min(Math.max(0, Number(manualScoreInput)), maxWritingPoints);

    const updatedTotalScore = selectedSubmission.autoScore + clampedScore;
    const totalMax = selectedSubmission.totalMaxScore;
    const newPercentage = Math.round((updatedTotalScore / totalMax) * 100);

    let newGrade = 'F';
    if (newPercentage >= 90) newGrade = 'A';
    else if (newPercentage >= 80) newGrade = 'B';
    else if (newPercentage >= 70) newGrade = 'C';
    else if (newPercentage >= 60) newGrade = 'D';

    const updatedSubmission: StudentSubmission = {
      ...selectedSubmission,
      manualScore: clampedScore,
      totalScore: updatedTotalScore,
      percentage: newPercentage,
      gradeLetter: newGrade,
      isFullyGraded: true,
      teacherFeedback: {
        ...selectedSubmission.teacherFeedback,
        writing: {
          points: clampedScore,
          comment: teacherComment
        }
      }
    };

    onUpdateSubmission(updatedSubmission);
    setSaveSuccess(true);
    setTimeout(() => setSaveSuccess(false), 2500);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      {/* Header Banner */}
      <div className="bg-gradient-to-r from-slate-900 via-indigo-950 to-slate-900 text-white rounded-3xl p-6 sm:p-8 shadow-xl flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/20 text-amber-300 border border-amber-500/30 text-xs font-semibold mb-2">
            <GraduationCap className="w-4 h-4" />
            Teacher Evaluation Center
          </div>
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight">
            កន្លែងកែពិន្ទុ និងវាយតម្លៃសំណេរ (Teacher Grading Panel)
          </h2>
          <p className="text-xs text-slate-300 mt-1">
            ពិនិត្យលទ្ធផលតេស្តសិស្ស បញ្ចូលពិន្ទុសំណេរដៃ (Writing Score) និងផ្ដល់មតិកែលម្អ (Teacher Comments)។
          </p>
        </div>

        <div className="bg-white/10 p-4 rounded-2xl border border-white/10 text-center shrink-0">
          <span className="text-[10px] font-bold text-slate-300 block uppercase">Total Submissions</span>
          <span className="text-2xl font-black text-amber-400">{submissions.length} Students</span>
        </div>
      </div>

      {submissions.length === 0 ? (
        <div className="bg-white rounded-3xl p-12 text-center border border-slate-200 shadow-sm max-w-xl mx-auto space-y-4">
          <div className="w-16 h-16 bg-slate-100 text-slate-400 rounded-2xl flex items-center justify-center mx-auto text-2xl">
            📋
          </div>
          <h3 className="text-lg font-bold text-slate-900">No Student Submissions Yet</h3>
          <p className="text-xs text-slate-500 max-w-md mx-auto">
            When students complete the Interactive Online Test, their responses and auto-graded scores will appear here for your review and manual writing grading.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left Column: List of Submissions */}
          <div className="lg:col-span-1 bg-white rounded-2xl p-5 border border-slate-200 shadow-sm space-y-4">
            <h3 className="text-sm font-bold text-slate-900 border-b border-slate-100 pb-3 flex items-center justify-between">
              <span>Student Roster ({submissions.length})</span>
              <span className="text-xs text-slate-400 font-normal">Select to grade</span>
            </h3>

            <div className="space-y-2 max-h-[550px] overflow-y-auto pr-1">
              {submissions.map((sub) => (
                <button
                  key={sub.id}
                  type="button"
                  onClick={() => handleSelectSubmission(sub)}
                  className={`w-full text-left p-3.5 rounded-xl border transition-all flex items-center justify-between gap-3 ${
                    selectedSubId === sub.id
                      ? 'bg-indigo-50 border-indigo-500 shadow-xs'
                      : 'bg-slate-50/50 hover:bg-slate-100 border-slate-200'
                  }`}
                >
                  <div className="space-y-0.5 truncate">
                    <span className="font-bold text-xs sm:text-sm text-slate-900 block truncate">
                      {sub.studentName}
                    </span>
                    <span className="text-[11px] text-slate-500 block">
                      ID: {sub.studentId} • {sub.className}
                    </span>
                  </div>

                  <div className="text-right shrink-0">
                    <span className="text-xs font-black text-indigo-700 block">
                      {sub.totalScore}/{sub.totalMaxScore} ({sub.percentage}%)
                    </span>
                    <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full inline-block ${
                      sub.isFullyGraded
                        ? 'bg-emerald-100 text-emerald-800'
                        : 'bg-amber-100 text-amber-800'
                    }`}>
                      {sub.isFullyGraded ? 'Graded' : 'Needs Writing Score'}
                    </span>
                  </div>
                </button>
              ))}
            </div>
          </div>

          {/* Right Column: Grading Detail Workspace */}
          {selectedSubmission && (
            <div className="lg:col-span-2 space-y-6">
              {/* Summary Card */}
              <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm space-y-4">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-100 pb-4">
                  <div>
                    <h3 className="text-lg font-bold text-slate-900">{selectedSubmission.studentName}</h3>
                    <p className="text-xs text-slate-500">
                      ID: {selectedSubmission.studentId} • Class: {selectedSubmission.className} • Submitted: {selectedSubmission.submittedAt}
                    </p>
                  </div>

                  <div className="flex items-center gap-2">
                    <span className="text-xs font-bold bg-slate-100 px-3 py-1.5 rounded-xl text-slate-800">
                      Grade: <strong className="text-indigo-600 text-sm">{selectedSubmission.gradeLetter}</strong> ({selectedSubmission.percentage}%)
                    </span>
                  </div>
                </div>

                {/* Score breakdown pills */}
                <div className="grid grid-cols-3 gap-3 text-center text-xs">
                  <div className="bg-slate-50 p-3 rounded-xl border border-slate-200">
                    <span className="text-slate-500 block text-[10px] font-bold">AUTO-GRADED SCORE</span>
                    <span className="font-bold text-indigo-700 text-sm">
                      {selectedSubmission.autoScore} / {selectedSubmission.maxAutoScore} Pts
                    </span>
                  </div>

                  <div className="bg-slate-50 p-3 rounded-xl border border-slate-200">
                    <span className="text-slate-500 block text-[10px] font-bold">
                      {selectedSubmission.maxManualScore > 0 ? 'WRITING TASK SCORE' : 'SECTIONS I-III SCORE'}
                    </span>
                    <span className="font-bold text-amber-700 text-sm">
                      {selectedSubmission.maxManualScore > 0
                        ? `${selectedSubmission.manualScore} / ${selectedSubmission.maxManualScore} Pts`
                        : `${selectedSubmission.autoScore} / ${selectedSubmission.maxAutoScore} Pts`}
                    </span>
                  </div>

                  <div className="bg-slate-50 p-3 rounded-xl border border-slate-200">
                    <span className="text-slate-500 block text-[10px] font-bold">FINAL TOTAL</span>
                    <span className="font-bold text-emerald-700 text-sm">
                      {selectedSubmission.totalScore} / {selectedSubmission.totalMaxScore} Pts
                    </span>
                  </div>
                </div>
              </div>

              {/* MANUAL WRITING TASK EVALUATION */}
              {writingQuestion && (
                <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm space-y-5">
                  <div className="flex items-center justify-between border-b border-slate-100 pb-3">
                    <h4 className="text-sm font-bold text-slate-900 flex items-center gap-2">
                      ✍️ Writing Task Response Review
                    </h4>
                    <span className="text-xs font-bold text-indigo-600 bg-indigo-50 px-2.5 py-1 rounded-lg">
                      Max: {writingQuestion.points} Points
                    </span>
                  </div>

                  {/* Writing Prompt */}
                  <div className="text-xs bg-slate-50 p-3.5 rounded-xl border border-slate-200 text-slate-700">
                    <strong>Prompt:</strong> {writingQuestion.prompt}
                  </div>

                  {/* Student Answer */}
                  <div className="space-y-1.5">
                    <div className="flex items-center justify-between">
                      <label className="text-xs font-bold text-slate-800 block">
                        Student Essay Response:
                      </label>

                      {/* AI Evaluation Button */}
                      <button
                        type="button"
                        onClick={handleAiGradeWriting}
                        disabled={isAiGrading}
                        className="px-3.5 py-1.5 rounded-xl bg-gradient-to-r from-amber-500 to-indigo-600 hover:from-amber-600 hover:to-indigo-700 text-white font-bold text-xs shadow-sm transition-all flex items-center gap-1.5 disabled:opacity-50"
                      >
                        {isAiGrading ? (
                          <>
                            <Loader2 className="w-3.5 h-3.5 animate-spin" />
                            AI Analyzing Writing...
                          </>
                        ) : (
                          <>
                            <Sparkles className="w-3.5 h-3.5 text-amber-200" />
                            Auto-Grade with AI (កែដោយ AI)
                          </>
                        )}
                      </button>
                    </div>

                    <div className="bg-slate-50/80 p-4 rounded-xl border border-slate-300 text-xs sm:text-sm text-slate-900 font-serif leading-relaxed whitespace-pre-wrap min-h-[100px]">
                      {selectedSubmission.answers[writingQuestion.id] || '(No writing response provided by student)'}
                    </div>
                  </div>

                  {/* AI Error Notification */}
                  {aiError && (
                    <div className="p-3 bg-red-50 border border-red-200 rounded-xl text-xs text-red-800 flex items-center gap-2">
                      <AlertCircle className="w-4 h-4 text-red-600 shrink-0" />
                      <span>{aiError}</span>
                    </div>
                  )}

                  {/* AI Evaluation Result Box */}
                  {aiEvaluation && (
                    <div className="bg-gradient-to-br from-indigo-50/90 via-purple-50/50 to-amber-50/50 p-4 sm:p-5 rounded-2xl border border-indigo-200/80 space-y-3">
                      <div className="flex items-center justify-between border-b border-indigo-100 pb-2">
                        <div className="flex items-center gap-2">
                          <Bot className="w-4 h-4 text-indigo-600" />
                          <h5 className="text-xs font-bold text-indigo-950">
                            Gemini AI Teacher Assessment Result
                          </h5>
                        </div>
                        <span className="text-xs font-black text-indigo-700 bg-white px-2.5 py-1 rounded-lg border border-indigo-200 shadow-2xs">
                          Suggested Score: {aiEvaluation.score} / {aiEvaluation.maxPoints} Pts
                        </span>
                      </div>

                      <p className="text-xs text-slate-800 leading-relaxed font-medium">
                        <strong>AI Feedback:</strong> {aiEvaluation.feedback}
                      </p>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1 text-xs">
                        {aiEvaluation.strengths.length > 0 && (
                          <div className="bg-white/80 p-3 rounded-xl border border-emerald-200 space-y-1">
                            <span className="font-bold text-emerald-800 flex items-center gap-1 text-[11px]">
                              <ThumbsUp className="w-3.5 h-3.5 text-emerald-600" /> Key Strengths:
                            </span>
                            <ul className="list-disc pl-4 space-y-0.5 text-slate-700 text-[11px]">
                              {aiEvaluation.strengths.map((s, idx) => (
                                <li key={idx}>{s}</li>
                              ))}
                            </ul>
                          </div>
                        )}

                        {aiEvaluation.areasToImprove.length > 0 && (
                          <div className="bg-white/80 p-3 rounded-xl border border-amber-200 space-y-1">
                            <span className="font-bold text-amber-800 flex items-center gap-1 text-[11px]">
                              <Target className="w-3.5 h-3.5 text-amber-600" /> Areas to Improve:
                            </span>
                            <ul className="list-disc pl-4 space-y-0.5 text-slate-700 text-[11px]">
                              {aiEvaluation.areasToImprove.map((a, idx) => (
                                <li key={idx}>{a}</li>
                              ))}
                            </ul>
                          </div>
                        )}
                      </div>
                    </div>
                  )}

                  {/* Score & Comment Inputs */}
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2">
                    <div className="sm:col-span-1 space-y-1">
                      <label className="text-xs font-bold text-slate-700 block">
                        Award Points (0–{writingQuestion.points}):
                      </label>
                      <input
                        type="number"
                        min={0}
                        max={writingQuestion.points}
                        value={manualScoreInput}
                        onChange={(e) => setManualScoreInput(Number(e.target.value))}
                        className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm font-bold text-indigo-700 focus:ring-2 focus:ring-indigo-500 outline-none"
                      />
                    </div>

                    <div className="sm:col-span-2 space-y-1">
                      <label className="text-xs font-bold text-slate-700 block">
                        Teacher Feedback / Comments (មតិគ្រូ):
                      </label>
                      <input
                        type="text"
                        value={teacherComment}
                        onChange={(e) => setTeacherComment(e.target.value)}
                        placeholder="E.g. Good tenses! Watch out for minor spelling errors."
                        className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-xs sm:text-sm focus:ring-2 focus:ring-indigo-500 outline-none"
                      />
                    </div>
                  </div>

                  {saveSuccess && (
                    <div className="p-3 bg-emerald-50 border border-emerald-300 rounded-xl text-xs text-emerald-800 font-bold flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                      Grade updated and saved successfully!
                    </div>
                  )}

                  <button
                    type="button"
                    onClick={handleSaveGrading}
                    className="w-full py-3 px-4 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs sm:text-sm shadow-md transition-all flex items-center justify-center gap-2"
                  >
                    <Save className="w-4 h-4" />
                    Save Score & Update Student Grade
                  </button>
                </div>
              )}
            </div>
          )}
        </div>
      )}
    </div>
  );
};
