import React, { useState } from 'react';
import { ThumbsUp, ThumbsDown, Star, CheckCircle, X } from 'lucide-react';

export default function FeedbackModal({ isOpen, onClose, onSubmitFeedback, promptName, funcTitle }) {
  const [helpful, setHelpful] = useState('yes');
  const [rating, setRating] = useState(5);
  const [selectedTags, setSelectedTags] = useState(['Clear', 'Accurate']);
  const [comment, setComment] = useState('');

  if (!isOpen) return null;

  const availableTags = ['Accurate', 'Clear', 'Creative', 'Well-Structured', 'Too Short', 'Needs Detail', 'Too Wordy'];

  const toggleTag = (tag) => {
    if (selectedTags.includes(tag)) {
      setSelectedTags(selectedTags.filter((t) => t !== tag));
    } else {
      setSelectedTags([...selectedTags, tag]);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmitFeedback({
      timestamp: new Date().toLocaleString(),
      funcTitle,
      promptName,
      helpful,
      rating,
      tags: selectedTags,
      comment
    });
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md animate-fade-in">
      <div className="glass-panel w-full max-w-lg rounded-2xl p-6 border border-slate-800 space-y-5 shadow-2xl relative">
        
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-slate-400 hover:text-white p-1 rounded-lg hover:bg-slate-800"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Title */}
        <div>
          <h3 className="text-lg font-bold text-white flex items-center space-x-2">
            <span>Response Feedback Loop</span>
          </h3>
          <p className="text-xs text-slate-400 mt-1 font-mono">
            {funcTitle} — {promptName}
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          
          {/* Question 1: Was this response helpful? */}
          <div className="space-y-2">
            <label className="text-xs font-semibold text-slate-300 block">
              Was this response helpful?
            </label>
            <div className="grid grid-cols-2 gap-3">
              <button
                type="button"
                onClick={() => setHelpful('yes')}
                className={`flex items-center justify-center space-x-2 py-2.5 rounded-xl border text-xs font-bold transition-all ${
                  helpful === 'yes'
                    ? 'bg-emerald-500/20 border-emerald-500 text-emerald-300 shadow-lg shadow-emerald-500/20'
                    : 'bg-slate-900/60 border-slate-800 text-slate-400 hover:bg-slate-800'
                }`}
              >
                <ThumbsUp className="w-4 h-4" />
                <span>Yes, Helpful</span>
              </button>

              <button
                type="button"
                onClick={() => setHelpful('no')}
                className={`flex items-center justify-center space-x-2 py-2.5 rounded-xl border text-xs font-bold transition-all ${
                  helpful === 'no'
                    ? 'bg-rose-500/20 border-rose-500 text-rose-300 shadow-lg shadow-rose-500/20'
                    : 'bg-slate-900/60 border-slate-800 text-slate-400 hover:bg-slate-800'
                }`}
              >
                <ThumbsDown className="w-4 h-4" />
                <span>Needs Improvement</span>
              </button>
            </div>
          </div>

          {/* Star Rating */}
          <div className="space-y-2">
            <label className="text-xs font-semibold text-slate-300 block">
              Overall Quality Rating (1–5 Stars)
            </label>
            <div className="flex items-center space-x-2 bg-slate-900/80 p-3 rounded-xl border border-slate-800 justify-center">
              {[1, 2, 3, 4, 5].map((star) => (
                <button
                  key={star}
                  type="button"
                  onClick={() => setRating(star)}
                  className="p-1 transition-transform hover:scale-125 focus:outline-none"
                >
                  <Star
                    className={`w-6 h-6 ${
                      star <= rating
                        ? 'fill-amber-400 text-amber-400'
                        : 'text-slate-700'
                    }`}
                  />
                </button>
              ))}
              <span className="ml-3 text-xs font-mono font-bold text-amber-400">
                {rating}.0 / 5.0
              </span>
            </div>
          </div>

          {/* Quality Tags */}
          <div className="space-y-2">
            <label className="text-xs font-semibold text-slate-300 block">
              Select Quality Tags
            </label>
            <div className="flex flex-wrap gap-2">
              {availableTags.map((tag) => {
                const isSelected = selectedTags.includes(tag);
                return (
                  <button
                    key={tag}
                    type="button"
                    onClick={() => toggleTag(tag)}
                    className={`px-3 py-1 rounded-lg text-xs font-medium transition-all ${
                      isSelected
                        ? 'bg-indigo-600 text-white border border-indigo-500'
                        : 'bg-slate-900 border border-slate-800 text-slate-400 hover:border-slate-700'
                    }`}
                  >
                    {tag}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Comment */}
          <div className="space-y-2">
            <label className="text-xs font-semibold text-slate-300 block">
              Additional Suggestions / Refinements (Optional)
            </label>
            <textarea
              value={comment}
              onChange={(e) => setComment(e.target.value)}
              placeholder="Suggest prompt improvements or describe what worked well..."
              rows={2}
              className="w-full rounded-xl bg-slate-900 border border-slate-800 p-3 text-xs text-slate-100 placeholder-slate-500 focus:outline-none focus:ring-1 focus:ring-indigo-500"
            />
          </div>

          {/* Submit */}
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
              className="flex items-center space-x-2 px-5 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-xs shadow-lg shadow-indigo-600/30 transition-all"
            >
              <CheckCircle className="w-4 h-4" />
              <span>Save Feedback</span>
            </button>
          </div>

        </form>
      </div>
    </div>
  );
}
