import React from 'react';
import { Zap, AlertCircle } from 'lucide-react';

const ReviewPanel = ({ 
  empathyMode, 
  setEmpathyMode, 
  analyzeCode, 
  isAnalyzing, 
  error 
}) => {
  return (
    <div className="space-y-6">
      <div className="bg-slate-900 rounded-xl p-6 border border-slate-800">
        <label className="text-white font-semibold mb-3 block">Review Mode</label>
        <div className="flex gap-3 mb-4">
          <button
            onClick={() => setEmpathyMode(true)}
            className={`flex-1 px-4 py-3 rounded-lg font-semibold transition-all ${
              empathyMode
                ? 'bg-gradient-to-r from-purple-500 to-pink-500 text-white'
                : 'bg-slate-800 text-slate-400 hover:bg-slate-700'
            }`}
          >
            Empathetic Mode
          </button>
          <button
            onClick={() => setEmpathyMode(false)}
            className={`flex-1 px-4 py-3 rounded-lg font-semibold transition-all ${
              !empathyMode
                ? 'bg-gradient-to-r from-blue-500 to-cyan-500 text-white'
                : 'bg-slate-800 text-slate-400 hover:bg-slate-700'
            }`}
          >
            Standard Mode
          </button>
        </div>
        <button
          onClick={analyzeCode}
          disabled={isAnalyzing}
          className="w-full py-4 bg-gradient-to-r from-purple-600 to-pink-600 text-white font-bold rounded-xl hover:from-purple-700 hover:to-pink-700 disabled:opacity-50 disabled:cursor-not-allowed transition-all flex items-center justify-center gap-2"
        >
          {isAnalyzing ? (
            <>
              <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
              Analyzing Code...
            </>
          ) : (
            <>
              <Zap className="w-5 h-5" />
              Generate Review
            </>
          )}
        </button>
      </div>

      {error && (
        <div className="bg-red-500/10 border border-red-500/50 rounded-xl p-4 flex items-start gap-3">
          <AlertCircle className="w-5 h-5 text-red-400 flex-shrink-0 mt-0.5" />
          <p className="text-red-300">{error}</p>
        </div>
      )}
    </div>
  );
};

export default ReviewPanel;
