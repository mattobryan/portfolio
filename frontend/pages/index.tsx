// frontend/pages/index.tsx
import { useState } from 'react';
import { motion } from 'framer-motion';
import AvatarAssistant from '../components/AvatarAssistant';
import SpotlightSearch from '../components/SpotlightSearch';

export default function Home() {
  const [visitorType, setVisitorType] = useState<string>('guest');

  const handleVisitorChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    setVisitorType(e.target.value);
  };

  return (
    <div className="min-h-screen bg-gray-100 text-gray-800 p-8">
      <SpotlightSearch />
      <div className="flex items-center justify-between">
        <motion.h1 
          className="text-4xl font-bold"
          animate={{ x: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          Welcome to Project Portfolio
        </motion.h1>
        <div className="space-y-2">
          <label className="block text-sm font-medium">Visitor Type:</label>
          <select
            value={visitorType}
            onChange={handleVisitorChange}
            className="border border-gray-400 rounded px-2 py-1"
          >
            <option value="guest">Guest</option>
            <option value="recruiter">Recruiter</option>
            <option value="researcher">Researcher</option>
            <option value="student">Student</option>
          </select>
        </div>
      </div>

      <div className="mt-6">
        {visitorType === 'guest' && (
          <p>Hello! Explore my projects and demos. Select a visitor type for personalized info.</p>
        )}
        {visitorType === 'recruiter' && (
          <p>As a recruiter, you'll see my key accomplishments, skills, and available positions.</p>
        )}
        {visitorType === 'researcher' && (
          <p>As a researcher, check out my publications, collaborations, and research interests.</p>
        )}
        {visitorType === 'student' && (
          <p>As a student, find mentorship resources, learning projects, and guidance information.</p>
        )}
      </div>

      <div className="mt-10">
        <AvatarAssistant />
      </div>
    </div>
  );
}
// This is the main page of the Next.js application.
// It includes a spotlight search component, a visitor type selector, and an avatar assistant.  