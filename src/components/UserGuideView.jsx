import React from 'react';
import { BookOpen, FileText, Download, CheckCircle, Presentation, Code, Terminal, Layers, Image as ImageIcon } from 'lucide-react';

export default function UserGuideView() {
  return (
    <div className="space-y-6 max-w-5xl mx-auto">
      
      {/* Banner */}
      <div className="glass-panel rounded-2xl p-6 border border-slate-800 flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center space-x-4">
          <div className="w-12 h-12 rounded-xl gradient-bg-indigo flex items-center justify-center text-white glow-shadow-indigo">
            <BookOpen className="w-6 h-6" />
          </div>
          <div>
            <h2 className="text-xl font-bold text-white">Project User Guide & Presentation Deck</h2>
            <p className="text-xs text-slate-400">
              Vault of Codes Major Project Documentation & Submission Material
            </p>
          </div>
        </div>

        <div className="flex items-center space-x-3">
          <a
            href="/AI_Assistant_Prompt_Engineering_Presentation_Submission.pptx"
            download
            className="flex items-center space-x-2 px-4 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-xs shadow-lg shadow-indigo-600/30 transition-all"
          >
            <Download className="w-4 h-4" />
            <span>Download .PPTX Presentation</span>
          </a>
        </div>
      </div>

      {/* Embedded UI Screenshots Showcase */}
      <div className="glass-panel rounded-2xl p-6 border border-slate-800 space-y-4">
        <h3 className="text-base font-bold text-white flex items-center space-x-2 border-b border-slate-800 pb-3">
          <ImageIcon className="w-5 h-5 text-cyan-400" />
          <span>Live Project UI Screenshots Showcase</span>
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
          
          <div className="p-3 bg-slate-900/90 rounded-xl border border-slate-800 space-y-2">
            <span className="font-bold text-indigo-300 block">Slide 4: Assistant Studio Interface</span>
            <img src="/screenshots/studio_dashboard.jpg" alt="Studio Dashboard" className="rounded-lg border border-slate-700/60 w-full object-cover h-44" />
            <p className="text-slate-400 text-[11px]">Interactive Studio with 4 function domain cards and prompt inspector.</p>
          </div>

          <div className="p-3 bg-slate-900/90 rounded-xl border border-slate-800 space-y-2">
            <span className="font-bold text-cyan-300 block">Slide 8: Advisory & Guidance Module</span>
            <img src="/screenshots/advisory_guidance.jpg" alt="Advisory Module" className="rounded-lg border border-slate-700/60 w-full object-cover h-44" />
            <p className="text-slate-400 text-[11px]">Phased Roadmaps, Socratic coaching, and SWOT analysis guidelines.</p>
          </div>

          <div className="p-3 bg-slate-900/90 rounded-xl border border-slate-800 space-y-2">
            <span className="font-bold text-fuchsia-300 block">Slide 9: Side-by-Side Prompt Matrix</span>
            <img src="/screenshots/prompt_matrix.jpg" alt="Prompt Matrix" className="rounded-lg border border-slate-700/60 w-full object-cover h-44" />
            <p className="text-slate-400 text-[11px]">Execute and compare 3 engineered prompts side-by-side on a single query.</p>
          </div>

          <div className="p-3 bg-slate-900/90 rounded-xl border border-slate-800 space-y-2">
            <span className="font-bold text-amber-300 block">Slide 10: Closed-Loop Feedback Modal</span>
            <img src="/screenshots/feedback_modal.jpg" alt="Feedback Modal" className="rounded-lg border border-slate-700/60 w-full object-cover h-44" />
            <p className="text-slate-400 text-[11px]">Interactive Yes/No evaluation, star ratings, quality tags, and feedback store.</p>
          </div>

        </div>
      </div>

      {/* Guide Content */}
      <div className="glass-panel rounded-2xl p-8 border border-slate-800 space-y-6 text-sm text-slate-300 leading-relaxed">
        
        <section className="space-y-3">
          <h3 className="text-lg font-bold text-white flex items-center space-x-2 border-b border-slate-800 pb-2">
            <Terminal className="w-5 h-5 text-indigo-400" />
            <span>1. Overview of AI Assistant Development</span>
          </h3>
          <p>
            The <strong>AI Assistant & Prompt Engineering Framework</strong> is designed to showcase how structured prompt engineering guides Large Language Model (LLM) behavior across multiple domain tasks. The assistant supports 4 core functional domains, each equipped with 3 distinct prompt variations (varying in specificity, tone, and complexity).
          </p>
        </section>

        <section className="space-y-3">
          <h3 className="text-lg font-bold text-white flex items-center space-x-2 border-b border-slate-800 pb-2">
            <Presentation className="w-5 h-5 text-amber-400" />
            <span>2. PowerPoint Presentation Deck Structure (.PPTX)</span>
          </h3>
          <p>
            The generated presentation <code>AI_Assistant_Prompt_Engineering_Presentation_Submission.pptx</code> contains 13 widescreen (16:9) slides covering:
          </p>
          <ol className="list-decimal list-inside space-y-1 text-xs text-slate-400 font-mono">
            <li>Title Slide: Vault of Codes Major Project - AI Assistant Development</li>
            <li>Project Overview & Core Objectives</li>
            <li>System Architecture & Dual Interfaces (Web & Terminal CLI)</li>
            <li><strong>[SCREENSHOT]</strong> AI Assistant Studio Interface</li>
            <li>Function 1: Answering Factual Questions Breakdown</li>
            <li>Function 2: Text Summarization Engineering Strategy</li>
            <li>Function 3: Creative Content Generation Prompt Taxonomy</li>
            <li><strong>[SCREENSHOT]</strong> Function 4: Advisory & Guidance Module</li>
            <li><strong>[SCREENSHOT]</strong> Side-by-Side Prompt Comparison Matrix</li>
            <li><strong>[SCREENSHOT]</strong> Interactive Closed-Loop Feedback Loop Modal</li>
            <li><strong>[SCREENSHOT]</strong> Feedback Analytics Dashboard</li>
            <li>Experimental Results & Prompt Comparative Evaluation Table</li>
            <li>Conclusion & User Guide Launch Commands</li>
          </ol>
        </section>

        <section className="space-y-3">
          <h3 className="text-lg font-bold text-white flex items-center space-x-2 border-b border-slate-800 pb-2">
            <Code className="w-5 h-5 text-indigo-400" />
            <span>3. How to Launch CLI & Web Applications</span>
          </h3>
          <div className="p-4 bg-slate-950 rounded-xl border border-slate-800 text-xs font-mono space-y-2 text-indigo-300">
            <p># Run Interactive Terminal CLI</p>
            <p className="text-white">python assistant_cli.py</p>
            <br />
            <p># Run Web Application Development Server</p>
            <p className="text-white">cd vault_of_codes_ai_assistant</p>
            <p className="text-white">npm install</p>
            <p className="text-white">npm run dev</p>
          </div>
        </section>

      </div>
    </div>
  );
}
