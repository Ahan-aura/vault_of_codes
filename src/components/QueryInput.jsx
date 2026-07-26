import React from 'react';
import { Send, Sparkles, RefreshCw, FileCode } from 'lucide-react';

export default function QueryInput({ functionData, query, setQuery, onExecute, isLoading }) {
  return (
    <div className="space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h2 className="text-lg font-bold text-white flex items-center space-x-2">
          <span className="flex items-center justify-center w-6 h-6 rounded-full bg-indigo-500/20 text-indigo-400 text-xs font-bold">3</span>
          <span>Input Query / Prompt Context</span>
        </h2>
        <span className="text-xs text-indigo-300 font-mono flex items-center space-x-1">
          <FileCode className="w-3.5 h-3.5" />
          <span>Preset PDF Examples Below</span>
        </span>
      </div>

      {/* Preset PDF Example Quick Chips */}
      {functionData.pdfExamples && (
        <div className="flex flex-wrap gap-2 pt-1 pb-2">
          {functionData.pdfExamples.map((ex, idx) => (
            <button
              key={idx}
              onClick={() => setQuery(ex)}
              className="px-3 py-1.5 rounded-lg text-xs font-medium bg-slate-900/90 text-indigo-300 hover:bg-indigo-600 hover:text-white border border-slate-800 transition-all text-left shadow-sm truncate max-w-xs"
              title={ex}
            >
              ⚡ "{ex}"
            </button>
          ))}
        </div>
      )}

      <div className="relative">
        <textarea
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder={`Enter your prompt topic or query for ${functionData.title}...`}
          rows={4}
          className="w-full rounded-2xl bg-slate-900/90 border border-slate-800 p-4 text-sm text-slate-100 placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent resize-y transition-all shadow-inner font-sans"
        />

        <div className="flex items-center justify-between pt-2 px-1">
          <span className="text-xs text-slate-500 font-mono">
            {query.length} characters
          </span>

          <button
            onClick={onExecute}
            disabled={!query.trim() || isLoading}
            className={`flex items-center space-x-2 px-6 py-2.5 rounded-xl font-bold text-sm shadow-lg transition-all duration-200 ${
              !query.trim() || isLoading
                ? 'bg-slate-800 text-slate-500 cursor-not-allowed border border-slate-700/50'
                : 'gradient-bg-indigo text-white hover:opacity-95 glow-shadow-indigo active:scale-95'
            }`}
          >
            {isLoading ? (
              <>
                <RefreshCw className="w-4 h-4 animate-spin text-white" />
                <span>Executing AI Model...</span>
              </>
            ) : (
              <>
                <Send className="w-4 h-4" />
                <span>Generate Response</span>
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
}
