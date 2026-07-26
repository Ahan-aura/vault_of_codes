import React from 'react';
import { HelpCircle, FileText, Sparkles, Compass, CheckCircle2 } from 'lucide-react';
import { FUNCTIONALITIES } from '../data/prompts';

const iconMap = {
  HelpCircle: HelpCircle,
  FileText: FileText,
  Sparkles: Sparkles,
  Compass: Compass
};

export default function FunctionSelector({ selectedFunc, onSelectFunc }) {
  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-lg font-bold text-white flex items-center space-x-2">
            <span className="flex items-center justify-center w-6 h-6 rounded-full bg-indigo-500/20 text-indigo-400 text-xs font-bold">1</span>
            <span>Select AI Functionality</span>
          </h2>
          <p className="text-xs text-slate-400 mt-0.5">
            Choose from 4 core functional domains specified in the Vault of Codes project requirements
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {FUNCTIONALITIES.map((func) => {
          const IconComponent = iconMap[func.icon] || HelpCircle;
          const isSelected = selectedFunc.id === func.id;

          return (
            <div
              key={func.id}
              onClick={() => onSelectFunc(func)}
              className={`relative cursor-pointer rounded-2xl p-5 transition-all duration-300 ${
                isSelected
                  ? 'glass-card-selected ring-2 ring-indigo-500'
                  : 'glass-panel glass-panel-hover'
              }`}
            >
              {/* Selected indicator */}
              {isSelected && (
                <div className="absolute top-4 right-4 text-indigo-400">
                  <CheckCircle2 className="w-5 h-5 fill-indigo-500/20 text-indigo-400" />
                </div>
              )}

              {/* Icon */}
              <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${func.color} flex items-center justify-center text-white mb-4 shadow-lg`}>
                <IconComponent className="w-6 h-6" />
              </div>

              {/* Badge */}
              <span className="inline-block px-2.5 py-0.5 text-[10px] font-extrabold uppercase tracking-wider rounded-md bg-slate-800 text-indigo-300 border border-slate-700/60 mb-2">
                {func.badge}
              </span>

              {/* Title & Description */}
              <h3 className="text-base font-bold text-white mb-1 group-hover:text-indigo-300 transition-colors">
                {func.title}
              </h3>
              <p className="text-xs text-slate-400 line-clamp-2 leading-relaxed">
                {func.description}
              </p>
            </div>
          );
        })}
      </div>
    </div>
  );
}
