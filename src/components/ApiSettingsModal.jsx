import React, { useState } from 'react';
import { Key, ShieldCheck, Cpu, Sparkles, X, Check } from 'lucide-react';

export default function ApiSettingsModal({ isOpen, onClose, apiConfig, setApiConfig }) {
  const [provider, setProvider] = useState(apiConfig.provider || 'simulation');
  const [apiKey, setApiKey] = useState(apiConfig.apiKey || '');
  const [savedSuccess, setSavedSuccess] = useState(false);

  if (!isOpen) return null;

  const handleSave = (e) => {
    e.preventDefault();
    setApiConfig({ provider, apiKey });
    setSavedSuccess(true);
    setTimeout(() => {
      setSavedSuccess(false);
      onClose();
    }, 1000);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md animate-fade-in">
      <div className="glass-panel w-full max-w-md rounded-2xl p-6 border border-slate-800 space-y-5 shadow-2xl relative">
        
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-slate-400 hover:text-white p-1 rounded-lg hover:bg-slate-800"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Header */}
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 rounded-xl bg-indigo-500/20 text-indigo-400 flex items-center justify-center border border-indigo-500/30">
            <Key className="w-5 h-5" />
          </div>
          <div>
            <h3 className="text-base font-bold text-white">AI Provider & API Settings</h3>
            <p className="text-xs text-slate-400">Configure Live API keys or Smart Simulation</p>
          </div>
        </div>

        <form onSubmit={handleSave} className="space-y-4 text-xs">
          
          {/* Select Mode */}
          <div className="space-y-2">
            <label className="font-semibold text-slate-300 block">Execution Mode:</label>
            <div className="grid grid-cols-3 gap-2">
              <button
                type="button"
                onClick={() => setProvider('simulation')}
                className={`p-3 rounded-xl border flex flex-col items-center justify-center space-y-1 text-center transition-all ${
                  provider === 'simulation'
                    ? 'bg-indigo-600/20 border-indigo-500 text-indigo-300 font-bold'
                    : 'bg-slate-900 border-slate-800 text-slate-400 hover:bg-slate-800'
                }`}
              >
                <Cpu className="w-4 h-4" />
                <span>Smart Engine (Offline)</span>
              </button>

              <button
                type="button"
                onClick={() => setProvider('gemini')}
                className={`p-3 rounded-xl border flex flex-col items-center justify-center space-y-1 text-center transition-all ${
                  provider === 'gemini'
                    ? 'bg-cyan-600/20 border-cyan-500 text-cyan-300 font-bold'
                    : 'bg-slate-900 border-slate-800 text-slate-400 hover:bg-slate-800'
                }`}
              >
                <Sparkles className="w-4 h-4" />
                <span>Google Gemini</span>
              </button>

              <button
                type="button"
                onClick={() => setProvider('openai')}
                className={`p-3 rounded-xl border flex flex-col items-center justify-center space-y-1 text-center transition-all ${
                  provider === 'openai'
                    ? 'bg-emerald-600/20 border-emerald-500 text-emerald-300 font-bold'
                    : 'bg-slate-900 border-slate-800 text-slate-400 hover:bg-slate-800'
                }`}
              >
                <ShieldCheck className="w-4 h-4" />
                <span>OpenAI GPT</span>
              </button>
            </div>
          </div>

          {/* API Key Input (if live provider selected) */}
          {provider !== 'simulation' && (
            <div className="space-y-2 animate-fade-in">
              <label className="font-semibold text-slate-300 block">
                Enter {provider === 'gemini' ? 'Google Gemini' : 'OpenAI'} API Key:
              </label>
              <input
                type="password"
                value={apiKey}
                onChange={(e) => setApiKey(e.target.value)}
                placeholder={provider === 'gemini' ? 'AIzaSy...' : 'sk-proj-...'}
                className="w-full rounded-xl bg-slate-950 border border-slate-800 p-3 text-xs text-white font-mono placeholder-slate-600 focus:outline-none focus:ring-1 focus:ring-indigo-500"
              />
              <p className="text-[11px] text-slate-500">
                Key is stored only in local session state for security. If omitted, system defaults to Smart Offline Engine.
              </p>
            </div>
          )}

          {provider === 'simulation' && (
            <div className="p-3 bg-indigo-950/40 rounded-xl border border-indigo-500/20 text-indigo-300 text-[11px]">
              ✨ <strong>Smart Offline Engine Active:</strong> Works out-of-the-box with zero setup, zero API cost, and zero internet dependencies!
            </div>
          )}

          {/* Action buttons */}
          <div className="pt-2 flex justify-end space-x-3">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 rounded-xl text-xs font-bold text-slate-400 hover:text-white"
            >
              Cancel
            </button>

            <button
              type="submit"
              className="flex items-center space-x-2 px-5 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-xs shadow-lg transition-all"
            >
              {savedSuccess ? (
                <>
                  <Check className="w-4 h-4 text-emerald-400" />
                  <span>Saved!</span>
                </>
              ) : (
                <span>Save API Settings</span>
              )}
            </button>
          </div>

        </form>

      </div>
    </div>
  );
}
