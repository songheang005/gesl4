import React, { useState, useEffect } from 'react';
import { Exam, ExamTemplate } from '../types';
import { PRESET_FINAL_EXAM } from '../data/curriculumData';
import { Bookmark, Download, FolderPlus, Trash2, CheckCircle2, Clock, Sparkles, BookOpen, X, Search, FileText, Layers } from 'lucide-react';

interface TemplateLibraryModalProps {
  isOpen: boolean;
  onClose: () => void;
  currentExam: Exam;
  onSelectTemplate: (templateExam: Exam) => void;
}

const LOCAL_STORAGE_KEY = 'gesl4_exam_templates_v1';

export const BUILT_IN_TEMPLATES: ExamTemplate[] = [
  {
    id: 'template-official-final',
    name: 'Official PUC GESL 4 Final Exam Structure',
    description: 'Standard 75-mark final exam covering Section I Vocabulary (25m), Section II Grammar (40m), and Section III Reading (10m).',
    category: 'Official',
    config: {
      title: 'PAÑÑĀSĀSTRA UNIVERSITY OF CAMBODIA - IFL',
      subtitle: 'GESL 4 Final Examination (Units 8.3–10 Connectivity 1B & Units 10–12 Four Corners 2B)',
      schoolName: 'PAÑÑĀSĀSTRA UNIVERSITY OF CAMBODIA (PUC-IFL)',
      examType: 'Final',
      textbook: 'Both (GESL4 Combined)',
      durationMinutes: 75,
      passingScore: 60,
      totalPoints: 75,
      includeListening: false,
      includeReading: true,
      includeWriting: false,
    },
    readingPassage: PRESET_FINAL_EXAM.readingPassage,
    questions: PRESET_FINAL_EXAM.questions,
    isBuiltIn: true,
    createdAt: new Date().toISOString()
  },
  {
    id: 'template-midterm-quiz',
    name: 'Midterm Review Quiz (20 Items)',
    description: 'Lightweight 20-item midterm test structure covering essential vocabulary, conversation, and be going to grammar rules.',
    category: 'Midterm',
    config: {
      title: 'GESL 4 Midterm Evaluation Quiz',
      subtitle: 'Units 8.3–9 Connectivity 1B & Unit 10 Four Corners 2B Review',
      schoolName: 'CAMBODIAN EFL LANGUAGE CENTER',
      examType: 'Midterm',
      textbook: 'Both (GESL4 Combined)',
      durationMinutes: 45,
      passingScore: 60,
      totalPoints: 20,
      includeListening: false,
      includeReading: false,
      includeWriting: false,
    },
    questions: PRESET_FINAL_EXAM.questions.slice(0, 20).map((q, i) => ({
      ...q,
      id: `mid-q-${i + 1}`
    })),
    isBuiltIn: true,
    createdAt: new Date().toISOString()
  },
  {
    id: 'template-vocab-mastery',
    name: 'Section I: Vocabulary & Conversation Focus (25 Marks)',
    description: 'Focused vocabulary structure containing fill-in-the-blanks, job matching, and context understanding items.',
    category: 'Quiz',
    config: {
      title: 'GESL 4 Vocabulary & Conversation Assessment',
      subtitle: 'Section I Vocabulary Focus Practice (25 Items)',
      schoolName: 'PUC-IFL EFL Department',
      examType: 'Final',
      textbook: 'Both (GESL4 Combined)',
      durationMinutes: 30,
      passingScore: 60,
      totalPoints: 25,
      includeListening: false,
      includeReading: false,
      includeWriting: false,
    },
    questions: PRESET_FINAL_EXAM.questions.filter((q) => q.category === 'vocabulary'),
    isBuiltIn: true,
    createdAt: new Date().toISOString()
  },
  {
    id: 'template-grammar-intensive',
    name: 'Section II: Grammar Intensive Assessment (40 Marks)',
    description: 'Comprehensive 40-item grammar evaluation testing Be going to, So/too/neither/either, Obligation modals, and Articles.',
    category: 'Final',
    config: {
      title: 'GESL 4 Grammar Mastery Examination',
      subtitle: 'Section II Grammar Focus Practice (40 Items)',
      schoolName: 'PAÑÑĀSĀSTRA UNIVERSITY OF CAMBODIA',
      examType: 'Final',
      textbook: 'Both (GESL4 Combined)',
      durationMinutes: 50,
      passingScore: 60,
      totalPoints: 40,
      includeListening: false,
      includeReading: false,
      includeWriting: false,
    },
    questions: PRESET_FINAL_EXAM.questions.filter((q) => q.category === 'grammar'),
    isBuiltIn: true,
    createdAt: new Date().toISOString()
  }
];

