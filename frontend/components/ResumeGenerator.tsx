// frontend/components/ResumeGenerator.tsx
import React, { useState } from 'react';

const ResumeGenerator: React.FC = () => {
  const [details, setDetails] = useState('');
  const [resume, setResume] = useState('');
  const [loading, setLoading] = useState(false);

  const handleGenerate = async () => {
    if (!details) return;
    setLoading(true);
    try {
      const res = await fetch(`http://localhost:8000/ask?question=${encodeURIComponent("Generate a concise resume summary for: " + details)}`);
      const data = await res.json();
      setResume(data.answer);
    } catch (err) {
      setResume('Error generating resume.');
    }
    setLoading(false);
  };

  return (
    <div className="mt-6 p-4 border rounded-lg bg-gray-50">
      <h3 className="text-xl font-medium mb-2">Resume Generator</h3>
      <textarea
        placeholder="Enter your profile details (skills, education, experience) ..."
        className="w-full border p-2 rounded mb-2"
        rows={4}
        value={details}
        onChange={(e) => setDetails(e.target.value)}
      />
      <button
        onClick={handleGenerate}
        className="bg-blue-500 text-white px-4 py-2 rounded"
        disabled={loading}
      >
        {loading ? 'Generating...' : 'Generate Resume'}
      </button>
      {resume && (
        <div className="mt-4 bg-white p-3 border rounded">
          <h4 className="font-semibold">Generated Resume:</h4>
          <p className="whitespace-pre-wrap">{resume}</p>
        </div>
      )}
    </div>
  );
};

export default ResumeGenerator;
// This component allows users to input their profile details and generates a concise resume summary using an API call.