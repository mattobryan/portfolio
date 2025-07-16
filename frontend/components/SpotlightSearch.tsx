// frontend/components/SpotlightSearch.tsx
import { useRouter } from 'next/router';
import React, { useState } from 'react';

const SpotlightSearch: React.FC = () => {
  const router = useRouter();
  const [query, setQuery] = useState('');

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      const q = query.toLowerCase();
      if (q.includes('home')) router.push('/');
      else if (q.includes('about')) router.push('/about');
      else if (q.includes('projects')) router.push('/projects');
      else if (q.includes('demos')) router.push('/demos');
      else if (q.includes('contact')) router.push('/contact');
      else setQuery('');
    }
  };

  return (
    <div className="fixed top-4 right-4">
      <input
        type="text"
        placeholder="Quick search (e.g., 'projects')"
        className="border p-2 rounded shadow"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        onKeyDown={handleKeyDown}
      />
    </div>
  );
};

export default SpotlightSearch;
