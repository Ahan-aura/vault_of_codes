import React, { useState } from 'react';
import { Sliders, Eye, Sparkles, Check, Info } from 'lucide-react';

export default function PromptSelector({ functionData, selectedPrompt, onSelectPrompt }) {
  const [inspectPrompt, setInspectPrompt] = useState(null);

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-lg font-bold text-white flex items-center space-x-2">
            <span className="flex items-center justify-center w-6 h-6 rounded-full bg-indigo-500/20 text-indigo-400 text-xs font-bold">2</span>
            <span>Select Prompt Variation</span>
          </h2>
          <p className="text-xs text-slate-400 mt-0.5">
            Evaluate 3 distinct prompt engineering designs with varying length, tone, and complexity
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {functionData.prompts.map((prompt) => {
          const isSelected = selectedPrompt.id === prompt.id;

          return (
            <div
              key={prompt.id}
              onClick={() => onSelectPrompt(prompt)}
              className={`group relative cursor-pointer rounded-2xl p-5 transition-all duration-300 flex flex-col justify-between ${
                isSelected
                  ? 'glass-card-selected ring-2 ring-indigo-500'
                  : 'glass-panel glass-panel-hover'
              }`}
            >
              <div>
                <div className="flex items-center justify-between mb-3">
                  <span className="px-2.5 py-1 text-xs font-bold rounded-lg bg-indigo-500/10 text-indigo-400 border border-indigo-500/20">
                    {prompt.styleTag}
                  </span>
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      setInspectPrompt(prompt);
                    }}
                    className="p-1.5 text-slate-400 hover:text-indigo-300 hover:bg-slate-800 rounded-lg transition-colors"
                    title="Inspect System Prompt"
                  >
                    <Eye className="w-4 h-4" />
                  </button>
                </div>

                <h3 className="text-base font-bold text-white mb-2">
                  {prompt.name}
                </h3>

                <div className="space-y-2 text-xs text-slate-400 mb-4">
                  <div className="flex justify-between">
                    <span className="text-slate-500">Tone & Style:</span>
                    <span className="text-slate-300 font-medium">{prompt.tone}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-500">Complexity:</span>
                    <span className="text-slate-300 font-medium">{prompt.complexity}</span>
                  </div>
                </div>
              </div>

              <div className="pt-3 border-t border-slate-800/80 flex items-center justify-between text-xs">
                <span className="text-slate-400 font-mono">Temp: {prompt.suggestedTemp}</span>
                <span className={`font-semibold flex items-center space-x-1 ${isSelected ? 'text-indigo-400' : 'text-slate-400'}`}>
                  {isSelected ? (
                    <>
                      <Check className="w-4 h-4" />
                      <span>Active</span>
                    </>
                  ) : (
                    <span>Select Prompt</span>
                  )}
                </span>
              </div>
            </div>
          );
        })}
      </div>

      {/* Inspect System Prompt Modal */}
      {inspectPrompt && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md">
          <div className="glass-panel w-full max-w-xl rounded-2xl p-6 border border-slate-800 space-y-4">
            <div className="flex items-center justify-between border-b border-slate-800 pb-3">
              <div className="flex items-center space-x-2">
                <Info className="w-5 h-5 text-indigo-400" />
                <h3 className="text-base font-bold text-white">{inspectPrompt.name} — Blueprint</h3>
              </div>
              <button
                onClick={() => setInspectPrompt(null)}
                className="text-slate-400 hover:text-white px-2 py-1 text-xs rounded-lg hover:bg-slate-800"
              >
                ✕ Close
              </button>
            </div>

            <div className="space-y-3 text-xs">
              <div>
                <label className="text-slate-400 font-semibold block mb-1">System Instruction Persona:</label>
                <div className="p-3 bg-slate-900/90 rounded-xl border border-slate-800 text-indigo-200 font-mono leading-relaxed">
                  {inspectPrompt.systemPrompt}
                </div>
              </div>

              <div>
                <label className="text-slate-400 font-semibold block mb-1">Output Structure Guidelines:</label>
                <p className="text-slate-300 bg-slate-900/60 p-2.5 rounded-lg border border-slate-800">
                  {inspectPrompt.guidelines}
                </p>
              </div>

              <div className="grid grid-cols-2 gap-3 pt-2">
                <div className="p-2.5 bg-slate-900/50 rounded-lg border border-slate-800/80">
                  <span className="text-slate-500 block">Target Tone:</span>
                  <span className="text-slate-200 font-bold">{inspectPrompt.tone}</span>
                </div>
                <div className="p-2.5 bg-slate-900/50 rounded-lg border border-slate-800/80">
                  <span className="text-slate-500 block">Complexity Rating:</span>
                  <span className="text-slate-200 font-bold">{inspectPrompt.complexity}</span>
                </div>
              </div>
            </div>

            <div className="pt-2 flex justify-end">
              <button
                onClick={() => {
                  onSelectPrompt(inspectPrompt);
                  setInspectPrompt(null);
                }}
                className="px-4 py-2 bg-indigo-600 hover:bg-indigo-500 text-white rounded-xl font-bold text-xs transition-colors"
              >
                Use This Prompt
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
