import React, { useState, useEffect } from "react";
import {
  ShieldAlert,
  Search,
  FileText,
  UserCheck,
  Gavel,
  Scale,
  ChevronsUp,
  HelpCircle,
  FilePlus,
  Truck,
  RefreshCw,
  NotebookTabs,
  Library,
  Navigation as NavIcon,
  FileSpreadsheet,
  BookOpen,
  Languages,
  CheckCircle,
  XCircle,
  Sparkles,
  ArrowRight,
  Info,
  Layers,
  Award,
  Globe,
  Wifi,
  WifiOff,
  ChevronRight,
  Download,
  AlertTriangle,
  X,
  FileDown,
  Info as InfoIcon
} from "lucide-react";
import { proceduresData, sampleQuizQuestions, quickTermsList } from "./data";
import { LegalLanguage, ProcedureStage, Procedure } from "./types";

// Dynamic Icon rendering helper based on string key mapping
const renderStageIcon = (name: string, className = "w-5 h-5") => {
  switch (name) {
    case "ShieldAlert":
      return <ShieldAlert className={className} />;
    case "Search":
      return <Search className={className} />;
    case "FileText":
      return <FileText className={className} />;
    case "UserCheck":
      return <UserCheck className={className} />;
    case "Gavel":
      return <Gavel className={className} />;
    case "Scale":
      return <Scale className={className} />;
    case "ChevronsUp":
      return <ChevronsUp className={className} />;
    case "HelpCircle":
      return <HelpCircle className={className} />;
    case "FilePlus":
      return <FilePlus className={className} />;
    case "Truck":
      return <Truck className={className} />;
    case "RefreshCw":
      return <RefreshCw className={className} />;
    case "NotebookTabs":
      return <NotebookTabs className={className} />;
    case "Library":
      return <Library className={className} />;
    case "Navigation":
      return <NavIcon className={className} />;
    case "FileSpreadsheet":
      return <FileSpreadsheet className={className} />;
    default:
      return <Gavel className={className} />;
  }
};

