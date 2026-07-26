import React from 'react';
import { Bot, Layers, BarChart3, BookOpen, Sparkles, Key } from 'lucide-react';

export default function Header({ activeTab, setActiveTab, onOpenApiSettings, apiConfig }) {
  const providerLabel = apiConfig.provider === 'gemini' 
    ? 'Gemini Live' 
    : apiConfig.provider === 'openai' 
    ? 'OpenAI Live' 
    : 'Smart Offline Engine';

  return (
    <header className="sticky top-0 z-40 glass-panel border-b border-slate-800/80 bg-slate-950/80 backdrop-blur-xl">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          
          {/* Logo & Brand */}
          <div className="flex items-center space-x-4">
            <div className="w-12 h-12 rounded-xl gradient-bg-indigo flex items-center justify-center glow-shadow-indigo transform transition hover:scale-105">
              <Bot className="w-7 h-7 text-white" />
            </div>
            <div>
              <div className="flex items-center space-x-2">
                <span className="text-xl font-extrabold tracking-tight text-white">
                  VAULT OF CODES
                </span>
                <span className="px-2 py-0.5 text-xs font-semibold rounded-full bg-indigo-500/20 text-indigo-300 border border-indigo-500/30">
                  Major Project
                </span>
              </div>
              <p className="text-xs text-slate-400 font-medium">
                AI Assistant Development & Prompt Engineering Framework
              </p>
            </div>
          </div>

          {/* Navigation Tabs */}
          <nav className="flex items-center space-x-1 sm:space-x-2 bg-slate-900/90 p-1.5 rounded-xl border border-slate-800">
            <button
              onClick={() => setActiveTab('studio')}
              className={`flex items-center space-x-2 px-4 py-2 rounded-lg text-sm font-semibold transition-all duration-200 ${
                activeTab === 'studio'
                  ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-600/30'
                  : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/50'
              }`}
            >
              <Sparkles className="w-4 h-4" />
              <span>Assistant Studio</span>
            </button>

            <button
              onClick={() => setActiveTab('matrix')}
              className={`flex items-center space-x-2 px-4 py-2 rounded-lg text-sm font-semibold transition-all duration-200 ${
                activeTab === 'matrix'
                  ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-600/30'
                  : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/50'
              }`}
            >
              <Layers className="w-4 h-4" />
              <span>Prompt Matrix</span>
            </button>

            <button
              onClick={() => setActiveTab('analytics')}
              className={`flex items-center space-x-2 px-4 py-2 rounded-lg text-sm font-semibold transition-all duration-200 ${
                activeTab === 'analytics'
                  ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-600/30'
                  : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/50'
              }`}
            >
              <BarChart3 className="w-4 h-4" />
              <span>Feedback Analytics</span>
            </button>

            <button
              onClick={() => setActiveTab('docs')}
              className={`flex items-center space-x-2 px-4 py-2 rounded-lg text-sm font-semibold transition-all duration-200 ${
                activeTab === 'docs'
                  ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-600/30'
                  : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/50'
              }`}
            >
              <BookOpen className="w-4 h-4" />
              <span>User Guide & PPT</span>
            </button>
          </nav>

          {/* Right API Settings Button */}
          <div className="hidden lg:flex items-center space-x-3">
            <button
              onClick={onOpenApiSettings}
              className="flex items-center space-x-2 px-3.5 py-1.5 rounded-full bg-slate-900 border border-slate-800 hover:border-indigo-500/50 text-indigo-300 text-xs font-mono transition-all"
              title="Configure OpenAI / Gemini API Keys or Smart Simulation"
            >
              <Key className="w-3.5 h-3.5 text-indigo-400" />
              <span>{providerLabel}</span>
            </button>
          </div>

        </div>
      </div>
    </header>
  );
}
