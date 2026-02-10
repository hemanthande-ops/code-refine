
import React, { useState, useCallback } from 'react';
import { Language, ReviewResult } from './types';
import { performCodeReview } from './services/geminiService';
import Editor from './components/Editor';
import ReviewResults from './components/ReviewResults';

const App: React.FC = () => {
  const [code, setCode] = useState<string>('');
  const [language, setLanguage] = useState<Language>(Language.PYTHON);
  const [loading, setLoading] = useState<boolean>(false);
  const [result, setResult] = useState<ReviewResult | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleReview = useCallback(async () => {
    if (!code.trim()) {
      setError("Please paste some code first!");
      return;
    }

    setLoading(true);
    setError(null);
    setResult(null);

    try {
      const data = await performCodeReview(code, language);
      setResult(data);
    } catch (err) {
      console.error(err);
      setError("Failed to analyze code. Please check your connection or try again later.");
    } finally {
      setLoading(false);
    }
  }, [code, language]);

  return (
    <div className="min-h-screen flex flex-col p-4 md:p-8 max-w-7xl mx-auto">
      {/* Header */}
      <header className="mb-8 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-blue-400 flex items-center gap-3">
            <i className="fas fa-microchip"></i>
            CodeRefine
          </h1>
          <p className="text-gray-400 mt-1">Generative AI Powered Code Review & Optimization</p>
        </div>
        
        <div className="flex items-center gap-3">
          <select 
            value={language}
            onChange={(e) => setLanguage(e.target.value as Language)}
            className="bg-gray-800 border border-gray-700 text-white rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 appearance-none cursor-pointer"
          >
            <option value={Language.PYTHON}>Python</option>
            <option value={Language.JAVASCRIPT}>JavaScript</option>
            <option value={Language.JAVA}>Java</option>
          </select>
          
          <button
            onClick={handleReview}
            disabled={loading}
            className={`flex items-center gap-2 px-6 py-2 rounded-lg font-semibold transition-all shadow-lg ${
              loading 
                ? 'bg-gray-700 text-gray-400 cursor-not-allowed' 
                : 'bg-blue-600 hover:bg-blue-500 text-white active:scale-95'
            }`}
          >
            {loading ? (
              <><i className="fas fa-spinner animate-spin"></i> Analyzing...</>
            ) : (
              <><i className="fas fa-bolt text-yellow-400"></i> Review Code</>
            )}
          </button>
        </div>
      </header>

      {/* Error Message */}
      {error && (
        <div className="bg-red-900/50 border border-red-500 text-red-200 px-4 py-3 rounded-lg mb-6 flex items-center gap-3">
          <i className="fas fa-exclamation-circle"></i>
          {error}
        </div>
      )}

      {/* Main Grid */}
      <main className="grid grid-cols-1 lg:grid-cols-2 gap-8 flex-grow mb-8">
        <div className="flex flex-col h-[500px] lg:h-full">
          <div className="flex items-center justify-between mb-2 text-sm text-gray-400">
            <span className="uppercase tracking-wider font-semibold">Source Code</span>
            <span>{code.length} characters</span>
          </div>
          <Editor code={code} setCode={setCode} language={language} />
        </div>

        <div className="flex flex-col h-[500px] lg:h-full">
          <div className="flex items-center justify-between mb-2 text-sm text-gray-400">
            <span className="uppercase tracking-wider font-semibold">Review Results</span>
            {result && <span className="text-blue-400 font-bold">Score: {result.quality_score}/10</span>}
          </div>
          <ReviewResults result={result} loading={loading} language={language} />
        </div>
      </main>

      <footer className="text-center text-gray-500 text-sm border-t border-gray-800 pt-6">
        &copy; 2024 CodeRefine AI Engine. Built with Gemini 3 Flash.
      </footer>
    </div>
  );
};

export default App;