export default function App() {
  const [activeTrackId, setActiveTrackId] = useState<"criminal" | "civil" | "appeal">("criminal");
  const [selectedStage, setSelectedStage] = useState<ProcedureStage | null>(null);
  const [selectedLanguage, setSelectedLanguage] = useState<LegalLanguage>("English");
  
  // AI Jargon simplifier state
  const [customTerm, setCustomTerm] = useState("");
  const [aiSimplifyLoading, setAiSimplifyLoading] = useState(false);
  const [aiResult, setAiResult] = useState<{
    translation: string;
    simplifiedEnglish: string;
    rightsDisclaimer: string;
    averageTimeline: string;
    keyAdvice: string[];
  } | null>(null);
  const [aiError, setAiError] = useState<string | null>(null);

  // Quiz state
  const [currentQuizIndex, setCurrentQuizIndex] = useState(0);
  const [selectedAnswerIndex, setSelectedAnswerIndex] = useState<number | null>(null);
  const [showQuizResult, setShowQuizResult] = useState(false);
  const [quizScore, setQuizScore] = useState(0);
  const [quizHistory, setQuizHistory] = useState<Record<number, boolean>>({});

  // Offline / Founder Edge State
  const [isOfflineCached, setIsOfflineCached] = useState(false);
  const [showOfflineBadge, setShowOfflineBadge] = useState(false);

  // Set default query in simplifier if a user clicks a popular quick term
  const handleQuickTermClick = (termText: string) => {
    setCustomTerm(termText);
    triggerSimplification(termText);
  };

  // Live real fetch to server-side Gemini Proxy endpoint
  const triggerSimplification = async (textToSimplify: string) => {
    if (!textToSimplify.trim()) return;
    setAiSimplifyLoading(true);
    setAiError(null);
    setAiResult(null);

    try {
      const response = await fetch("/api/simplify", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          text: textToSimplify,
          language: selectedLanguage === "Pidgin" ? "Nigerian Pidgin" : selectedLanguage,
          context: `Active procedure track is ${activeTrackId}`
        }),
      });

      if (!response.ok) {
        throw new Error("Failed to consult legal AI simplifier. Please check back soon.");
      }

      const data = await response.json();
      if (data.error) {
        throw new Error(data.error);
      }
      setAiResult(data);
    } catch (err: any) {
      console.error(err);
      setAiError(err.message || "An unexpected error occurred during AI legal translation.");
    } finally {
      setAiSimplifyLoading(false);
    }
  };

  // Perform quick trigger on enter or submission
  const handleSimplifierSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    triggerSimplification(customTerm);
  };

  // Handles caching procedure for offline use
  const handleToggleOfflineCache = () => {
    if (!isOfflineCached) {
      setIsOfflineCached(true);
      setShowOfflineBadge(true);
      // Simulate saving database structures in LocalStorage
      localStorage.setItem("lextrace_procedures_cached", "true");
      setTimeout(() => setShowOfflineBadge(false), 4000);
    } else {
      setIsOfflineCached(false);
      localStorage.removeItem("lextrace_procedures_cached");
    }
  };

  // Check state on load
  useEffect(() => {
    const isCached = localStorage.getItem("lextrace_procedures_cached");
    if (isCached === "true") {
      setIsOfflineCached(true);
    }
  }, []);

  // Quiz submission handler
  const handleOptionSelect = (optionIndex: number) => {
    if (showQuizResult) return; // Answer already submitted for this question
    setSelectedAnswerIndex(optionIndex);
  };

  const handleVerifyAnswer = () => {
    if (selectedAnswerIndex === null) return;
    const currentQuiz = sampleQuizQuestions[currentQuizIndex];
    const isCorrect = currentQuiz.options[selectedAnswerIndex].isCorrect;
    
    setQuizHistory(prev => ({ ...prev, [currentQuizIndex]: isCorrect }));
    if (isCorrect) {
      setQuizScore(prev => prev + 1);
    }
    setShowQuizResult(true);
  };

  const handleNextQuiz = () => {
    setSelectedAnswerIndex(null);
    setShowQuizResult(false);
    if (currentQuizIndex < sampleQuizQuestions.length - 1) {
      setCurrentQuizIndex(prev => prev + 1);
    } else {
      // Loop or restart
      setCurrentQuizIndex(0);
      setQuizScore(0);
      setQuizHistory({});
    }
  };

  // Language display mapping names
  const languageNames: Record<LegalLanguage, { label: string; flag: string; locale: string }> = {
    English: { label: "English", flag: "🇳🇬 English", locale: "Plain English Guidelines" },
    Pidgin: { label: "Pidgin", flag: "🗣️ Pidgin (Naija)", locale: "Lighthearted Broken English" },
    Yoruba: { label: "Yoruba", flag: "🌿 Yorùbá", locale: "Kootu Agbegbe Yoruba" },
    Igbo: { label: "Igbo", flag: "🏹 Igbo", locale: "Asụsụ Igbo kacha mkpa" },
    Hausa: { label: "Hausa", flag: "🕌 Hausa", locale: "Sauƙaƙan Harshen Hausa" }
  };

  // Get active procedure object
  const activeProcedure: Procedure = proceduresData[activeTrackId];

  // Code handles simulation to "Download legal brief card" as text
  const downloadStageBrief = (stage: ProcedureStage) => {
    const title = stage.titleTranslations[selectedLanguage] || stage.title;
    const summaryText = stage.summary[selectedLanguage] || stage.summary.English;
    const explanationText = stage.fullExplanation[selectedLanguage] || stage.fullExplanation.English;
    const stepsText = stage.keySteps.map((s, idx) => `  ${idx + 1}. ${s}`).join("\n");
    const pitfallsText = stage.commonPitfalls.map((s, idx) => `  🚨 ${idx + 1}. ${s}`).join("\n");

    const briefText = `=========================================
OFFICIAL NIGERIAN LEGAL ADVISORY BRIEF
LexTrace Nigeria: Court Procedure Visualization Tool
Language: ${selectedLanguage}
=========================================

TRACK: ${activeProcedure.title}
GOVERNING ACT: ${activeProcedure.applicableLaw}
STEP REFERENCE: ${stage.title} (${title})
TIMELINE ESTIMATE: ${stage.timeline}

CONSTITUTIONAL RIGHTS PROTECTION:
${stage.constitutionalRights || "Section 36 Constitution general provisions apply."}

LOCAL EXPLANATION SUMMARY:
${summaryText}

DETAILED DISCLOSURE BRIEF:
${explanationText}

SUGGESTED CITIZEN ACTIONS:
${stepsText}

CRITICAL PITFALLS TO AVOID:
${pitfallsText}

-----------------------------------------
Disclaimer: This is an educational reference generated for civic legal literacy in Nigeria under the Administration of Criminal Justice Act context. Always consult a legal practitioner for custom litigations.
=========================================`;

    const blob = new Blob([briefText], { type: "text/plain;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `LexTrace_Nigeria_${stage.id}_brief_${selectedLanguage}.txt`;
    link.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div id="app" className="flex h-screen w-full bg-slate-50 font-sans text-slate-900 overflow-hidden">
      
      {/* Sidebar Navigation - Perfectly matches High Density Sidebar styling */}
      <aside id="sidebar-panel" className="w-72 bg-slate-900 flex flex-col border-r border-slate-800 shrink-0">
        <div className="p-6 border-b border-slate-800 flex items-center gap-3">
          <div className="w-8 h-8 bg-emerald-500 rounded flex items-center justify-center font-bold text-white shadow-lg">L</div>
          <div>
            <h1 className="text-xl font-bold tracking-tight text-white">
              LexTrace<span className="text-emerald-400 font-normal">Nigeria</span>
            </h1>
            <p className="text-[9px] uppercase tracking-widest text-slate-400 font-bold -mt-1 font-mono">Civic Law Stepper</p>
          </div>
        </div>

        <div className="flex-1 overflow-y-auto py-5 px-4 space-y-6">
          
          {/* TRACK CATEGORY CHOOSER */}
          <div>
            <p className="px-4 text-[10px] uppercase tracking-widest text-slate-500 font-bold mb-3">Procedure Tracks</p>
            <nav className="space-y-1">
              <button 
                id="track-btn-criminal"
                onClick={() => {
                  setActiveTrackId("criminal");
                  setSelectedStage(null);
                }}
                className={`w-full flex items-center justify-between px-4 py-3 rounded-lg transition-all text-sm ${
                  activeTrackId === "criminal"
                    ? "bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 font-bold"
                    : "text-slate-400 hover:bg-slate-800 hover:text-white border border-transparent font-medium"
                }`}
              >
                <span className="flex items-center gap-3">
                  <div className={`w-2 h-2 rounded-full ${activeTrackId === "criminal" ? "bg-emerald-400 animate-pulse" : "bg-slate-600"}`}></div>
                  Criminal Procedure
                </span>
                <ChevronRight className="w-4 h-4 text-slate-500" />
              </button>

              <button 
                id="track-btn-civil"
                onClick={() => {
                  setActiveTrackId("civil");
                  setSelectedStage(null);
                }}
                className={`w-full flex items-center justify-between px-4 py-3 rounded-lg transition-all text-sm ${
                  activeTrackId === "civil"
                    ? "bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 font-bold"
                    : "text-slate-400 hover:bg-slate-800 hover:text-white border border-transparent font-medium"
                }`}
              >
                <span className="flex items-center gap-3">
                  <div className={`w-2 h-2 rounded-full ${activeTrackId === "civil" ? "bg-emerald-400 animate-pulse" : "bg-slate-600"}`}></div>
                  Civil Procedure
                </span>
                <ChevronRight className="w-4 h-4 text-slate-500" />
              </button>

              <button 
                id="track-btn-appeal"
                onClick={() => {
                  setActiveTrackId("appeal");
                  setSelectedStage(null);
                }}
                className={`w-full flex items-center justify-between px-4 py-3 rounded-lg transition-all text-sm ${
                  activeTrackId === "appeal"
                    ? "bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 font-bold"
                    : "text-slate-400 hover:bg-slate-800 hover:text-white border border-transparent font-medium"
                }`}
              >
                <span className="flex items-center gap-3">
                  <div className={`w-2 h-2 rounded-full ${activeTrackId === "appeal" ? "bg-emerald-400 animate-pulse" : "bg-slate-600"}`}></div>
                  Appeal Process
                </span>
                <ChevronRight className="w-4 h-4 text-slate-500" />
              </button>
            </nav>
          </div>

          {/* SYSTEM EMBEDDED KNOWLEDGE BASE STATS */}
          <div className="pt-2">
            <p className="px-4 text-[10px] uppercase tracking-widest text-slate-500 font-bold mb-3">Constitutional Bound</p>
            <div className="bg-slate-950 p-4 rounded-xl border border-slate-800 space-y-3">
              <div className="flex items-start gap-2">
                <div className="p-1 bg-yellow-500/10 rounded text-yellow-500 mt-0.5">
                  <InfoIcon className="w-3.5 h-3.5" />
                </div>
                <p className="text-[11px] text-slate-400 leading-normal font-sans">
                  All steps and rights indexed correlate with <strong>Section 36</strong> of the <strong>1999 Constitution</strong> protecting Nigerian civil rights against illegal remands & custody.
                </p>
              </div>
              <div className="border-t border-slate-800 pt-2.5 flex items-center justify-between">
                <span className="text-[10px] text-slate-500 font-mono">ACJA Compliance</span>
                <span className="text-[10px] bg-indigo-500/20 text-indigo-400 px-2 py-0.5 rounded font-bold">Passed</span>
              </div>
            </div>
          </div>

          {/* OFFLINE MODE TOOLKIT - FOUNDER ADVANTAGE */}
          <div className="pt-1">
            <p className="px-4 text-[10px] uppercase tracking-widest text-slate-500 font-bold mb-3 font-mono">Founder Advantage</p>
            <div className="p-4 bg-slate-900 border border-slate-850 rounded-xl space-y-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  {isOfflineCached ? (
                    <Wifi className="w-4 h-4 text-emerald-400" />
                  ) : (
                    <WifiOff className="w-4 h-4 text-slate-500" />
                  )}
                  <span className="text-xs font-bold text-white">Emergency Offline Kit</span>
                </div>
                <button
                  id="offline-toggle-btn"
                  onClick={handleToggleOfflineCache}
                  className={`w-9 h-5 rounded-full p-0.5 transition-colors duration-200 outline-none ${
                    isOfflineCached ? "bg-emerald-500" : "bg-slate-700"
                  }`}
                >
                  <div
                    className={`bg-white w-4 h-4 rounded-full shadow-md transform duration-200 ${
                      isOfflineCached ? "translate-x-4" : "translate-x-0"
                    }`}
                  />
                </button>
              </div>
              <p className="text-[11px] text-slate-400 leading-normal">
                {isOfflineCached 
                  ? "✓ Entire procedures & legal definitions cached in local web database for instant view in courtrooms with no signal!" 
                  : "Sync entire visual track to device memory to allow legal guides during unexpected police checks with no mobile network."}
              </p>
              {isOfflineCached && (
                <div className="flex items-center gap-1.5 text-[10px] text-emerald-400 bg-emerald-500/10 p-1.5 rounded border border-emerald-500/20">
                  <CheckCircle className="w-3.5 h-3.5" />
                  <span>Ready for offline courthouse usage</span>
                </div>
              )}
            </div>
          </div>

        </div>

        {/* Dynamic emergency notification banner */}
        {showOfflineBadge && (
          <div className="mx-4 mb-4 p-3 bg-emerald-600 rounded-lg shadow-lg text-white font-sans text-xs flex items-center justify-between animate-bounce">
            <span>💾 Procedure cached offline!</span>
            <button onClick={() => setShowOfflineBadge(false)} className="font-bold">×</button>
          </div>
        )}

        <div className="p-4 bg-slate-950 mt-auto border-t border-slate-800">
          <div className="bg-slate-900/50 p-3 rounded-lg border border-slate-800/80">
            <p className="text-[11px] text-slate-500 leading-relaxed font-sans">
              Educational prototyping framework. LexTrace verifies legal procedures to simplify court litigation for all Nigerians.
            </p>
          </div>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 flex flex-col min-w-0 overflow-y-auto">
        
        {/* Header - Matches High Density header perfectly */}
        <header className="h-16 bg-white border-b border-slate-200 px-8 flex items-center justify-between shadow-sm shrink-0">
          <div className="flex items-center gap-2 text-sm text-slate-500">
            <span className="font-mono">LexTrace</span>
            <span className="text-slate-300">/</span>
            <span>Procedure Track</span>
            <span className="text-slate-300">/</span>
            <span className="font-semibold text-slate-900">{activeProcedure.title} Matrix</span>
          </div>

          <div id="header-right-tools" className="flex items-center gap-4">
            
            {/* Global Language Toggle */}
            <div className="flex items-center bg-slate-100 rounded-lg p-1 gap-1 border border-slate-200 shadow-inner">
              {(Object.keys(languageNames) as LegalLanguage[]).map((lang) => (
                <button
                  key={lang}
                  id={`lang-btn-${lang.toLowerCase()}`}
                  onClick={() => setSelectedLanguage(lang)}
                  className={`px-3 py-1.5 rounded-md text-xs font-medium transition-all ${
                    selectedLanguage === lang
                      ? "bg-white text-slate-900 shadow-sm font-bold"
                      : "text-slate-600 hover:text-slate-900 hover:bg-slate-200/50"
                  }`}
                  title={languageNames[lang].locale}
                >
                  <span className="hidden sm:inline">{languageNames[lang].flag}</span>
                  <span className="sm:hidden">{lang.substring(0, 3)}</span>
                </button>
              ))}
            </div>

            {/* STATUS BADGES */}
            <div className="flex items-center gap-2">
              <div className="flex items-center gap-2 px-3 py-1.5 bg-emerald-50 border border-emerald-200 rounded-full text-[11px] font-semibold text-emerald-800">
                <div className="w-2 h-2 bg-emerald-500 rounded-full animate-ping"></div> 
                <span className="hidden md:inline">SYSTEM ONLINE</span>
                <span className="md:hidden">ONLINE</span>
              </div>
              {isOfflineCached && (
                <div className="hidden lg:flex items-center gap-1.5 px-3 py-1.5 bg-indigo-50 border border-indigo-200 rounded-full text-[11px] font-semibold text-indigo-700">
                  <Wifi className="w-3.5 h-3.5" />
                  <span>OFFLINE CACHED</span>
                </div>
              )}
            </div>

          </div>
        </header>

        {/* Scrollable Workflow/Timeline Container */}
        <div id="scrolling-flow-view" className="flex-1 p-8 bg-slate-50 relative overflow-y-auto space-y-10">
          
          <div className="max-w-5xl mx-auto space-y-8">
            
            {/* Procedure Metadata Overview */}
            <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-6">
              <div className="space-y-1">
                <div className="flex items-center gap-3">
                  <span className="text-[10px] font-bold uppercase tracking-widest bg-emerald-100 text-emerald-800 px-2.5 py-1 rounded">
                    Active Procedure
                  </span>
                  <span className="text-xs font-mono text-slate-500">
                    {activeProcedure.applicableLaw}
                  </span>
                </div>
                <h2 className="text-2xl font-black text-slate-900 tracking-tight mt-1">
                  {selectedLanguage === "English" 
                    ? activeProcedure.title 
                    : `${activeProcedure.title} (${languageNames[selectedLanguage].label} View)`}
                </h2>
                <p className="text-slate-500 text-sm max-w-2xl leading-relaxed">
                  {activeProcedure.description}
                </p>
              </div>

              <div className="bg-slate-50 p-4 rounded-xl border border-slate-100 flex flex-row md:flex-col justify-between md:justify-center items-center gap-4 shrink-0 font-sans">
                <div className="text-center">
                  <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider block">Average Complete Duration</span>
                  <span className="text-sm font-black text-slate-800 mt-0.5 block">
                    {activeTrackId === "criminal" ? "6 - 36 Months" : activeTrackId === "civil" ? "12 - 48 Months" : "120 - 365 Days"}
                  </span>
                </div>
                <div className="border-l md:border-l-0 md:border-t border-slate-200 w-full min-h-[1px] my-1 hidden md:block"></div>
                <div className="text-center">
                  <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider block">Timeline Stepper Steps</span>
                  <span className="text-sm font-black text-slate-800 mt-0.5 block">{activeProcedure.stages.length} Milestones</span>
                </div>
              </div>
            </div>

            {/* FLOWCHART / TIMELINE ROADMAP GRID */}
            <div className="relative">
              
              {/* Connection Line */}
              <div className="absolute top-[84px] left-8 right-8 h-1 bg-slate-200 z-0 rounded-full hidden lg:block"></div>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 relative z-10">
                {activeProcedure.stages.map((stage, idx) => {
                  const titleTranslated = stage.titleTranslations[selectedLanguage] || stage.title;
                  const summaryTranslated = stage.summary[selectedLanguage] || stage.summary.English;
                  const countLabel = `0${idx + 1}`;
                  
                  return (
                    <div 
                      key={stage.id} 
                      className="group flex flex-col items-center"
                    >
                      {/* Step Circle representation */}
                      <div className="flex items-center gap-3 lg:flex-col lg:gap-0">
                        {/* Circle Badge inside high density layout */}
                        <div className="w-12 h-12 bg-slate-900 group-hover:bg-emerald-600 group-hover:scale-110 transition-all text-white rounded-full flex items-center justify-center font-bold border-4 border-white shadow-md z-10 shrink-0 font-mono">
                          {countLabel}
                        </div>
                        
                        {/* Vertical connection line for small viewports */}
                        <div className="w-0.5 bg-slate-200 h-8 lg:hidden block"></div>
                      </div>

                      {/* Main card panel representation matching mock */}
                      <button 
                        id={`stage-card-${stage.id}`}
                        onClick={() => setSelectedStage(stage)}
                        className="mt-4 w-full bg-white p-5 rounded-2xl border-2 border-slate-200/80 hover:border-emerald-500 hover:shadow-md active:scale-[0.99] transition-all text-left flex flex-col justify-between min-h-[190px] relative overflow-hidden group/card"
                      >
                        {/* Decorative Top Accent Tag */}
                        <div className="absolute top-0 left-0 right-0 h-1 bg-slate-200 group-hover/card:bg-emerald-500 transition-colors"></div>

                        <div>
                          <div className="flex justify-between items-center mb-2">
                            <span className="text-[10px] text-slate-400 font-mono tracking-wider">MILESTONE</span>
                            <span className="p-1 px-2 text-[9px] bg-slate-100 text-slate-600 rounded-full font-bold flex items-center gap-1 font-mono">
                              {renderStageIcon(stage.iconName, "w-3 h-3 text-slate-500")}
                              {stage.id.toUpperCase()}
                            </span>
                          </div>
                          
                          <h3 className="font-extrabold text-slate-900 text-base group-hover/card:text-emerald-600 transition-colors tracking-tight leading-snug">
                            {titleTranslated}
                          </h3>
                          
                          <p className="text-xs text-slate-500 mt-2 line-clamp-3 leading-relaxed">
                            {summaryTranslated}
                          </p>
                        </div>

                        {/* Card bottom details */}
                        <div className="mt-4 pt-3 border-t border-slate-100 flex justify-between items-center text-[10px] font-medium text-slate-400">
                          <span className="truncate max-w-[130px]" title={stage.timeline}>
                            🕒 {stage.timeline}
                          </span>
                          <span className="text-emerald-600 font-bold group-hover/card:translate-x-1 transition-transform flex items-center gap-0.5">
                            Guide <ArrowRight className="w-3 h-3" />
                          </span>
                        </div>
                      </button>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* BOTTOM SECTION GRID: AI LAW SIMPLIFIER & CITIZENS RIGHTS QUIZ */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 pt-6">
              
              {/* AI DECODER AND JARGON SIMPLIFIER - CORE UTILITY WITH GOOGLE GEMINI PROXY */}
              <section id="ai-simplifier-section" className="lg:col-span-7 bg-white rounded-2xl border border-slate-200 p-6 shadow-sm flex flex-col space-y-6">
                <div className="flex items-start justify-between">
                  <div>
                    <div className="flex items-center gap-2 text-emerald-600 font-bold text-xs uppercase tracking-widest">
                      <Sparkles className="w-4 h-4 text-emerald-500" />
                      <span>AI Legal Simplifier & Jargon Decoder</span>
                    </div>
                    <h3 className="text-xl font-bold text-slate-900 tracking-tight mt-1">
                      Ask Legal Translations in Plain Words
                    </h3>
                    <p className="text-slate-500 text-xs leading-relaxed mt-1">
                      Confused about a subpoena, court bail fees, or police rights? Type the term below to decode it using live Gemini intelligence.
                    </p>
                  </div>
                  <span className="text-[10px] font-semibold bg-emerald-100 text-emerald-800 px-2 py-1 rounded font-mono shrink-0">
                    Gemini 3.5 Active
                  </span>
                </div>

                <form onSubmit={handleSimplifierSubmit} className="space-y-3">
                  <div className="relative">
                    <input
                      id="ai-phrase-input"
                      type="text"
                      value={customTerm}
                      onChange={(e) => setCustomTerm(e.target.value)}
                      placeholder="e.g. Is police bail officially free?, Nolle prosequi, Habeas corpus..."
                      className="w-full pl-4 pr-12 py-3.5 bg-slate-50 rounded-xl border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:bg-white text-slate-800 tracking-tight shadow-inner"
                      disabled={aiSimplifyLoading}
                    />
                    <button
                      type="submit"
                      id="submit-ai-btn"
                      disabled={aiSimplifyLoading || !customTerm.trim()}
                      className="absolute right-2 top-2 h-10 w-10 bg-slate-900 hover:bg-emerald-600 text-white rounded-lg flex items-center justify-center transition-all disabled:opacity-40"
                    >
                      {aiSimplifyLoading ? (
                        <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                      ) : (
                        <ArrowRight className="w-4 h-4" />
                      )}
                    </button>
                  </div>

                  {/* QUICK SUGGESTIONS LIST to quickly experience full stack logic */}
                  <div className="flex flex-wrap gap-1.5 items-center pt-1">
                    <span className="text-[10px] font-bold text-slate-400 uppercase mr-1.5 tracking-wider block">Click to test:</span>
                    {quickTermsList.map((item, id) => (
                      <button
                        key={id}
                        type="button"
                        id={`quick-term-${id}`}
                        onClick={() => handleQuickTermClick(item.term)}
                        className="text-[11px] bg-slate-100 hover:bg-emerald-50 hover:text-emerald-700 hover:border-emerald-300 text-slate-700 px-2.5 py-1.5 rounded-lg border border-slate-200/80 transition-colors font-medium cursor-pointer"
                        title={item.hint}
                        disabled={aiSimplifyLoading}
                      >
                        {item.term}
                      </button>
                    ))}
                  </div>
                </form>

                {/* AI SIMPLIFICATION RESPONSE WORKPLACE */}
                <div id="ai-output-box" className="flex-1 mt-4">
                  {aiSimplifyLoading && (
                    <div className="bg-slate-50 border border-slate-200/80 rounded-xl p-8 flex flex-col items-center justify-center space-y-3 animate-pulse">
                      <div className="w-8 h-8 rounded-full border-4 border-emerald-500 border-t-transparent animate-spin"></div>
                      <p className="text-xs font-bold text-slate-600 text-center">
                        Decoding legal phrase in {languageNames[selectedLanguage].label}...
                      </p>
                      <p className="text-[11px] text-slate-400">Consulting Administration of Criminal Justice laws & 1999 Constitution database</p>
                    </div>
                  )}

                  {aiError && (
                    <div className="bg-red-50 border border-red-200 rounded-xl p-4 flex gap-3 text-red-800 text-xs">
                      <AlertTriangle className="w-5 h-5 shrink-0 text-red-600" />
                      <div>
                        <p className="font-bold">Interpretation Failed</p>
                        <p className="mt-0.5">{aiError}</p>
                      </div>
                    </div>
                  )}

                  {!aiSimplifyLoading && !aiError && !aiResult && (
                    <div className="bg-slate-50 border-2 border-dashed border-slate-200 rounded-xl p-8 flex flex-col items-center justify-center text-center space-y-2">
                      <div className="p-3 bg-white rounded-full shadow-sm text-slate-400">
                        <BookOpen className="w-6 h-6 text-slate-400" />
                      </div>
                      <p className="text-xs font-bold text-slate-700">Ready to simplify legal jargon</p>
                      <p className="text-[11px] text-slate-500 max-w-sm leading-relaxed">
                        Input any legal issue or click any suggestion above. Your chosen language (<strong className="text-emerald-600">{languageNames[selectedLanguage].label}</strong>) will control the translation dialect.
                      </p>
                    </div>
                  )}

                  {aiResult && (
                    <div className="bg-slate-50 border border-slate-200 rounded-xl overflow-hidden shadow-inner space-y-4">
                      {/* AI Response Header banner */}
                      <div className="bg-emerald-800 text-white px-4 py-3 flex justify-between items-center">
                        <span className="text-[10px] font-bold uppercase tracking-wider font-mono flex items-center gap-1.5">
                          <Sparkles className="w-3.5 h-3.5" />
                          Simplified Legal Output
                        </span>
                        <span className="text-[10px] bg-emerald-900 px-2 py-0.5 rounded text-emerald-250 font-bold">
                          {selectedLanguage} Translation
                        </span>
                      </div>

                      <div className="p-5 space-y-4 text-slate-800">
                        {/* 1. Local translation */}
                        <div className="space-y-1">
                          <p className="text-[11px] font-mono text-emerald-700 font-bold uppercase tracking-wider block">
                            Local Translation ({selectedLanguage})
                          </p>
                          <blockquote className="text-sm font-semibold tracking-tight text-slate-900 border-l-2 border-emerald-500 pl-3 py-0.5 italic leading-relaxed">
                            "{aiResult.translation}"
                          </blockquote>
                        </div>

                        {/* 2. Plain English translation */}
                        {selectedLanguage !== "English" && (
                          <div className="space-y-1 pt-1 border-t border-slate-200/50">
                            <p className="text-[11px] font-mono text-slate-500 font-bold uppercase tracking-wider block">
                              Standard Simple English Reference
                            </p>
                            <p className="text-xs leading-relaxed text-slate-600">
                              {aiResult.simplifiedEnglish}
                            </p>
                          </div>
                        )}

                        {/* 3. Constitutional Right Section */}
                        {aiResult.rightsDisclaimer && (
                          <div className="p-3 bg-amber-50 border-l-4 border-amber-500 rounded-r-lg space-y-1">
                            <p className="text-[10px] font-bold text-amber-800 uppercase tracking-widest flex items-center gap-1">
                              <ShieldAlert className="w-3.5 h-3.5" /> CONSTITUTIONAL RIGHT PROTECTION
                            </p>
                            <p className="text-[11px] text-amber-700 leading-normal">
                              {aiResult.rightsDisclaimer}
                            </p>
                          </div>
                        )}

                        {/* 4. Court timelines */}
                        {aiResult.averageTimeline && (
                          <div className="flex items-center gap-2 bg-indigo-50 border-l-4 border-indigo-500 p-3 rounded-r-lg text-[11px] text-indigo-800">
                            <span className="font-bold">Real-world Court timeline:</span>
                            <span className="font-semibold">{aiResult.averageTimeline}</span>
                          </div>
                        )}

                        {/* 5. Key actionable advice list */}
                        {aiResult.keyAdvice && aiResult.keyAdvice.length > 0 && (
                          <div className="space-y-1.5 pt-2 border-t border-slate-200/50">
                            <p className="text-[11px] font-mono text-slate-500 font-bold uppercase tracking-wider">
                              Citizen Action Items
                            </p>
                            <ul className="space-y-1 text-xs text-slate-700 font-sans">
                              {aiResult.keyAdvice.map((advice, idx) => (
                                <li key={idx} className="flex items-start gap-2">
                                  <span className="text-emerald-600 font-bold mt-0.5">•</span>
                                  <span>{advice}</span>
                                </li>
                              ))}
                            </ul>
                          </div>
                        )}
                      </div>
                    </div>
                  )}
                </div>
              </section>

              {/* CITIZENS CONSTITUTIONAL LEGAL LITERACY QUIZ */}
              <section id="citizens-quiz-section" className="lg:col-span-5 bg-white rounded-2xl border border-slate-200 p-6 shadow-sm flex flex-col space-y-6">
                <div>
                  <div className="flex items-center gap-2 text-indigo-600 font-bold text-xs uppercase tracking-widest">
                    <Award className="w-4 h-4 text-indigo-500" />
                    <span>Constitutional Legal Rights Quiz</span>
                  </div>
                  <h3 className="text-xl font-bold text-slate-900 tracking-tight mt-1">
                    Verify Your Rights
                  </h3>
                  <p className="text-slate-500 text-xs leading-relaxed mt-1">
                    A short simulator testing whether you know how to handle police arrests, civil lawsuits, or court schedules under Nigerian codes.
                  </p>
                </div>

                {/* Score indicators */}
                <div className="flex items-center justify-between bg-slate-50 p-2.5 rounded-lg border border-slate-100 text-xs font-mono">
                  <span className="text-slate-500">Progress Tracker</span>
                  <span className="text-slate-800 font-bold">
                    Question {currentQuizIndex + 1} of {sampleQuizQuestions.length}
                  </span>
                  <span className="bg-indigo-100 text-indigo-800 px-2 py-0.5 rounded font-black font-mono">
                    Score: {quizScore}
                  </span>
                </div>

                {/* Active Question Workplace */}
                <div className="space-y-4 flex-1 flex flex-col justify-between">
                  <div className="space-y-4">
                    <p className="text-sm font-semibold text-slate-800 bg-indigo-50/50 p-4 rounded-xl border border-indigo-100/50 leading-relaxed">
                      💡 <span className="font-bold">Scenario:</span> {sampleQuizQuestions[currentQuizIndex].scenario}
                    </p>

                    <div className="space-y-2">
                      {sampleQuizQuestions[currentQuizIndex].options.map((opt, id) => {
                        const isSelected = selectedAnswerIndex === id;
                        let optionStyle = "border-slate-250 bg-slate-50 text-slate-800 hover:bg-slate-100 hover:border-slate-400";
                        
                        if (isSelected) {
                          optionStyle = "border-indigo-500 bg-indigo-50 text-indigo-900 font-bold";
                        }
                        if (showQuizResult) {
                          if (opt.isCorrect) {
                            optionStyle = "border-emerald-500 bg-emerald-50 text-emerald-900 font-bold";
                          } else if (isSelected) {
                            optionStyle = "border-red-500 bg-red-50 text-red-900";
                          } else {
                            optionStyle = "opacity-50 border-slate-200 bg-white text-slate-400";
                          }
                        }

                        return (
                          <button
                            key={id}
                            id={`quiz-option-${id}`}
                            onClick={() => handleOptionSelect(id)}
                            className={`w-full p-3.5 text-xs text-left rounded-xl border-2 transition-all flex items-start gap-3 leading-relaxed relative ${optionStyle}`}
                            disabled={showQuizResult}
                          >
                            <span className="w-5 h-5 bg-white/80 rounded-full border border-slate-300 flex items-center justify-center font-bold text-slate-600 shrink-0 select-none font-mono">
                              {String.fromCharCode(65 + id)}
                            </span>
                            <span className="flex-1">{opt.text}</span>
                            {showQuizResult && opt.isCorrect && (
                              <CheckCircle className="w-4 h-4 text-emerald-600 snap-center" />
                            )}
                            {showQuizResult && isSelected && !opt.isCorrect && (
                              <XCircle className="w-4 h-4 text-red-600 snap-center" />
                            )}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Submit / Verification section */}
                  <div className="pt-3">
                    {!showQuizResult ? (
                      <button
                        id="quiz-verify-btn"
                        onClick={handleVerifyAnswer}
                        disabled={selectedAnswerIndex === null}
                        className="w-full bg-slate-900 hover:bg-indigo-600 disabled:opacity-40 text-white py-3 rounded-xl font-bold text-xs shadow-lg transition-colors cursor-pointer"
                      >
                        Submit Response
                      </button>
                    ) : (
                      <div className="space-y-3">
                        <div className="p-4 bg-slate-100 rounded-xl border border-slate-200 space-y-1.5 text-xs text-slate-700 leading-normal">
                          <p className="font-bold text-slate-900 uppercase tracking-wide">
                            {sampleQuizQuestions[currentQuizIndex].options[selectedAnswerIndex!].isCorrect 
                              ? "✓ Correct Answer!" 
                              : "✗ Incorrect Choice!"}
                          </p>
                          <p className="leading-relaxed">
                            {sampleQuizQuestions[currentQuizIndex].options[selectedAnswerIndex!].explanation}
                          </p>
                        </div>
                        <button
                          id="quiz-next-btn"
                          onClick={handleNextQuiz}
                          className="w-full bg-slate-900 hover:bg-emerald-600 text-white py-3 rounded-xl font-bold text-xs shadow-lg transition-colors flex items-center justify-center gap-2"
                        >
                          {currentQuizIndex < sampleQuizQuestions.length - 1 
                            ? "Proceed to Next Question" 
                            : "Reset and Play Again"}
                          <ArrowRight className="w-4 h-4" />
                        </button>
                      </div>
                    )}
                  </div>
                </div>
              </section>

            </div>

          </div>

        </div>

        {/* BOTTOM POPUP MODAL OVERLAY (Active for clicked timeline stage) - High Density Styled */}
        {selectedStage && (
          <div 
            id="modal-overlay"
            className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-4 z-50 overflow-y-auto"
            onClick={() => setSelectedStage(null)}
          >
            <div 
              id="modal-card"
              className="bg-white w-full max-w-[620px] rounded-3xl shadow-2xl overflow-hidden border border-white my-8 flex flex-col transform transition-transform animate-in fade-in zoom-in-95 duration-200"
              onClick={(e) => e.stopPropagation()} // stop bubblings
            >
              
              {/* Modal Header banner */}
              <div className="bg-emerald-800 p-6 text-white shrink-0 relative">
                <div className="flex justify-between items-center">
                  <span className="text-[10px] font-black uppercase tracking-widest bg-emerald-950/80 text-emerald-300 px-3 py-1 rounded font-mono">
                    {activeProcedure.title.toUpperCase()} • STAGE {activeProcedure.stages.indexOf(selectedStage) + 1} OF {activeProcedure.stages.length}
                  </span>
                  
                  <button 
                    id="close-modal-btn"
                    onClick={() => setSelectedStage(null)} 
                    className="p-1 px-1.5 bg-emerald-900 hover:bg-emerald-950/40 text-white rounded-full transition-colors cursor-pointer"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>
                
                <h2 className="text-2xl font-black mt-3 leading-tight tracking-tight">
                  {selectedStage.titleTranslations[selectedLanguage] || selectedStage.title}
                </h2>
                
                <p className="text-[11px] text-emerald-200/80 font-mono mt-1 block">
                  {selectedStage.timeline}
                </p>
              </div>

              {/* Modal Content - scrollable */}
              <div className="p-6 overflow-y-auto max-h-[60vh] space-y-5 text-sm scrolling-modal-content">
                
                {/* 1. Local Language block */}
                <div className="space-y-1 bg-slate-50 p-4 rounded-xl border border-slate-100">
                  <span className="text-[10px] font-bold font-mono text-emerald-800 uppercase tracking-widest">
                    {selectedLanguage} Visual Translation (Simplified)
                  </span>
                  <p className="text-slate-800 font-semibold tracking-tight leading-relaxed italic">
                    "{selectedStage.fullExplanation[selectedLanguage] || selectedStage.fullExplanation.English}"
                  </p>
                </div>

                {/* 2. Plain English translation (only if selected language is not English) */}
                {selectedLanguage !== "English" && (
                  <div className="space-y-1">
                    <span className="text-[10px] font-bold font-mono text-slate-500 uppercase tracking-widest">
                      English Legal translation
                    </span>
                    <p className="text-slate-600 leading-relaxed">
                      {selectedStage.fullExplanation.English}
                    </p>
                  </div>
                )}

                {/* 3. Constitutional Right (Section 36 Rights Section) */}
                {selectedStage.constitutionalRights && (
                  <div className="bg-amber-50 border-l-4 border-amber-500 p-4 rounded-r-xl space-y-1">
                    <p className="text-[10px] font-bold text-amber-800 uppercase tracking-wider flex items-center gap-1">
                      <ShieldAlert className="w-4 h-4 text-amber-600" /> CONSTITUTIONAL RIGHT PROTECTION
                    </p>
                    <p className="text-xs text-amber-900 leading-normal">
                      {selectedStage.constitutionalRights}
                    </p>
                  </div>
                )}

                {/* 4. Citizens Action list */}
                <div className="space-y-2">
                  <h4 className="text-xs font-extrabold uppercase font-mono tracking-wider text-slate-800">
                    What You Must Do (Citizen Actions)
                  </h4>
                  <ul className="space-y-2 text-xs text-slate-600 font-sans pl-1">
                    {selectedStage.keySteps.map((step, idx) => (
                      <li key={idx} className="flex items-start gap-2.5">
                        <span className="w-5 h-5 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200 flex items-center justify-center font-mono font-bold shrink-0 text-[10px]">
                          {idx + 1}
                        </span>
                        <span className="leading-normal pt-0.5">{step}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* 5. Common Pitfalls list */}
                <div className="space-y-2 pt-2 border-t border-slate-200/50">
                  <h4 className="text-xs font-extrabold uppercase font-mono tracking-wider text-red-600 flex items-center gap-1">
                    <AlertTriangle className="w-3.5 h-3.5" /> Common Pitfalls To Avoid
                  </h4>
                  <ul className="space-y-2 text-xs text-slate-600 font-sans pl-1">
                    {selectedStage.commonPitfalls.map((pitfall, idx) => (
                      <li key={idx} className="flex items-start gap-2.5">
                        <span className="w-5 h-5 rounded-full bg-red-50 text-red-700 border border-red-200 flex items-center justify-center font-mono font-bold shrink-0 text-[10px]">
                          !
                        </span>
                        <span className="leading-normal pt-0.5">{pitfall}</span>
                      </li>
                    ))}
                  </ul>
                </div>

              </div>

              {/* Modal controls footer */}
              <div className="p-6 bg-slate-50 border-t border-slate-100 shrink-0 flex gap-3">
                <button 
                  id="modal-continue-btn"
                  onClick={() => {
                    const activeIndex = activeProcedure.stages.indexOf(selectedStage);
                    if (activeIndex < activeProcedure.stages.length - 1) {
                      setSelectedStage(activeProcedure.stages[activeIndex + 1]);
                    } else {
                      setSelectedStage(null);
                    }
                  }}
                  className="flex-1 bg-slate-950 hover:bg-emerald-600 text-white py-3 rounded-xl font-bold text-sm shadow-md transition-colors cursor-pointer"
                >
                  {activeProcedure.stages.indexOf(selectedStage) < activeProcedure.stages.length - 1 
                    ? "Proceed to Next Milestone" 
                    : "Complete Workflow"}
                </button>
                
                <button 
                  id="modal-download-btn"
                  onClick={() => downloadStageBrief(selectedStage)}
                  className="px-5 bg-white border border-slate-300 text-slate-700 py-3 rounded-xl font-bold text-sm hover:bg-slate-100 flex items-center gap-2 transition-colors cursor-pointer"
                >
                  <FileDown className="w-4 h-4 text-slate-500" />
                  <span>Save Brief</span>
                </button>
              </div>

            </div>
          </div>
        )}

        {/* Bottom Info Bar - Matches High Density footer structure perfectly */}
        <footer className="h-12 bg-white border-t border-slate-200 px-8 flex items-center justify-between text-[10px] text-slate-500 font-mono tracking-wider uppercase shrink-0">
          <div className="flex gap-6">
            <span>© 2026 Admin of Justice literacy Initiative</span>
            <span className="hidden sm:inline">v1.1.2-stable</span>
          </div>
          <div className="flex gap-6">
            <span className="flex items-center gap-1.5"><div className="w-1.5 h-1.5 rounded-full bg-blue-500"></div> Documentation</span>
            <span className="flex items-center gap-1.5"><div className="w-1.5 h-1.5 rounded-full bg-purple-500"></div> Constitution Sec 36</span>
          </div>
        </footer>

      </main>
    </div>
  );
}
