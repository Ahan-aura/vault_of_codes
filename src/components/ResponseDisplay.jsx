import React, { useState } from 'react';
import { Copy, Check, ThumbsUp, MessageSquare, Clock, Zap, Award } from 'lucide-react';

export default function ResponseDisplay({ response, prompt, onOpenFeedback }) {
  const [copied, setCopied] = useState(false);

  if (!response) return null;

  const handleCopy = () => {
    navigator.clipboard.writeText(response.content);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="glass-panel rounded-2xl p-6 border border-slate-800 space-y-4 animate-fade-in shadow-2xl">
      {/* Header Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-800/80 pb-4">
        <div className="flex items-center space-x-3">
          <div className="w-8 h-8 rounded-lg bg-indigo-500/20 text-indigo-400 flex items-center justify-center border border-indigo-500/30">
            <Zap className="w-4 h-4" />
          </div>
          <div>
            <div className="flex items-center space-x-2">
              <h3 className="text-sm font-bold text-white">AI Assistant Response</h3>
              <span className="px-2 py-0.5 text-[10px] font-bold rounded-md bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                Completed
              </span>
            </div>
            <p className="text-xs text-slate-400 font-mono">
              Prompt: {prompt.name} ({prompt.styleTag})
            </p>
          </div>
        </div>

        {/* Metrics & Copy Button */}
        <div className="flex items-center space-x-3 text-xs text-slate-400">
          <div className="flex items-center space-x-1 font-mono bg-slate-900/80 px-2.5 py-1 rounded-lg border border-slate-800">
            <Clock className="w-3.5 h-3.5 text-indigo-400" />
            <span>{response.latency}ms</span>
          </div>

          <div className="flex items-center space-x-1 font-mono bg-slate-900/80 px-2.5 py-1 rounded-lg border border-slate-800">
            <Award className="w-3.5 h-3.5 text-cyan-400" />
            <span>~{response.tokens} tokens</span>
          </div>

          <button
            onClick={handleCopy}
            className="flex items-center space-x-1.5 px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 font-semibold transition-colors border border-slate-700/60"
          >
            {copied ? (
              <>
                <Check className="w-3.5 h-3.5 text-emerald-400" />
                <span className="text-emerald-400">Copied</span>
              </>
            ) : (
              <>
                <Copy className="w-3.5 h-3.5" />
                <span>Copy Output</span>
              </>
            )}
          </button>
        </div>
      </div>

      {/* Response Body */}
      <div className="p-5 bg-slate-950/70 rounded-xl border border-slate-800/80 text-slate-200 text-sm leading-relaxed font-sans whitespace-pre-wrap">
        {response.content}
      </div>

      {/* Feedback Prompt Banner */}
      <div className="flex items-center justify-between bg-gradient-to-r from-indigo-950/40 via-slate-900/80 to-slate-950/40 p-4 rounded-xl border border-indigo-500/20">
        <div className="flex items-center space-x-3">
          <div className="w-8 h-8 rounded-full bg-indigo-500/20 flex items-center justify-center text-indigo-400">
            <MessageSquare className="w-4 h-4" />
          </div>
          <div>
            <h4 className="text-xs font-bold text-white">How helpful was this prompt response?</h4>
            <p className="text-[11px] text-slate-400">
              Provide feedback to refine prompt instructions and benchmark output quality
            </p>
          </div>
        </div>

        <button
          onClick={onOpenFeedback}
          className="flex items-center space-x-2 px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-xs shadow-md transition-all transform hover:scale-105 active:scale-95"
        >
          <ThumbsUp className="w-3.5 h-3.5" />
          <span>Rate Response & Feedback</span>
        </button>
      </div>
    </div>
  );
}
