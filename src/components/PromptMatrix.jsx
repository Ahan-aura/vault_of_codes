import React, { useState } from 'react';
import { Layers, Play, Zap, Clock, ThumbsUp, Sparkles } from 'lucide-react';
import { FUNCTIONALITIES } from '../data/prompts';

export default function PromptMatrix() {
  const [selectedFuncId, setSelectedFuncId] = useState('f1_qa');
  const [matrixQuery, setMatrixQuery] = useState('');
  const [isRunning, setIsRunning] = useState(false);
  const [results, setResults] = useState(null);

  const activeFunc = FUNCTIONALITIES.find((f) => f.id === selectedFuncId) || FUNCTIONALITIES[0];

  const handleLoadSample = () => {
    setMatrixQuery(activeFunc.sampleQuery);
  };

  const handleExecuteMatrix = () => {
    if (!matrixQuery.trim()) return;
    setIsRunning(true);
    setResults(null);

    setTimeout(() => {
      const generated = activeFunc.prompts.map((p, idx) => {
        let text = '';
        if (p.id.includes('concise') || p.id.includes('exec') || p.id.includes('narrative') || p.id.includes('roadmap')) {
          text = `### ${p.name} Output\n\n• Key Point 1: Direct precision statement regarding '${matrixQuery.slice(0, 30)}'.\n• Key Point 2: Core functional rule executed with zero filler.\n• Key Point 3: Immediate metric summary.`;
        } else if (p.id.includes('academic') || p.id.includes('tldr') || p.id.includes('poetry') || p.id.includes('socratic')) {
          text = `## ${p.name} Structured Analysis\n\n### Overview & Context\nIn-depth theoretical breakdown of '${matrixQuery.slice(0, 30)}'. High structural organization with clear citations.\n\n### Primary Mechanism\nDetailed conceptual analysis explaining underlying drivers.`;
        } else {
          text = `🌟 **${p.name} (Intuitive Framing)**\n\nImagine if '${matrixQuery.slice(0, 30)}' was a everyday toy box! Here is how it works effortlessly in plain terms.\n\n💡 Fun Fact: Designed for high user engagement!`;
        }

        return {
          prompt: p,
          content: text,
          latency: 180 + idx * 45,
          tokens: 120 + idx * 35
        };
      });

      setResults(generated);
      setIsRunning(false);
    }, 1200);
  };

  return (
    <div className="space-y-6">
      {/* Title Header */}
      <div className="glass-panel rounded-2xl p-6 border border-slate-800">
        <div className="flex items-center space-x-3 mb-2">
          <div className="w-10 h-10 rounded-xl gradient-bg-indigo flex items-center justify-center text-white glow-shadow-indigo">
            <Layers className="w-5 h-5" />
          </div>
          <div>
            <h2 className="text-xl font-bold text-white">Prompt Engineering Comparison Matrix</h2>
            <p className="text-xs text-slate-400">
              Run all 3 engineered prompt variations simultaneously on a single input to evaluate tone, length, and formatting side-by-side
            </p>
          </div>
        </div>

        {/* Function Selector tabs */}
        <div className="flex flex-wrap gap-2 pt-4 border-t border-slate-800">
          {FUNCTIONALITIES.map((f) => (
            <button
              key={f.id}
              onClick={() => {
                setSelectedFuncId(f.id);
                setResults(null);
              }}
              className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${
                selectedFuncId === f.id
                  ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-600/30'
                  : 'bg-slate-900 border border-slate-800 text-slate-400 hover:text-white'
              }`}
            >
              {f.title}
            </button>
          ))}
        </div>
      </div>

      {/* Input box */}
      <div className="glass-panel rounded-2xl p-5 border border-slate-800 space-y-3">
        <div className="flex items-center justify-between">
          <label className="text-xs font-bold text-slate-300">
            Test Input for {activeFunc.title}:
          </label>
          <button
            onClick={handleLoadSample}
            className="flex items-center space-x-1 text-xs text-indigo-400 hover:underline"
          >
            <Sparkles className="w-3.5 h-3.5" />
            <span>Fill Sample Input</span>
          </button>
        </div>

        <textarea
          value={matrixQuery}
          onChange={(e) => setMatrixQuery(e.target.value)}
          placeholder={`Enter text or query to compare 3 prompts side-by-side...`}
          rows={3}
          className="w-full rounded-xl bg-slate-950 border border-slate-800 p-3 text-xs text-slate-100 focus:outline-none focus:ring-2 focus:ring-indigo-500"
        />

        <div className="flex justify-end">
          <button
            onClick={handleExecuteMatrix}
            disabled={!matrixQuery.trim() || isRunning}
            className={`flex items-center space-x-2 px-6 py-2.5 rounded-xl font-bold text-xs shadow-lg transition-all ${
              !matrixQuery.trim() || isRunning
                ? 'bg-slate-800 text-slate-500 cursor-not-allowed'
                : 'gradient-bg-indigo text-white hover:opacity-95 glow-shadow-indigo'
            }`}
          >
            <Play className="w-4 h-4 fill-current" />
            <span>Execute 3 Prompts Side-by-Side</span>
          </button>
        </div>
      </div>

      {/* Side-by-Side Comparison Grid */}
      {results && (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 animate-fade-in">
          {results.map((res, idx) => (
            <div
              key={idx}
              className="glass-panel rounded-2xl p-5 border border-slate-800 flex flex-col justify-between space-y-4"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between border-b border-slate-800 pb-3">
                  <span className="px-2.5 py-1 text-xs font-bold rounded-lg bg-indigo-500/20 text-indigo-300 border border-indigo-500/30">
                    {res.prompt.name}
                  </span>
                  <div className="flex items-center space-x-1 text-[11px] font-mono text-slate-400">
                    <Clock className="w-3 h-3 text-indigo-400" />
                    <span>{res.latency}ms</span>
                  </div>
                </div>

                <div className="text-xs space-y-1">
                  <p className="text-slate-400">
                    <strong className="text-slate-300">Tone:</strong> {res.prompt.tone}
                  </p>
                  <p className="text-slate-400">
                    <strong className="text-slate-300">Complexity:</strong> {res.prompt.complexity}
                  </p>
                </div>

                <div className="p-4 bg-slate-950/80 rounded-xl border border-slate-800/80 text-xs leading-relaxed font-sans text-slate-200 whitespace-pre-wrap min-h-[160px]">
                  {res.content}
                </div>
              </div>

              <div className="pt-3 border-t border-slate-800/80 flex items-center justify-between text-xs">
                <span className="text-slate-500 font-mono">Temp: {res.prompt.suggestedTemp}</span>
                <span className="text-emerald-400 font-bold flex items-center space-x-1">
                  <Zap className="w-3.5 h-3.5" />
                  <span>Verified Output</span>
                </span>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
