// frontend/pages/about.tsx
import React from 'react';
import ResumeGenerator from '../components/ResumeGenerator';

const About = () => (
  <div className="min-h-screen bg-white text-gray-800 p-8">
    <h2 className="text-3xl font-semibold mb-4">About Me</h2>
    <p className="mb-4">
      This is the about page. It contains information about the person, their background, and interests.
    </p>
    <ResumeGenerator />
  </div>
);

export default About;
