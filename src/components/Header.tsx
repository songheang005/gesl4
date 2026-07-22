import React from 'react';
import { BookOpen, FileText, Monitor, GraduationCap, Sparkles, Printer, CheckCircle2 } from 'lucide-react';

interface HeaderProps {
  activeTab: 'generator' | 'paper' | 'interactive' | 'grading';
  setActiveTab: (tab: 'generator' | 'paper' | 'interactive' | 'grading') => void;
  examTitle: string;
  examType: string;
  totalPoints: number;
}

export const Header: React.FC<HeaderProps> = ({
  activeTab,
  setActiveTab,
  examTitle,
  examType,
  totalPoints
}) => {
  return (
    <header className="bg-white border-b border-slate-200 sticky top-0 z-40 shadow-xs print:hidden">
      {/* Top Banner with Khmer + English Titles */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3 flex flex-col md:flex-row md:items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <div className="w-11 h-11 rounded-2xl bg-indigo-600 text-white flex items-center justify-center font-bold text-xl shadow-md shrink-0">
            EFL
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="text-xs font-semibold px-2 py-0.5 rounded-full bg-indigo-50 text-indigo-700 border border-indigo-200">
                GESL4 Curriculum Focus
              </span>
              <span className="text-xs text-slate-500 font-medium">
                Connectivity 1b & Four Corners 1b
              </span>
            </div>
            <h1 className="text-lg sm:text-xl font-bold text-slate-900 tracking-tight leading-tight">
              GESL4 EFL Exam Creator & Online Tester
            </h1>
            <p className="text-xs text-slate-500 font-medium font-khmer">
              ប្រព័ន្ធបង្កើតវិញ្ញាសារប្រឡង ធ្វើតេស្តផ្ទាល់ និងកែពិន្ទុស្វ័យប្រវត្តិ
            </p>
          </div>
        </div>

        {/* Current Active Exam Badge */}
        <div className="flex items-center gap-3 self-start md:self-auto bg-slate-50 border border-slate-200 px-3.5 py-1.5 rounded-xl">
          <BookOpen className="w-4 h-4 text-indigo-600 shrink-0" />
          <div className="text-xs">
            <span className="font-semibold text-slate-800 block truncate max-w-[200px] sm:max-w-xs">
              {examTitle}
            </span>
            <span className="text-slate-500">
              Type: <strong className="text-indigo-600">{examType}</strong> ({totalPoints} Marks)
            </span>
          </div>
        </div>
      </div>

      {/* Main Navigation Tabs */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <nav className="flex space-x-1 sm:space-x-2 border-t border-slate-100 overflow-x-auto py-1 scrollbar-none">
          <button
            type="button"
            onClick={() => setActiveTab('generator')}
            className={`flex items-center gap-2 px-3.5 py-2.5 rounded-xl text-xs sm:text-sm font-semibold transition-all whitespace-nowrap ${
              activeTab === 'generator'
                ? 'bg-indigo-600 text-white shadow-xs'
                : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
            }`}
          >
            <Sparkles className="w-4 h-4" />
            <span>1. Exam Generator (បង្កើតវិញ្ញាសារ)</span>
          </button>

          <button
            type="button"
            onClick={() => setActiveTab('paper')}
            className={`flex items-center gap-2 px-3.5 py-2.5 rounded-xl text-xs sm:text-sm font-semibold transition-all whitespace-nowrap ${
              activeTab === 'paper'
                ? 'bg-indigo-600 text-white shadow-xs'
                : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
            }`}
          >
            <Printer className="w-4 h-4" />
            <span>2. Paper Mode & Key (ទម្រង់បោះពុម្ព)</span>
          </button>

          <button
            type="button"
            onClick={() => setActiveTab('interactive')}
            className={`flex items-center gap-2 px-3.5 py-2.5 rounded-xl text-xs sm:text-sm font-semibold transition-all whitespace-nowrap ${
              activeTab === 'interactive'
                ? 'bg-indigo-600 text-white shadow-xs'
                : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
            }`}
          >
            <Monitor className="w-4 h-4" />
            <span>3. Interactive Online Test (ធ្វើតេស្តផ្ទាល់)</span>
          </button>

          <button
            type="button"
            onClick={() => setActiveTab('grading')}
            className={`flex items-center gap-2 px-3.5 py-2.5 rounded-xl text-xs sm:text-sm font-semibold transition-all whitespace-nowrap ${
              activeTab === 'grading'
                ? 'bg-indigo-600 text-white shadow-xs'
                : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
            }`}
          >
            <GraduationCap className="w-4 h-4" />
            <span>4. Teacher Grading Panel (កែពិន្ទុ & សំណេរ)</span>
          </button>
        </nav>
      </div>
    </header>
  );
};
