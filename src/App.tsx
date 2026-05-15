import React, { useState, useEffect, useMemo } from "react";
import {
  questions,
  sections,
  Question,
  TFQuestion,
  MCQQuestion,
  CodingQuestion,
} from "./data/questions";
import { cn } from "./lib/utils";
import { Prism as SyntaxHighlighter } from "react-syntax-highlighter";
import { atomDark, vs } from "react-syntax-highlighter/dist/esm/styles/prism";
import Swal from "sweetalert2";
import { Chart as ChartJS, ArcElement, Tooltip, Legend } from "chart.js";
import { Pie } from "react-chartjs-2";
import {
  Play,
  BookOpen,
  CheckCircle,
  Search,
  Moon,
  Sun,
  RotateCcw,
  Eye,
  ChevronLeft,
  ChevronRight,
  BarChart,
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

ChartJS.register(ArcElement, Tooltip, Legend);

// --- Types & Constants ---
type AnswerState = Record<number, any>; // Stores user's selected string/number
type RevealedState = Record<number, boolean>; // Stores if 'Show Answer' was clicked

const LOCAL_STORAGE_KEY = "python_quiz_progress";

export default function App() {
  const [hasStarted, setHasStarted] = useState(false);
  const [isFinished, setIsFinished] = useState(false);
  const [activeTab, setActiveTab] = useState<string>("tf");
  const [answers, setAnswers] = useState<AnswerState>({});
  const [revealed, setRevealed] = useState<RevealedState>({});
  const [isDark, setIsDark] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const [showAllAnswers, setShowAllAnswers] = useState(false);

  // Load progress on mount
  useEffect(() => {
    const saved = localStorage.getItem(LOCAL_STORAGE_KEY);
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        setAnswers(parsed.answers || {});
        setRevealed(parsed.revealed || {});
        if (Object.keys(parsed.answers || {}).length > 0) {
          setHasStarted(true);
        }
      } catch (e) {
        console.error("Error loading progress", e);
      }
    }

    // Check dark mode preference
    const isDarkMode =
      document.documentElement.classList.contains("dark") ||
      window.matchMedia("(prefers-color-scheme: dark)").matches;
    setIsDark(isDarkMode);
    if (isDarkMode) document.documentElement.classList.add("dark");
  }, []);

  // Save progress on change
  useEffect(() => {
    if (hasStarted) {
      localStorage.setItem(
        LOCAL_STORAGE_KEY,
        JSON.stringify({ answers, revealed }),
      );
    }
  }, [answers, revealed, hasStarted]);

  // Handle Dark mode toggle
  const toggleDarkMode = () => {
    const newDark = !isDark;
    setIsDark(newDark);
    if (newDark) {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
  };

  const handleStart = () => {
    setHasStarted(true);
    setActiveTab(sections[0].id);
  };

  const handleReset = () => {
    Swal.fire({
      title: "هل أنت متأكد؟",
      text: "سيتم مسح جميع الإجابات والبدء من جديد!",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#3b82f6",
      cancelButtonColor: "#ef4444",
      confirmButtonText: "نعم، ابدأ من جديد",
      cancelButtonText: "إلغاء",
      background: isDark ? "#1e293b" : "#fff",
      color: isDark ? "#f8fafc" : "#0f172a",
    }).then((result) => {
      if (result.isConfirmed) {
        setAnswers({});
        setRevealed({});
        setIsFinished(false);
        setHasStarted(false);
        setSearchTerm("");
        setShowAllAnswers(false);
        localStorage.removeItem(LOCAL_STORAGE_KEY);
        window.scrollTo(0, 0);
      }
    });
  };

  const handleFinish = () => {
    Swal.fire({
      title: "إنهاء الاختبار؟",
      text: "هل أنت متأكد من إنهاء الاختبار وعرض النتيجة؟",
      icon: "question",
      showCancelButton: true,
      confirmButtonColor: "#10b981",
      cancelButtonColor: "#6b7280",
      confirmButtonText: "إنهاء وعرض النتيجة",
      cancelButtonText: "عودة",
      background: isDark ? "#1e293b" : "#fff",
      color: isDark ? "#f8fafc" : "#0f172a",
    }).then((result) => {
      if (result.isConfirmed) {
        setIsFinished(true);
        window.scrollTo(0, 0);
      }
    });
  };

  // Progress calculations
  const gradableQuestions = questions.filter(
    (q) => q.section === "tf" || q.section === "mcq",
  );
  const answeredGradable = gradableQuestions.filter(
    (q) => answers[q.id] !== undefined,
  ).length;
  const totalGradable = gradableQuestions.length;
  const progressPercentage = Math.round(
    (Object.keys(answers).length / questions.length) * 100,
  );

  // Active questions with filter
  const activeSectionData = sections.find((s) => s.id === activeTab);
  const filteredQuestions = useMemo(() => {
    if (!activeSectionData) return [];
    if (!searchTerm) return activeSectionData.questions;
    return activeSectionData.questions.filter(
      (q) =>
        q.question.includes(searchTerm) ||
        (q.code && q.code.includes(searchTerm)),
    );
  }, [activeSectionData, searchTerm]);

  return (
    <div
      className="flex flex-col w-full h-screen bg-slate-50 dark:bg-slate-900 text-slate-900 dark:text-slate-100 font-['Tajawal','Arial',sans-serif] overflow-hidden transition-colors duration-300"
      dir="rtl"
    >
      {/* HEADER */}
      <header className="flex-none bg-white dark:bg-slate-800 border-b border-slate-200 dark:border-slate-700 px-4 sm:px-8 py-2 z-10 transition-colors">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-2">
          <div>
            <h1 className="text-xl font-bold text-blue-800 dark:text-blue-400 leading-tight">
              مراجعة مادة البرمجة بلغة Python
            </h1>
            <p className="text-xs text-slate-500 dark:text-slate-400 font-medium">
              قام بإعداده المهندس محمد أبوغفة
            </p>
          </div>
          <div className="flex items-center gap-4">
            <div className="relative hidden md:block">
              <Search className="absolute right-3 top-2 w-4 h-4 text-slate-400" />
              <input
                type="text"
                placeholder="بحث في الأسئلة..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pr-10 pl-4 py-1.5 bg-slate-100 dark:bg-slate-700 border-none rounded-lg text-sm focus:ring-2 focus:ring-blue-500 w-64 transition-colors"
                disabled={!hasStarted || isFinished}
              />
            </div>
          </div>
        </div>

        {hasStarted && !isFinished && (
          <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-4 mt-2 sm:mt-0">
            <div className="flex-1 h-2.5 bg-slate-100 dark:bg-slate-700 rounded-full overflow-hidden">
              <div
                className="h-full bg-blue-600 dark:bg-blue-500 rounded-full transition-all duration-500 ease-out"
                style={{ width: `${progressPercentage}%` }}
              ></div>
            </div>
            <span className="text-xs font-bold text-blue-700 dark:text-blue-400 whitespace-nowrap">
              {Object.keys(answers).length} / {questions.length} سؤال (
              {progressPercentage}%)
            </span>
          </div>
        )}
      </header>

      {/* BODY WRAPPER */}
      <div className="flex-1 flex overflow-hidden relative">
        {/* SIDEBAR REMOVED */}

        {/* MAIN CONTENT AREA */}
        <main className="flex-1 overflow-y-auto p-4 sm:p-8 bg-slate-50 dark:bg-slate-900 relative">
          <AnimatePresence mode="wait">
            {!hasStarted && (
              <motion.div
                key="intro"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                className="max-w-3xl mx-auto pb-12"
              >
                <div className="bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-3xl shadow-sm text-center p-8 sm:p-12">
                  <div className="w-20 h-20 bg-blue-50 dark:bg-blue-900/30 rounded-2xl flex items-center justify-center mx-auto mb-6">
                    <BookOpen className="w-10 h-10 text-blue-600 dark:text-blue-400" />
                  </div>
                  <h2 className="text-3xl font-bold mb-4 text-slate-800 dark:text-white">
                    مرحباً بك في تحدي Python
                  </h2>
                  <p className="text-slate-500 dark:text-slate-400 max-w-lg mx-auto mb-8 leading-relaxed">
                    اختبار شامل لطلاب كلية تقنية المعلومات / قسم هندسة البرمجيات
                    لقياس فهمك لمادة البرمجة بلغة Python.
                  </p>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm mb-10 text-right">
                    <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-900/50 border border-slate-100 dark:border-slate-800">
                      <div className="font-bold text-slate-700 dark:text-slate-300 mb-1 flex items-center gap-2">
                        <CheckCircle className="w-4 h-4 text-emerald-500" /> 80
                        سؤال
                      </div>
                      <p className="text-slate-500 dark:text-slate-400 text-xs">
                        صح وخطأ، خيارات، وأكواد
                      </p>
                    </div>
                    <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-900/50 border border-slate-100 dark:border-slate-800">
                      <div className="font-bold text-slate-700 dark:text-slate-300 mb-1 flex items-center gap-2">
                        <BarChart className="w-4 h-4 text-blue-500" /> تقييم
                        فوري
                      </div>
                      <p className="text-slate-500 dark:text-slate-400 text-xs">
                        نتائج تحليلية بعد إنهاء الاختبار
                      </p>
                    </div>
                  </div>

                  <button
                    onClick={handleStart}
                    className="w-full sm:w-auto px-12 py-4 bg-blue-600 hover:bg-blue-700 text-white rounded-2xl font-bold shadow-lg shadow-blue-500/20 transition-all flex justify-center items-center gap-2 mx-auto"
                  >
                    <Play className="w-5 h-5" />
                    ابدأ الاختبار
                  </button>
                </div>
              </motion.div>
            )}

            {hasStarted && !isFinished && (
              <motion.div
                key="quiz"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="max-w-3xl mx-auto space-y-6 pb-20 lg:pb-12"
              >
                {/* SECTION SELECTOR DROPDOWN */}
                <div className="bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-2xl p-4 md:p-6 mb-6 shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-4">
                  <div className="flex items-center gap-3 w-full md:w-auto flex-1">
                    <span className="p-2 bg-blue-100 dark:bg-blue-900/40 text-blue-600 dark:text-blue-400 rounded-lg shrink-0">
                      <BookOpen className="w-5 h-5" />
                    </span>
                    <select
                      value={activeTab}
                      onChange={(e) => {
                        setActiveTab(e.target.value);
                        setSearchTerm("");
                      }}
                      className="w-full text-base sm:text-lg font-bold text-blue-800 dark:text-blue-300 bg-blue-50 dark:bg-blue-900/30 border-2 border-blue-200 dark:border-blue-800 rounded-xl px-4 py-3 focus:ring-4 focus:ring-blue-500/30 focus:border-blue-500 focus:outline-none cursor-pointer appearance-none bg-no-repeat shadow-sm transition-all pr-4 pl-12"
                      style={{
                        backgroundImage:
                          "url('data:image/svg+xml;charset=US-ASCII,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22292.4%22%20height%3D%22292.4%22%3E%3Cpath%20fill%3D%22%232563EB%22%20d%3D%22M287%2069.4a17.6%2017.6%200%200%200-13-5.4H18.4c-5%200-9.3%201.8-12.9%205.4A17.6%2017.6%200%200%200%200%2082.2c0%205%201.8%209.3%205.4%2012.9l128%20127.9c3.6%203.6%207.8%205.4%2012.8%205.4s9.2-1.8%2012.8-5.4L287%2095c3.5-3.5%205.4-7.8%205.4-12.8%200-5-1.9-9.2-5.5-12.8z%22%2F%3E%3C%2Fsvg%3E')",
                        backgroundPosition: "left 1.25rem center",
                        backgroundSize: "0.8em auto",
                      }}
                    >
                      {sections.map((s) => {
                        const sectionQs = s.questions;
                        const answeredCount = sectionQs.filter((q) => {
                          if (q.section === "tf" || q.section === "mcq")
                            return answers[q.id] !== undefined;
                          return revealed[q.id] || answers[q.id] !== undefined;
                        }).length;
                        return (
                          <option
                            key={s.id}
                            value={s.id}
                            className="text-base text-slate-800 dark:text-slate-200 bg-white dark:bg-slate-800"
                          >
                            {s.label} ({answeredCount}/{sectionQs.length} مجابة)
                          </option>
                        );
                      })}
                    </select>
                  </div>

                  {/* MOBILE SEARCH BAR */}
                  <div className="relative w-full md:hidden">
                    <Search className="absolute right-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
                    <input
                      type="text"
                      placeholder="ابحث في أسئلة هذا القسم..."
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                      className="w-full pl-4 pr-12 py-3 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl focus:ring-2 focus:ring-blue-500 focus:outline-none transition-shadow shadow-sm dark:text-white"
                    />
                  </div>
                </div>

                {filteredQuestions.length === 0 ? (
                  <div className="text-center py-12 text-slate-500 font-medium">
                    لا توجد أسئلة مطابقة للبحث.
                  </div>
                ) : (
                  filteredQuestions.map((q, index) => (
                    <QuestionCard
                      key={q.id}
                      question={q}
                      index={questions.findIndex((x) => x.id === q.id) + 1}
                      answer={answers[q.id]}
                      isRevealed={revealed[q.id]}
                      isDark={isDark}
                      onAnswer={(ans) =>
                        setAnswers((prev) => ({ ...prev, [q.id]: ans }))
                      }
                      onReveal={() =>
                        setRevealed((prev) => ({ ...prev, [q.id]: true }))
                      }
                    />
                  ))
                )}

                {/* FINISH/RESET BUTTONS */}
                <div className="space-y-3 pt-6 border-t border-slate-200 dark:border-slate-700 flex-col sm:flex-row sm:space-y-0 sm:flex sm:gap-4 justify-center mt-8">
                  <button
                    onClick={handleFinish}
                    className="w-full sm:w-auto flex-1 py-4 bg-emerald-500 hover:bg-emerald-600 text-white rounded-xl font-bold shadow-md flex items-center justify-center gap-2"
                  >
                    <CheckCircle className="w-5 h-5" />
                    إنهاء وعرض النتيجة
                  </button>
                  <button
                    onClick={handleReset}
                    className="w-full sm:w-auto flex-1 py-4 bg-white dark:bg-slate-800 text-red-600 dark:text-red-400 rounded-xl font-bold border border-red-200 dark:border-red-900/50 hover:bg-red-50 dark:hover:bg-red-900/20 flex items-center justify-center gap-2"
                  >
                    <RotateCcw className="w-5 h-5" />
                    إعادة الاختبار
                  </button>
                </div>
              </motion.div>
            )}

            {isFinished && (
              <motion.div
                key="result"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="max-w-4xl mx-auto pb-20"
              >
                <ResultDashboard
                  answers={answers}
                  gradableQuestions={gradableQuestions}
                  onReset={handleReset}
                  showAllAnswers={showAllAnswers}
                  onToggleShowAll={() => setShowAllAnswers(!showAllAnswers)}
                  isDark={isDark}
                />

                {/* Review Section */}
                {showAllAnswers && (
                  <div className="mt-12 space-y-12">
                    <h3 className="text-2xl font-bold text-center mb-8">
                      المراجعة الشاملة
                    </h3>
                    {sections.map((section) => (
                      <div key={section.id} className="space-y-6">
                        <div className="sticky top-0 z-20 bg-slate-50/90 dark:bg-slate-900/90 backdrop-blur pb-4 pt-2">
                          <h4 className="text-xl font-bold text-blue-600 dark:text-blue-400 border-b-2 border-blue-200 dark:border-blue-900/50 pb-2 inline-block">
                            {section.label}
                          </h4>
                        </div>
                        {section.questions.map((q) => (
                          <QuestionCard
                            key={q.id}
                            question={q}
                            index={
                              questions.findIndex((x) => x.id === q.id) + 1
                            }
                            answer={answers[q.id]}
                            isRevealed={true} // Force reveal all
                            isDark={isDark}
                            readOnly={true}
                            onAnswer={() => {}}
                            onReveal={() => {}}
                          />
                        ))}
                      </div>
                    ))}
                  </div>
                )}
              </motion.div>
            )}
          </AnimatePresence>
        </main>
      </div>

      <footer className="flex-none bg-white dark:bg-slate-800 border-t border-slate-200 dark:border-slate-700 px-8 py-3 text-center sm:text-right text-xs text-slate-400 font-medium z-10 transition-colors">
        <p>© 2026 جميع الحقوق محفوظة - إعداد المهندس محمد أبوغفة</p>
      </footer>
    </div>
  );
}

