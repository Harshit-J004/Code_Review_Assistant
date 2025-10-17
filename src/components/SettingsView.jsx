import React from 'react';
import { Trash2, Sun, Moon, Save } from 'lucide-react';

const SettingsView = ({ clearAllHistory, theme, setTheme, autoSave, setAutoSave }) => {
  return (
    <div className="max-w-2xl space-y-6">
      {/* Theme Settings */}
      <div className="bg-slate-900 rounded-xl p-6 border border-slate-800">
        <h3 className="text-white font-bold text-lg mb-4">Appearance</h3>
        <div className="space-y-4">
          <div className="flex items-center justify-between p-4 bg-slate-800/50 rounded-lg border border-slate-700">
            <div className="flex items-center gap-3">
              {theme === 'dark' ? <Moon className="w-5 h-5 text-purple-400" /> : <Sun className="w-5 h-5 text-yellow-400" />}
              <div>
                <h4 className="text-white font-medium">Theme</h4>
                <p className="text-slate-400 text-sm">Choose your preferred color scheme</p>
              </div>
            </div>
            <div className="flex gap-2">
              <button
                onClick={() => setTheme('light')}
                className={`px-3 py-2 rounded-lg text-sm font-medium transition-all ${
                  theme === 'light' 
                    ? 'bg-yellow-500/20 text-yellow-300 border border-yellow-500/50' 
                    : 'bg-slate-700 text-slate-300 hover:bg-slate-600'
                }`}
              >
                Light
              </button>
              <button
                onClick={() => setTheme('dark')}
                className={`px-3 py-2 rounded-lg text-sm font-medium transition-all ${
                  theme === 'dark' 
                    ? 'bg-purple-500/20 text-purple-300 border border-purple-500/50' 
                    : 'bg-slate-700 text-slate-300 hover:bg-slate-600'
                }`}
              >
                Dark
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Auto-save Settings */}
      <div className="bg-slate-900 rounded-xl p-6 border border-slate-800">
        <h3 className="text-white font-bold text-lg mb-4">Review Management</h3>
        <div className="space-y-4">
          <div className="flex items-center justify-between p-4 bg-slate-800/50 rounded-lg border border-slate-700">
            <div className="flex items-center gap-3">
              <Save className="w-5 h-5 text-green-400" />
              <div>
                <h4 className="text-white font-medium">Auto-save Reviews</h4>
                <p className="text-slate-400 text-sm">Automatically save reviews to history</p>
              </div>
            </div>
            <button
              onClick={() => setAutoSave(!autoSave)}
              className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                autoSave ? 'bg-purple-500' : 'bg-slate-600'
              }`}
            >
              <span
                className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                  autoSave ? 'translate-x-6' : 'translate-x-1'
                }`}
              />
            </button>
          </div>
        </div>
      </div>

      {/* Data Management */}
      <div className="bg-slate-900 rounded-xl p-6 border border-slate-800">
        <h3 className="text-white font-bold text-lg mb-4">Data Management</h3>
        <div className="space-y-4">
          <div className="flex items-center justify-between p-4 bg-slate-800/50 rounded-lg border border-slate-700">
            <div>
              <h4 className="text-white font-medium">Clear Review History</h4>
              <p className="text-slate-400 text-sm">Remove all stored review history</p>
            </div>
            <button
              onClick={clearAllHistory}
              className="flex items-center gap-2 px-4 py-2 bg-red-500/20 text-red-400 rounded-lg hover:bg-red-500/30 transition-all"
            >
              <Trash2 className="w-4 h-4" />
              <span>Clear All</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SettingsView;
