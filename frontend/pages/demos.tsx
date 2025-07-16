// frontend/pages/demos.tsx
import React, { useState } from 'react';

const Demos = () => {
  const [inputText, setInputText] = useState('');
  const [summary, setSummary] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSummarize = async () => {
    if (!inputText) return;
    setLoading(true);
    try {
      // Use Transformers.js via dynamic import (client-side)
      const { pipeline } = await import('@huggingface/transformers');
      const summarizer = await pipeline('summarization');
      const output: any = await summarizer(inputText);
      setSummary(output[0]?.summary_text || '');
    } catch (err) {
      setSummary('Error summarizing text.');
    }
    setLoading(false);
  };

  return (
    <div className="min-h-screen bg-white p-8">
      <h2 className="text-3xl font-semibold mb-4">AI Demos</h2>
      <div className="mb-6">
        <h3 className="text-xl font-medium mb-2">Text Summarizer</h3>
        <textarea
          className="w-full border p-2 rounded mb-2"
          rows={4}
          placeholder="Paste text here to summarize..."
          value={inputText}
          onChange={(e) => setInputText(e.target.value)}
        />
        <button
          onClick={handleSummarize}
          className="bg-green-500 text-white px-4 py-2 rounded"
          disabled={loading}
        >
          {loading ? 'Summarizing...' : 'Summarize'}
        </button>
        {summary && (
          <div className="mt-4 p-3 bg-gray-100 rounded">
            <h4 className="font-semibold">Summary:</h4>
            <p className="whitespace-pre-wrap">{summary}</p>
          </div>
        )}
      </div>
      {/* Additional demos can be added similarly */}
    </div>
  );
};

export default Demos;