// ==========================================
// Sub-Components
// ==========================================

function QuestionCard({
  question,
  index,
  answer,
  isRevealed,
  isDark,
  onAnswer,
  onReveal,
  readOnly = false,
}: {
  question: Question;
  index: number;
  answer: any;
  isRevealed: boolean;
  isDark: boolean;
  onAnswer: (ans: any) => void;
  onReveal: () => void;
  readOnly?: boolean;
}) {
  const hasAnswered = answer !== undefined;

  // Render Code Block helper
  const renderCode = (codeStr: string) => (
    <div className="mt-4 mb-6 rounded-2xl border border-slate-300 dark:border-slate-700 shadow-md overflow-hidden dir-ltr bg-white dark:bg-[#1e1e1e]">
      {/* Mac Window Header */}
      <div className="bg-slate-100 dark:bg-[#2d2d2d] px-4 py-3 flex items-center gap-2 border-b border-slate-200 dark:border-slate-700">
        <div className="w-3 h-3 rounded-full bg-red-400"></div>
        <div className="w-3 h-3 rounded-full bg-yellow-400"></div>
        <div className="w-3 h-3 rounded-full bg-green-400"></div>
      </div>
      {/* Code Text */}
      <div className="p-4 sm:p-6 font-mono text-sm leading-relaxed overflow-x-auto bg-slate-50 dark:bg-[#1e1e1e]">
        <SyntaxHighlighter
          language="python"
          style={isDark ? atomDark : vs}
          customStyle={{
            margin: 0,
            padding: 0,
            fontSize: "0.875rem",
            fontFamily: "var(--font-mono)",
            background: "transparent",
          }}
        >
          {codeStr}
        </SyntaxHighlighter>
      </div>
    </div>
  );

  return (
    <div className="bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-3xl p-6 sm:p-8 shadow-sm">
      <div className="flex gap-4">
        <div className="hidden sm:flex flex-shrink-0 w-10 h-10 rounded-full bg-blue-50 dark:bg-blue-900/50 text-blue-600 dark:text-blue-300 font-bold items-center justify-center border border-blue-100 dark:border-blue-800/50">
          {index}
        </div>
        <div className="flex-1 w-full overflow-hidden">
          <div className="flex justify-between items-start mb-4">
            <span className="px-3 py-1 bg-indigo-50 dark:bg-indigo-900/30 text-indigo-600 dark:text-indigo-400 text-xs font-bold rounded-full">
              سؤال {index}
            </span>
          </div>
          <p className="text-lg font-bold mb-6 text-slate-800 dark:text-slate-200 leading-relaxed break-words">
            {question.question}
          </p>

          {question.code && renderCode(question.code)}

          <div className="mt-6">
            {/* TF SECTION */}
            {question.section === "tf" && (
              <div className="flex flex-col sm:flex-row gap-3">
                <button
                  disabled={readOnly || hasAnswered}
                  onClick={() => onAnswer(true)}
                  className={cn(
                    "flex-1 py-3 rounded-xl font-bold border-2 transition-all",
                    !hasAnswered
                      ? "border-slate-200 hover:border-blue-500 hover:bg-blue-50 dark:border-slate-700 dark:hover:border-blue-500 dark:hover:bg-blue-900/20"
                      : "",
                    hasAnswered && answer === true && question.answer === true
                      ? "bg-emerald-100 border-emerald-500 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400"
                      : "",
                    hasAnswered && answer === true && question.answer === false
                      ? "bg-red-100 border-red-500 text-red-700 dark:bg-red-900/30 dark:text-red-400"
                      : "",
                    hasAnswered && answer === false && question.answer === true
                      ? "bg-emerald-50 border-emerald-300/50 text-emerald-600/50 dark:bg-emerald-900/10 dark:text-emerald-500/50"
                      : "", // Show correct if wrong selected
                    hasAnswered &&
                      answer === undefined &&
                      readOnly &&
                      question.answer === true
                      ? "bg-emerald-100 border-emerald-500 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400"
                      : "",
                    hasAnswered && answer !== true && !readOnly
                      ? "opacity-50"
                      : "",
                  )}
                >
                  صح
                </button>
                <button
                  disabled={readOnly || hasAnswered}
                  onClick={() => onAnswer(false)}
                  className={cn(
                    "flex-1 py-3 rounded-xl font-bold border-2 transition-all",
                    !hasAnswered
                      ? "border-slate-200 hover:border-blue-500 hover:bg-blue-50 dark:border-slate-700 dark:hover:border-blue-500 dark:hover:bg-blue-900/20"
                      : "",
                    hasAnswered && answer === false && question.answer === false
                      ? "bg-emerald-100 border-emerald-500 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400"
                      : "",
                    hasAnswered && answer === false && question.answer === true
                      ? "bg-red-100 border-red-500 text-red-700 dark:bg-red-900/30 dark:text-red-400"
                      : "",
                    hasAnswered && answer === true && question.answer === false
                      ? "bg-emerald-50 border-emerald-300/50 text-emerald-600/50 dark:bg-emerald-900/10 dark:text-emerald-500/50"
                      : "", // Show correct if wrong selected
                    hasAnswered &&
                      answer === undefined &&
                      readOnly &&
                      question.answer === false
                      ? "bg-emerald-100 border-emerald-500 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400"
                      : "",
                    hasAnswered && answer !== false && !readOnly
                      ? "opacity-50"
                      : "",
                  )}
                >
                  خطأ
                </button>
              </div>
            )}

            {/* MCQ SECTION */}
            {question.section === "mcq" && (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {question.options.map((opt, i) => {
                  const isCorrect = i === question.answerIndex;
                  const isSelected = answer === i;

                  let btnStateClass =
                    "border-slate-200 hover:border-blue-500 hover:bg-blue-50 dark:border-slate-700 dark:hover:border-blue-500 dark:hover:bg-blue-900/20";

                  if (hasAnswered) {
                    if (isSelected && isCorrect)
                      btnStateClass =
                        "bg-emerald-100 border-emerald-500 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400 font-bold";
                    else if (isSelected && !isCorrect)
                      btnStateClass =
                        "bg-red-100 border-red-500 text-red-700 dark:bg-red-900/30 dark:text-red-400 font-bold";
                    else if (!isSelected && isCorrect)
                      btnStateClass =
                        "bg-emerald-50 border-emerald-300 border-dashed text-emerald-600 dark:bg-emerald-900/10 dark:text-emerald-400 dark:border-emerald-800";
                    // Show correct answer
                    else
                      btnStateClass =
                        "opacity-40 border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800/50 scale-95";
                  }

                  return (
                    <button
                      key={i}
                      disabled={readOnly || hasAnswered}
                      onClick={() => onAnswer(i)}
                      className={cn(
                        "text-right px-4 py-3 rounded-xl border-2 transition-all flex items-center justify-between min-h-[56px]",
                        btnStateClass,
                      )}
                    >
                      <span className="leading-tight dir-rtl font-mono text-sm sm:text-base pr-2">
                        {opt}
                      </span>
                      {hasAnswered && isCorrect && (
                        <CheckCircle className="w-5 h-5 flex-shrink-0 text-emerald-500" />
                      )}
                    </button>
                  );
                })}
              </div>
            )}

            {/* CODING SECTIONS */}
            {(question.section === "predict" ||
              question.section === "correct" ||
              question.section === "write") && (
              <div className="space-y-4">
                {/* User input area - optional since it's just for their own tracking, 
                    but good to have a simple textarea so they can "try" before revealing */}
                {!isRevealed && !readOnly && (
                  <div className="relative">
                    <textarea
                      placeholder="اكتب محاولتك هنا (اختياري)..."
                      value={answer || ""}
                      onChange={(e) => onAnswer(e.target.value)}
                      className="w-full h-32 p-4 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl font-mono text-sm focus:ring-2 focus:ring-blue-500 focus:outline-none dir-ltr text-left resize-y"
                    ></textarea>
                  </div>
                )}

                {!isRevealed && !readOnly ? (
                  <button
                    onClick={onReveal}
                    className="w-full sm:w-auto px-6 py-3 bg-slate-800 hover:bg-slate-700 dark:bg-slate-700 dark:hover:bg-slate-600 text-white rounded-xl shadow-md transition-colors flex items-center justify-center gap-2 font-semibold"
                  >
                    <Eye className="w-5 h-5" />
                    عرض الإجابة النموذجية
                  </button>
                ) : (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: "auto" }}
                    className="bg-emerald-50 dark:bg-emerald-900/20 border border-emerald-200 dark:border-emerald-800 rounded-xl overflow-hidden"
                  >
                    <div className="bg-emerald-100 dark:bg-emerald-900/40 px-4 py-2 border-b border-emerald-200 dark:border-emerald-800 flex items-center gap-2">
                      <CheckCircle className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
                      <span className="font-bold text-emerald-800 dark:text-emerald-300 text-sm">
                        الإجابة النموذجية:
                      </span>
                    </div>
                    {renderCode(question.correctCode)}
                  </motion.div>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

function ResultDashboard({
  answers,
  gradableQuestions,
  onReset,
  showAllAnswers,
  onToggleShowAll,
  isDark,
}: any) {
  let correctCount = 0;
  let wrongCount = 0;
  let unansweredCount = 0;

  gradableQuestions.forEach((q: any) => {
    const ans = answers[q.id];
    if (ans === undefined) {
      unansweredCount++;
    } else if (q.section === "tf") {
      if (ans === q.answer) correctCount++;
      else wrongCount++;
    } else if (q.section === "mcq") {
      if (ans === q.answerIndex) correctCount++;
      else wrongCount++;
    }
  });

  const total = gradableQuestions.length;
  const percentage = Math.round((correctCount / total) * 100) || 0;

  let levelText = "";
  let levelColor = "";

  if (percentage >= 90) {
    levelText = "ممتاز جداً 🏆";
    levelColor = "text-emerald-500";
  } else if (percentage >= 80) {
    levelText = "جيد جداً 🌟";
    levelColor = "text-blue-500";
  } else if (percentage >= 65) {
    levelText = "جيد 👍";
    levelColor = "text-yellow-500";
  } else if (percentage >= 50) {
    levelText = "مقبول 🤔";
    levelColor = "text-orange-500";
  } else {
    levelText = "يحتاج مراجعة 📚";
    levelColor = "text-red-500";
  }

  const data = {
    labels: ["إجابات صحيحة", "إجابات خاطئة", "لم يتم الإجابة"],
    datasets: [
      {
        data: [correctCount, wrongCount, unansweredCount],
        backgroundColor: [
          isDark ? "#10b981" : "#34d399",
          isDark ? "#ef4444" : "#f87171",
          isDark ? "#475569" : "#cbd5e1",
        ],
        borderWidth: 0,
      },
    ],
  };

  const chartOptions = {
    plugins: {
      legend: {
        position: "bottom" as const,
        labels: {
          color: isDark ? "#f8fafc" : "#0f172a",
          font: { family: "Tajawal", size: 14 },
        },
      },
    },
    cutout: "70%",
    maintainAspectRatio: false,
  };

  return (
    <div className="bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-3xl shadow-xl p-8 mb-8">
      <div className="text-center mb-10">
        <h2 className="text-3xl font-bold mb-2">نتيجة التقييم النهائي</h2>
        <p className="text-slate-500">
          هذا التقييم يشمل أسئلة (صح وخطأ) و (اختيار من متعدد) فقط، وعددها{" "}
          {total} سؤال.
        </p>
      </div>

      <div className="flex flex-col md:flex-row items-center justify-center gap-12">
        <div className="w-64 h-64 relative">
          <Pie data={data} options={chartOptions} />
          <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none pb-8">
            <span className="text-4xl font-black">{percentage}%</span>
          </div>
        </div>

        <div className="flex flex-col gap-6 w-full max-w-sm">
          <div className="bg-slate-50 dark:bg-slate-800/50 p-6 rounded-2xl flex items-center justify-between border border-slate-200 dark:border-slate-700">
            <span className="font-bold text-lg">المستوى:</span>
            <span className={cn("text-2xl font-black", levelColor)}>
              {levelText}
            </span>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="bg-emerald-50 dark:bg-emerald-900/20 border border-emerald-100 dark:border-emerald-900/50 p-4 rounded-2xl text-center">
              <div className="text-3xl font-black text-emerald-600 dark:text-emerald-400 mb-1">
                {correctCount}
              </div>
              <div className="text-sm font-semibold text-emerald-800 dark:text-emerald-500">
                صحيحة
              </div>
            </div>
            <div className="bg-red-50 dark:bg-red-900/20 border border-red-100 dark:border-red-900/50 p-4 rounded-2xl text-center">
              <div className="text-3xl font-black text-red-600 dark:text-red-400 mb-1">
                {wrongCount}
              </div>
              <div className="text-sm font-semibold text-red-800 dark:text-red-500">
                خاطئة
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="mt-12 flex flex-col sm:flex-row gap-4 justify-center border-t border-slate-200 dark:border-slate-700 pt-8">
        <button
          onClick={() => window.print()}
          className="px-8 py-4 rounded-xl bg-purple-600 hover:bg-purple-700 text-white font-bold transition-all flex items-center justify-center gap-2 shadow-lg shadow-purple-500/20"
        >
          <BookOpen className="w-5 h-5" />
          طباعة / حفظ PDF
        </button>
        <button
          onClick={onToggleShowAll}
          className="px-8 py-4 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold transition-all flex items-center justify-center gap-2 shadow-lg shadow-blue-500/20"
        >
          <Eye className="w-5 h-5" />
          {showAllAnswers
            ? "إخفاء الإجابات النموذجية"
            : "إظهار جميع الإجابات النموذجية"}
        </button>
        <button
          onClick={onReset}
          className="px-8 py-4 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-800 dark:text-white font-bold transition-all flex items-center justify-center gap-2"
        >
          <RotateCcw className="w-5 h-5" />
          إعادة الاختبار
        </button>
      </div>
    </div>
  );
}
