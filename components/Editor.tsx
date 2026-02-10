
import React from 'react';
import { Language } from '../types';

interface EditorProps {
  code: string;
  setCode: (code: string) => void;
  language: Language;
}

const Editor: React.FC<EditorProps> = ({ code, setCode, language }) => {
  return (
    <div className="relative flex-grow h-full bg-gray-950 border border-gray-800 rounded-xl overflow-hidden focus-within:ring-1 focus-within:ring-blue-500/50">
      <div className="absolute top-0 left-0 right-0 h-8 bg-gray-900 flex items-center px-4 border-b border-gray-800">
        <div className="flex gap-1.5">
          <div className="w-3 h-3 rounded-full bg-red-500/50"></div>
          <div className="w-3 h-3 rounded-full bg-yellow-500/50"></div>
          <div className="w-3 h-3 rounded-full bg-green-500/50"></div>
        </div>
        <span className="ml-4 text-[10px] text-gray-500 font-mono uppercase">{language}_source_file</span>
      </div>
      <textarea
        value={code}
        onChange={(e) => setCode(e.target.value)}
        spellCheck={false}
        placeholder={`// Paste your ${language} code here...\n\nfunction example() {\n  console.log("Analyze me!");\n}`}
        className="w-full h-full pt-12 pb-4 px-4 bg-transparent text-gray-300 font-mono text-sm leading-relaxed resize-none focus:outline-none placeholder:text-gray-700"
      />
    </div>
  );
};

export default Editor;
