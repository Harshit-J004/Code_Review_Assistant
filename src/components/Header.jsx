import React from 'react';
import { Download } from 'lucide-react';

const Header = ({ 
  sidebarOpen, 
  setSidebarOpen, 
  showSettings, 
  activeTab, 
  review, 
  downloadReport 
}) => {
  const getTitle = () => {
    if (showSettings) return 'Settings';
    if (activeTab === 'history') return 'Review History';
    if (activeTab === 'results') return 'Review Results';
    return 'Code Review Editor';
  };

  return (
    <div className="bg-slate-900 border-b border-slate-800 px-6 py-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <button onClick={() => setSidebarOpen(!sidebarOpen)} className="text-slate-400 hover:text-white">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </button>
          <h1 className="text-2xl font-bold text-white">
            {getTitle()}
          </h1>
        </div>
        {review && activeTab === 'results' && (
          <button
            onClick={downloadReport}
            className="flex items-center gap-2 px-4 py-2 bg-purple-500/20 text-purple-300 rounded-lg hover:bg-purple-500/30 transition-all"
          >
            <Download className="w-4 h-4" />
            <span>Export Report</span>
          </button>
        )}
      </div>
    </div>
  );
};

export default Header;
