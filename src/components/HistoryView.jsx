import React from 'react';
import { Clock, Trash2, ChevronRight } from 'lucide-react';

const HistoryView = ({ reviewHistory, loadFromHistory, deleteFromHistory }) => {
  return (
    <div className="space-y-2">
      <h3 className="text-slate-400 text-sm font-semibold mb-3 px-2">Recent Reviews</h3>
      {reviewHistory.length === 0 ? (
        <div className="text-center py-8">
          <Clock className="w-12 h-12 text-slate-700 mx-auto mb-3" />
          <p className="text-slate-500 text-sm">No reviews yet</p>
        </div>
      ) : (
        reviewHistory.map((item) => (
          <div
            key={item.id}
            onClick={() => loadFromHistory(item)}
            className="group p-3 bg-slate-800/50 rounded-lg cursor-pointer hover:bg-slate-800 transition-all border border-slate-700/50 hover:border-purple-500/50"
          >
            <div className="flex justify-between items-start mb-2">
              <span className={`text-xs px-2 py-0.5 rounded ${item.mode === 'Empathetic' ? 'bg-purple-500/20 text-purple-300' : 'bg-blue-500/20 text-blue-300'}`}>
                {item.mode}
              </span>
              <button
                onClick={(e) => deleteFromHistory(item.id, e)}
                className="opacity-0 group-hover:opacity-100 text-red-400 hover:text-red-300 transition-opacity"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
            <p className="text-white text-sm mb-2 line-clamp-2">{item.codePreview}</p>
            <div className="flex items-center justify-between">
              <span className="text-slate-500 text-xs">
                {new Date(item.timestamp).toLocaleDateString()}
              </span>
              <ChevronRight className="w-4 h-4 text-slate-600 group-hover:text-purple-400" />
            </div>
          </div>
        ))
      )}
    </div>
  );
};

export default HistoryView;
