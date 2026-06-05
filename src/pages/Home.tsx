// src/pages/Home.tsx
import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';

const Home = () => {
  const [candidates, setCandidates] = useState<any[]>([]);

  useEffect(() => {
    // Simulating an async API call
    const fetchData = async () => {
      const mockData = [
        { id: 1, name: "Sarah Doe", field: "Software Engineering", color: "bg-blue-100" },
        { id: 2, name: "John Smith", field: "Accounting", color: "bg-green-100" },
      ];
      setCandidates(mockData);
    };
    fetchData();
  }, []);

  return (
    <div className="p-10">
      <header className="text-center py-20 bg-gradient-to-r from-blue-500 to-indigo-600 text-white rounded-3xl mb-10">
        <h1 className="text-5xl font-extrabold mb-4">Find Your Next Expert</h1>
        <p className="text-xl">The #1 Platform for verified CVs and professional talent.</p>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {candidates.map((c) => (
          <div key={c.id} className={`${c.color} p-6 rounded-xl border-2 border-transparent hover:border-blue-500 transition shadow-sm`}>
            <h3 className="text-xl font-bold">{c.name}</h3>
            <p className="text-gray-600 mb-4">{c.field}</p>
            <Link to={`/candidate/${c.id}`} className="text-blue-600 font-semibold underline">View Full CV</Link>
          </div>
        ))}
      </div>
    </div>
  );
};
export default Home;