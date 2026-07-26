import React, { useState } from 'react';
import Header from './components/Header';
import FunctionSelector from './components/FunctionSelector';
import PromptSelector from './components/PromptSelector';
import QueryInput from './components/QueryInput';
import ResponseDisplay from './components/ResponseDisplay';
import FeedbackModal from './components/FeedbackModal';
import ApiSettingsModal from './components/ApiSettingsModal';
import PromptMatrix from './components/PromptMatrix';
import FeedbackAnalytics from './components/FeedbackAnalytics';
import UserGuideView from './components/UserGuideView';
import { FUNCTIONALITIES, MOCK_PREVIOUS_FEEDBACK } from './data/prompts';
import { generateAIContent } from './utils/aiService';

export default function App() {
  const [activeTab, setActiveTab] = useState('studio');

  // Studio State
  const [selectedFunc, setSelectedFunc] = useState(FUNCTIONALITIES[0]);
  const [selectedPrompt, setSelectedPrompt] = useState(FUNCTIONALITIES[0].prompts[0]);
  const [query, setQuery] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [aiResponse, setAiResponse] = useState(null);

  // API Config State
  const [apiConfig, setApiConfig] = useState({ provider: 'simulation', apiKey: '' });
  const [isApiModalOpen, setIsApiModalOpen] = useState(false);

  // Feedback State
  const [isFeedbackOpen, setIsFeedbackOpen] = useState(false);
  const [feedbackList, setFeedbackList] = useState(MOCK_PREVIOUS_FEEDBACK);

  const handleSelectFunc = (func) => {
    setSelectedFunc(func);
    setSelectedPrompt(func.prompts[0]);
    setQuery('');
    setAiResponse(null);
  };

  const handleSelectPrompt = (prompt) => {
    setSelectedPrompt(prompt);
  };

  const handleExecuteAI = async () => {
    if (!query.trim()) return;
    setIsLoading(true);
    setAiResponse(null);

    const startTime = Date.now();
    try {
      const res = await generateAIContent({
        prompt: selectedPrompt,
        query,
        apiKey: apiConfig.apiKey,
        provider: apiConfig.provider
      });

      const endTime = Date.now();
      setAiResponse({
        content: res.content,
        providerLabel: res.provider,
        latency: endTime - startTime || 120,
        tokens: Math.floor(res.content.length / 4)
      });
    } catch (err) {
      setAiResponse({
        content: `Error generating content: ${err.message}`,
        latency: 0,
        tokens: 0
      });
    } finally {
      setIsLoading(false);
    }
  };

  const handleSaveFeedback = (feedbackRecord) => {
    setFeedbackList([feedbackRecord, ...feedbackList]);
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col">
      
      {/* Top Header & Navigation */}
      <Header
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        onOpenApiSettings={() => setIsApiModalOpen(true)}
        apiConfig={apiConfig}
      />

      {/* Main Content Area */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
        
        {activeTab === 'studio' && (
          <div className="space-y-8 animate-fade-in">
            {/* Step 1: Functionality Selector */}
            <FunctionSelector
              selectedFunc={selectedFunc}
              onSelectFunc={handleSelectFunc}
            />

            {/* Step 2: Prompt Variation Selector */}
            <PromptSelector
              functionData={selectedFunc}
              selectedPrompt={selectedPrompt}
              onSelectPrompt={handleSelectPrompt}
            />

            {/* Step 3: Input Form */}
            <QueryInput
              functionData={selectedFunc}
              query={query}
              setQuery={setQuery}
              onExecute={handleExecuteAI}
              isLoading={isLoading}
            />

            {/* Step 4: Output & Response Display */}
            <ResponseDisplay
              response={aiResponse}
              prompt={selectedPrompt}
              onOpenFeedback={() => setIsFeedbackOpen(true)}
            />
          </div>
        )}

        {activeTab === 'matrix' && (
          <div className="animate-fade-in">
            <PromptMatrix apiConfig={apiConfig} />
          </div>
        )}

        {activeTab === 'analytics' && (
          <div className="animate-fade-in">
            <FeedbackAnalytics feedbackList={feedbackList} />
          </div>
        )}

        {activeTab === 'docs' && (
          <div className="animate-fade-in">
            <UserGuideView />
          </div>
        )}

      </main>

      {/* Feedback Modal */}
      <FeedbackModal
        isOpen={isFeedbackOpen}
        onClose={() => setIsFeedbackOpen(false)}
        onSubmitFeedback={handleSaveFeedback}
        promptName={selectedPrompt.name}
        funcTitle={selectedFunc.title}
      />

      {/* API Settings Modal */}
      <ApiSettingsModal
        isOpen={isApiModalOpen}
        onClose={() => setIsApiModalOpen(false)}
        apiConfig={apiConfig}
        setApiConfig={setApiConfig}
      />

      {/* Footer */}
      <footer className="glass-panel border-t border-slate-800/80 py-6 text-center text-xs text-slate-500 font-medium">
        <p>Vault of Codes Major Project — AI Assistant Development & Prompt Engineering</p>
        <p className="text-[11px] text-slate-600 mt-1">
          Supports Live OpenAI & Google Gemini APIs + Smart Offline Engine | Python CLI & Presentation Deck (.PPTX)
        </p>
      </footer>
    </div>
  );
}
