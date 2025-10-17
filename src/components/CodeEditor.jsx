import React, { useRef } from 'react';
import { Upload } from 'lucide-react';

const CodeEditor = ({ code, setCode, handleFileUpload }) => {
  const fileInputRef = useRef(null);

  return (
    <div className="space-y-6">
      <div className="bg-slate-900 rounded-xl p-6 border border-slate-800">
        <label className="block text-white font-semibold mb-3">Upload Code File</label>
        <div
          onClick={() => fileInputRef.current?.click()}
          className="border-2 border-dashed border-slate-700 rounded-lg p-8 text-center cursor-pointer hover:border-purple-500/50 hover:bg-slate-800/50 transition-all"
        >
          <Upload className="w-10 h-10 text-slate-600 mx-auto mb-3" />
          <p className="text-slate-300 mb-1">Click to upload or drag and drop</p>
          <p className="text-slate-500 text-sm">Supports .py, .js, .json, .txt files</p>
        </div>
        <input
          ref={fileInputRef}
          type="file"
          onChange={handleFileUpload}
          accept=".py,.js,.json,.txt,.java,.cpp,.c,.jsx,.tsx,.ts"
          className="hidden"
        />
      </div>

      <div className="bg-slate-900 rounded-xl p-6 border border-slate-800">
        <label className="block text-white font-semibold mb-3">Code to Review</label>
        <textarea
          value={code}
          onChange={(e) => setCode(e.target.value)}
          placeholder="Paste your code here..."
          className="w-full h-64 px-4 py-3 bg-slate-800 border border-slate-700 rounded-lg text-white font-mono text-sm placeholder-slate-500 focus:outline-none focus:border-purple-500 resize-none"
        />
      </div>
    </div>
  );
};

export default CodeEditor;
