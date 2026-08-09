import React, { useState } from 'react';
import { Exam, StudentSubmission } from './types';
import { PRESET_FINAL_EXAM } from './data/curriculumData';
import { Header } from './components/Header';
import { ExamGenerator } from './components/ExamGenerator';
import { PaperExamView } from './components/PaperExamView';
import { InteractiveTestView } from './components/InteractiveTestView';
import { TeacherGradingPanel } from './components/TeacherGradingPanel';

// Sample pre-populated student submission for demoing Teacher Grading Panel
const INITIAL_DEMO_SUBMISSION: StudentSubmission = {
  id: 'sub-demo-1',
  examId: PRESET_FINAL_EXAM.id,
  studentName: 'Keo Vathana',
  studentId: 'GESL4-019',
  className: 'GESL4 - Class B',
  submittedAt: new Date().toLocaleString(),
  answers: {
    'puc-final-vocab-a1': 'blonde',
    'puc-final-vocab-a2': 'indoor',
    'puc-final-read-1': 'F (False)',
    'puc-final-read-2': 'T (True)'
  },
  autoScore: 68,
  maxAutoScore: 75,
  manualScore: 0,
  maxManualScore: 0,
  totalScore: 68,
  totalMaxScore: 75,
  percentage: 91,
  gradeLetter: 'A',
  teacherFeedback: {},
  timeSpentSeconds: 2100,
  isFullyGraded: true
};

export default function App() {
  const [activeTab, setActiveTab] = useState<'generator' | 'paper' | 'interactive' | 'grading'>('generator');
  const [currentExam, setCurrentExam] = useState<Exam>(PRESET_FINAL_EXAM);
  const [submissions, setSubmissions] = useState<StudentSubmission[]>([INITIAL_DEMO_SUBMISSION]);

  // Handler when a student submits an interactive test
  const handleSaveSubmission = (newSub: StudentSubmission) => {
    setSubmissions((prev) => [newSub, ...prev]);
  };

  // Handler when teacher updates manual writing score or feedback
  const handleUpdateSubmission = (updatedSub: StudentSubmission) => {
    setSubmissions((prev) =>
      prev.map((s) => (s.id === updatedSub.id ? updatedSub : s))
    );
  };

  return (
    <div className="min-h-screen bg-slate-100/70 text-slate-900 font-sans flex flex-col">
      {/* Top Application Navigation Header */}
      <Header
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        examTitle={currentExam.config.title}
        examType={currentExam.config.examType}
        totalPoints={currentExam.config.totalPoints}
      />

      {/* Main View Area */}
      <main className="flex-1 pb-16">
        {activeTab === 'generator' && (
          <ExamGenerator
            currentExam={currentExam}
            setCurrentExam={setCurrentExam}
            onNavigateToPaper={() => setActiveTab('paper')}
            onNavigateToInteractive={() => setActiveTab('interactive')}
          />
        )}

        {activeTab === 'paper' && (
          <PaperExamView exam={currentExam} />
        )}

        {activeTab === 'interactive' && (
          <InteractiveTestView
            exam={currentExam}
            onSaveSubmission={handleSaveSubmission}
            onNavigateToGrading={() => setActiveTab('grading')}
          />
        )}

        {activeTab === 'grading' && (
          <TeacherGradingPanel
            exam={currentExam}
            submissions={submissions}
            onUpdateSubmission={handleUpdateSubmission}
          />
        )}
      </main>

      {/* Minimal Footer */}
      <footer className="bg-white border-t border-slate-200 py-4 text-center text-xs text-slate-500 print:hidden">
        <p className="font-medium">
          GESL4 EFL Exam Generator & Interactive Testing Tool • Connectivity 1B (Units 8.3–10) & Four Corners 2B (Units 10–12)
        </p>
      </footer>
    </div>
  );
}