export const TemplateLibraryModal: React.FC<TemplateLibraryModalProps> = ({
  isOpen,
  onClose,
  currentExam,
  onSelectTemplate
}) => {
  const [customTemplates, setCustomTemplates] = useState<ExamTemplate[]>([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [isSavingCurrent, setIsSavingCurrent] = useState(false);
  const [newTemplateName, setNewTemplateName] = useState('');
  const [newTemplateDesc, setNewTemplateDesc] = useState('');
  const [activeTab, setActiveTab] = useState<'templates' | 'save'>('templates');

  // Load custom templates from localStorage on mount or when modal opens
  useEffect(() => {
    if (isOpen) {
      try {
        const stored = localStorage.getItem(LOCAL_STORAGE_KEY);
        if (stored) {
          const parsed = JSON.parse(stored);
          if (Array.isArray(parsed)) {
            setCustomTemplates(parsed);
          }
        }
      } catch (err) {
        console.error('Failed to load custom templates from localStorage:', err);
      }
    }
  }, [isOpen]);

  if (!isOpen) return null;

  const allTemplates = [...BUILT_IN_TEMPLATES, ...customTemplates];

  const filteredTemplates = allTemplates.filter((t) => {
    const matchesCategory = selectedCategory === 'All' || t.category === selectedCategory;
    const matchesSearch =
      t.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      t.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
      t.config.title.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const handleSaveCurrentAsTemplate = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTemplateName.trim()) {
      alert('Please enter a template name.');
      return;
    }

    const newTemplate: ExamTemplate = {
      id: `custom-tpl-${Date.now()}`,
      name: newTemplateName.trim(),
      description: newTemplateDesc.trim() || 'Custom saved exam structure from local teacher generator.',
      category: 'Custom',
      config: currentExam.config,
      readingPassage: currentExam.readingPassage,
      listeningScript: currentExam.listeningScript,
      listeningPassageTitle: currentExam.listeningPassageTitle,
      questions: currentExam.questions,
      isBuiltIn: false,
      createdAt: new Date().toISOString()
    };

    const updated = [newTemplate, ...customTemplates];
    setCustomTemplates(updated);
    try {
      localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(updated));
    } catch (err) {
      console.error('Failed to save to localStorage:', err);
    }

    setNewTemplateName('');
    setNewTemplateDesc('');
    setIsSavingCurrent(false);
    setActiveTab('templates');
    alert(`Template "${newTemplate.name}" successfully saved to your Local Storage Library!`);
  };

  const handleDeleteCustomTemplate = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    if (confirm('Are you sure you want to delete this custom template from your Local Storage?')) {
      const updated = customTemplates.filter((t) => t.id !== id);
      setCustomTemplates(updated);
      try {
        localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(updated));
      } catch (err) {
        console.error('Failed to update localStorage:', err);
      }
    }
  };

  const handleApplyTemplate = (template: ExamTemplate) => {
    const newExam: Exam = {
      id: `tpl-loaded-${Date.now()}`,
      config: {
        ...template.config,
        schoolName: currentExam.config.schoolName || template.config.schoolName
      },
      readingPassage: template.readingPassage,
      listeningScript: template.listeningScript,
      listeningPassageTitle: template.listeningPassageTitle,
      questions: template.questions.map((q, idx) => ({
        ...q,
        id: `tpl-q-${idx + 1}`
      })),
      createdAt: new Date().toISOString()
    };

    onSelectTemplate(newExam);
    onClose();
  };

  const handleExportTemplateJson = (template: ExamTemplate, e: React.MouseEvent) => {
    e.stopPropagation();
    const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(template, null, 2));
    const downloadAnchor = document.createElement('a');
    downloadAnchor.setAttribute("href", dataStr);
    downloadAnchor.setAttribute("download", `${template.name.toLowerCase().replace(/[^a-z0-9]/g, '_')}_template.json`);
    document.body.appendChild(downloadAnchor);
    downloadAnchor.click();
    downloadAnchor.remove();
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4 sm:p-6 overflow-y-auto">
      <div className="bg-white rounded-3xl shadow-2xl border border-slate-200 w-full max-w-4xl overflow-hidden flex flex-col max-h-[90vh]">
        {/* Header */}
        <div className="bg-gradient-to-r from-slate-900 via-indigo-950 to-slate-900 text-white p-6 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-indigo-500/20 text-indigo-300 rounded-xl flex items-center justify-center border border-indigo-400/30">
              <Bookmark className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-xl font-bold">Exam Template Library</h2>
              <p className="text-xs text-indigo-200">
                Save & load reusable exam structures from Local Storage
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-2 text-slate-400 hover:text-white hover:bg-white/10 rounded-xl transition-all"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Tab Navigation & Save Action */}
        <div className="bg-slate-50 px-6 py-3 border-b border-slate-200 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setActiveTab('templates')}
              className={`px-4 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-2 ${
                activeTab === 'templates'
                  ? 'bg-indigo-600 text-white shadow-xs'
                  : 'bg-white border border-slate-200 text-slate-700 hover:bg-slate-100'
              }`}
            >
              <Layers className="w-3.5 h-3.5" />
              Browse Templates ({allTemplates.length})
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('save')}
              className={`px-4 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-2 ${
                activeTab === 'save'
                  ? 'bg-indigo-600 text-white shadow-xs'
                  : 'bg-white border border-slate-200 text-slate-700 hover:bg-slate-100'
              }`}
            >
              <FolderPlus className="w-3.5 h-3.5 text-emerald-500" />
              Save Current Exam as Template
            </button>
          </div>

          <span className="text-[11px] text-slate-500 font-medium">
            📁 LocalStorage Persistence Active
          </span>
        </div>

        {/* Modal Body */}
        <div className="p-6 overflow-y-auto flex-1 space-y-6">
          {activeTab === 'save' ? (
            /* SAVE CURRENT EXAM FORM */
            <form onSubmit={handleSaveCurrentAsTemplate} className="space-y-5 max-w-xl mx-auto bg-slate-50 p-6 rounded-2xl border border-slate-200">
              <div className="space-y-1">
                <h3 className="text-base font-bold text-slate-900 flex items-center gap-2">
                  <FolderPlus className="w-5 h-5 text-indigo-600" />
                  Save Current Structure to Template Library
                </h3>
                <p className="text-xs text-slate-500">
                  This will snapshot your current exam parameters, questions ({currentExam.questions.length} items), total points ({currentExam.config.totalPoints} marks), and passages into local browser storage.
                </p>
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-bold text-slate-700 block">
                  Template Title / Name *:
                </label>
                <input
                  type="text"
                  required
                  value={newTemplateName}
                  onChange={(e) => setNewTemplateName(e.target.value)}
                  placeholder="E.g. GESL4 Unit 10 Quiz or 2026 Final Practice"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm focus:ring-2 focus:ring-indigo-500 outline-none bg-white"
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-bold text-slate-700 block">
                  Description / Focus Notes:
                </label>
                <textarea
                  value={newTemplateDesc}
                  onChange={(e) => setNewTemplateDesc(e.target.value)}
                  placeholder="E.g. Focuses on Connectivity 1B grammar, past simple obligations, and vocabulary matching..."
                  className="w-full p-3 rounded-xl border border-slate-300 text-xs focus:ring-2 focus:ring-indigo-500 outline-none bg-white h-20 resize-none"
                />
              </div>

              <div className="bg-white p-4 rounded-xl border border-slate-200 text-xs text-slate-600 space-y-1">
                <p className="font-bold text-slate-800">Exam Details Preview:</p>
                <div className="grid grid-cols-2 gap-2 text-[11px] pt-1">
                  <div>• Title: {currentExam.config.title}</div>
                  <div>• Duration: {currentExam.config.durationMinutes} mins</div>
                  <div>• Questions: {currentExam.questions.length} items</div>
                  <div>• Points: {currentExam.config.totalPoints} marks</div>
                </div>
              </div>

              <div className="flex items-center justify-end gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setActiveTab('templates')}
                  className="px-4 py-2 rounded-xl text-xs font-semibold border border-slate-300 hover:bg-slate-100 text-slate-700"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-xl text-xs font-bold bg-indigo-600 hover:bg-indigo-700 text-white shadow-md transition-all flex items-center gap-1.5"
                >
                  <FolderPlus className="w-4 h-4" />
                  Save to Local Template Library
                </button>
              </div>
            </form>
          ) : (
            /* BROWSE TEMPLATES TAB */
            <div className="space-y-5">
              {/* Filter Bar */}
              <div className="flex flex-col sm:flex-row items-center justify-between gap-3 bg-slate-50 p-3 rounded-2xl border border-slate-200">
                <div className="relative w-full sm:w-72">
                  <Search className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
                  <input
                    type="text"
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    placeholder="Search templates..."
                    className="w-full pl-9 pr-3 py-1.5 rounded-xl border border-slate-300 text-xs focus:ring-2 focus:ring-indigo-500 outline-none bg-white"
                  />
                </div>

                <div className="flex items-center gap-1.5 overflow-x-auto w-full sm:w-auto pb-1 sm:pb-0">
                  {['All', 'Official', 'Midterm', 'Final', 'Quiz', 'Custom'].map((cat) => (
                    <button
                      key={cat}
                      type="button"
                      onClick={() => setSelectedCategory(cat)}
                      className={`px-3 py-1 rounded-xl text-[11px] font-semibold whitespace-nowrap transition-all ${
                        selectedCategory === cat
                          ? 'bg-slate-900 text-white shadow-2xs'
                          : 'bg-white border border-slate-200 text-slate-600 hover:bg-slate-100'
                      }`}
                    >
                      {cat}
                    </button>
                  ))}
                </div>
              </div>

              {/* Templates Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {filteredTemplates.map((template) => (
                  <div
                    key={template.id}
                    onClick={() => handleApplyTemplate(template)}
                    className="bg-white hover:bg-indigo-50/40 p-5 rounded-2xl border border-slate-200 hover:border-indigo-400 shadow-xs hover:shadow-md transition-all cursor-pointer group flex flex-col justify-between space-y-4"
                  >
                    <div className="space-y-2">
                      <div className="flex items-start justify-between gap-2">
                        <span className={`text-[10px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-md border ${
                          template.isBuiltIn
                            ? 'bg-amber-50 text-amber-800 border-amber-200'
                            : 'bg-emerald-50 text-emerald-800 border-emerald-200'
                        }`}>
                          {template.isBuiltIn ? 'Official Built-In' : 'Saved Custom'} • {template.category}
                        </span>

                        <div className="flex items-center gap-1 opacity-80 group-hover:opacity-100">
                          <button
                            type="button"
                            title="Export JSON"
                            onClick={(e) => handleExportTemplateJson(template, e)}
                            className="p-1 text-slate-400 hover:text-indigo-600 rounded-md hover:bg-white"
                          >
                            <Download className="w-3.5 h-3.5" />
                          </button>
                          {!template.isBuiltIn && (
                            <button
                              type="button"
                              title="Delete Custom Template"
                              onClick={(e) => handleDeleteCustomTemplate(template.id, e)}
                              className="p-1 text-slate-400 hover:text-red-600 rounded-md hover:bg-white"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          )}
                        </div>
                      </div>

                      <h4 className="text-sm font-bold text-slate-900 group-hover:text-indigo-600 transition-colors leading-snug">
                        {template.name}
                      </h4>
                      <p className="text-xs text-slate-500 line-clamp-2 leading-relaxed">
                        {template.description}
                      </p>
                    </div>

                    <div className="pt-3 border-t border-slate-100 flex items-center justify-between text-[11px] text-slate-600 font-medium">
                      <div className="flex items-center gap-3">
                        <span className="flex items-center gap-1">
                          <FileText className="w-3.5 h-3.5 text-indigo-500" />
                          {template.questions.length} Items
                        </span>
                        <span className="flex items-center gap-1">
                          <Clock className="w-3.5 h-3.5 text-amber-500" />
                          {template.config.durationMinutes} Mins
                        </span>
                      </div>

                      <span className="text-xs font-bold text-indigo-600 group-hover:translate-x-0.5 transition-transform flex items-center gap-1">
                        Load Template &rarr;
                      </span>
                    </div>
                  </div>
                ))}

                {filteredTemplates.length === 0 && (
                  <div className="col-span-2 py-12 text-center bg-slate-50 rounded-2xl border border-dashed border-slate-300 space-y-2">
                    <Bookmark className="w-8 h-8 text-slate-400 mx-auto" />
                    <p className="text-sm font-bold text-slate-700">No Templates Found</p>
                    <p className="text-xs text-slate-500 max-w-sm mx-auto">
                      No templates match your filter query. Save your current exam structure or choose another filter.
                    </p>
                  </div>
                )}
              </div>
            </div>
          )}
        </div>

        {/* Modal Footer */}
        <div className="bg-slate-50 p-4 border-t border-slate-200 flex items-center justify-between text-xs text-slate-500">
          <span>Templates saved in LocalStorage persist across browser sessions.</span>
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 rounded-xl bg-slate-200 hover:bg-slate-300 text-slate-800 font-semibold"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
};
