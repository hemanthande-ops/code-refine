
import React, { useState, useMemo } from 'react';
import { ReviewResult, Language } from '../types';
import hljs from 'highlight.js';

interface ReviewResultsProps {
  result: ReviewResult | null;
  loading: boolean;
  language: Language;
}

const ReviewResults: React.FC<ReviewResultsProps> = ({ result, loading, language }) => {
  const [activeTab, setActiveTab] = useState<'overview' | 'code'>('overview');

  const highlightedCode = useMemo(() => {
    if (!result?.optimized_code) return '';
    try {
      return hljs.highlight(result.optimized_code, { language }).value;
    } catch (e) {
      console.warn('Syntax highlighting failed', e);
      return result.optimized_code;
    }
  }, [result?.optimized_code, language]);

  if (loading) {
    return (
      <div className="flex-grow bg-gray-950 border border-gray-800 rounded-xl flex flex-col items-center justify-center p-8 text-center space-y-4">
        <div className="w-16 h-16 border-4 border-blue-500/20 border-t-blue-500 rounded-full animate-spin"></div>
        <div className="space-y-1">
          <h3 className="text-lg font-semibold text-white">Analyzing Syntax & Semantics</h3>
          <p className="text-gray-500 text-sm max-w-xs">Our AI models are identifying potential bottlenecks and security vulnerabilities...</p>
        </div>
      </div>
    );
  }

  if (!result) {
    return (
      <div className="flex-grow bg-gray-950 border border-gray-800 rounded-xl flex flex-col items-center justify-center p-8 text-center border-dashed">
        <div className="w-16 h-16 bg-gray-900 rounded-full flex items-center justify-center mb-4 border border-gray-800">
          <i className="fas fa-terminal text-gray-600 text-xl"></i>
        </div>
        <h3 className="text-lg font-semibold text-gray-400">No Review Conducted</h3>
        <p className="text-gray-600 text-sm max-w-xs">Enter your code on the left and click "Review Code" to generate detailed insights.</p>
      </div>
    );
  }

  const getScoreColor = (score: number) => {
    if (score >= 8) return 'text-green-400';
    if (score >= 5) return 'text-yellow-400';
    return 'text-red-400';
  };

  return (
    <div className="flex-grow bg-gray-950 border border-gray-800 rounded-xl flex flex-col overflow-hidden">
      {/* Tabs */}
      <div className="flex items-center px-4 bg-gray-900 border-b border-gray-800">
        <button
          onClick={() => setActiveTab('overview')}
          className={`px-4 py-3 text-sm font-medium border-b-2 transition-colors ${
            activeTab === 'overview' ? 'border-blue-500 text-white' : 'border-transparent text-gray-500 hover:text-gray-300'
          }`}
        >
          Analysis Overview
        </button>
        <button
          onClick={() => setActiveTab('code')}
          className={`px-4 py-3 text-sm font-medium border-b-2 transition-colors ${
            activeTab === 'code' ? 'border-blue-500 text-white' : 'border-transparent text-gray-500 hover:text-gray-300'
          }`}
        >
          Optimized Code
        </button>
      </div>

      <div className="flex-grow overflow-y-auto p-6">
        {activeTab === 'overview' ? (
          <div className="space-y-8">
            {/* Score Card */}
            <div className="bg-gray-900 rounded-lg p-6 border border-gray-800 flex items-center justify-between">
              <div>
                <h4 className="text-xs uppercase tracking-widest text-gray-500 mb-1">Quality Score</h4>
                <p className={`text-4xl font-bold ${getScoreColor(result.quality_score)}`}>
                  {result.quality_score}<span className="text-gray-600 text-xl">/10</span>
                </p>
              </div>
              <div className="h-12 w-12 rounded-full border-4 border-gray-800 flex items-center justify-center overflow-hidden">
                <div 
                  className={`h-full w-full bg-blue-500/20`}
                  style={{ height: `${result.quality_score * 10}%` }}
                ></div>
              </div>
            </div>

            {/* Issues Section */}
            <div>
              <h4 className="flex items-center gap-2 text-sm font-bold text-gray-300 mb-4 uppercase tracking-wider">
                <i className="fas fa-bug text-red-400"></i> Issues Detected
              </h4>
              <ul className="space-y-3">
                {result.issues.length > 0 ? result.issues.map((issue, idx) => (
                  <li key={idx} className="flex gap-3 text-sm text-gray-400">
                    <span className="text-red-500 mt-1">•</span>
                    <span>{issue}</span>
                  </li>
                )) : (
                  <li className="text-sm text-gray-500 italic">No major issues detected.</li>
                )}
              </ul>
            </div>

            {/* Optimizations Section */}
            <div>
              <h4 className="flex items-center gap-2 text-sm font-bold text-gray-300 mb-4 uppercase tracking-wider">
                <i className="fas fa-magic text-purple-400"></i> Optimization Advice
              </h4>
              <ul className="space-y-3">
                {result.optimizations.map((opt, idx) => (
                  <li key={idx} className="flex gap-3 text-sm text-gray-400">
                    <span className="text-blue-500 mt-1">•</span>
                    <span>{opt}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        ) : (
          <div className="relative group">
            <button 
              onClick={() => navigator.clipboard.writeText(result.optimized_code)}
              className="absolute top-2 right-2 bg-gray-800 hover:bg-gray-700 text-gray-400 p-2 rounded opacity-0 group-hover:opacity-100 transition-opacity z-10"
              title="Copy Code"
            >
              <i className="fas fa-copy"></i>
            </button>
            <pre className="bg-gray-900 p-4 rounded-lg font-mono text-sm leading-relaxed text-blue-100 overflow-x-auto whitespace-pre-wrap">
              <code 
                className={`hljs language-${language}`}
                dangerouslySetInnerHTML={{ __html: highlightedCode }} 
              />
            </pre>
          </div>
        )}
      </div>
    </div>
  );
};

export default ReviewResults;
