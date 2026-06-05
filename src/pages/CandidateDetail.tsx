import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';

// 1. Define the Shape of our Data (TypeScript Interface)
interface Candidate {
  id: string;
  name: string;
  role: string;
  email: string;
  experience: string;
  education: string;
  skills: string[];
  bio: string;
}

const CandidateDetail = () => {
  const { id } = useParams(); // Grabs the ID from the URL
  const navigate = useNavigate(); // To allow the user to go back
  
  const [candidate, setCandidate] = useState<Candidate | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchCandidateData = async () => {
      setLoading(true);
      // Simulate an API delay
      await new Promise((resolve) => setTimeout(resolve, 800));

      // Mock Data - In a real app, this would be: fetch(`/api/users/${id}`)
      const allData: Record<string, Candidate> = {
        "1": {
          id: "1",
          name: "Sarah Doe",
          role: "Software Engineering",
          email: "sarah.dev@example.com",
          experience: "5 Years at TechCorp",
          education: "BSc Computer Science",
          skills: ["React", "TypeScript", "Node.js", "Tailwind"],
          bio: "Passionate full-stack developer with a focus on creating performant web applications."
        },
        "2": {
          id: "2",
          name: "John Smith",
          role: "Accounting",
          email: "jsmith.finance@example.com",
          experience: "10 Years in Corporate Finance",
          education: "Master of Accountancy",
          skills: ["Auditing", "Tax Preparation", "Excel", "SAP"],
          bio: "Detail-oriented accountant specializing in corporate tax and financial auditing."
        }
      };

      setCandidate(allData[id || ""] || null);
      setLoading(false);
    };

    fetchCandidateData();
  }, [id]);

  if (loading) {
    return (
      <div className="flex justify-center items-center h-screen">
        <div className="animate-spin rounded-full h-16 w-16 border-t-4 border-blue-600"></div>
      </div>
    );
  }

  if (!candidate) {
    return <div className="text-center py-20 text-2xl">Candidate not found!</div>;
  }

  return (
    <div className="max-w-4xl mx-auto my-12 p-8 bg-white shadow-2xl rounded-3xl border border-gray-100">
      {/* Header Section */}
      <button 
        onClick={() => navigate(-1)} 
        className="mb-6 text-blue-600 font-semibold hover:underline flex items-center gap-2"
      >
        ← Back to Browse
      </button>

      <div className="flex flex-col md:flex-row justify-between items-start md:items-center border-b pb-8 mb-8">
        <div>
          <h1 className="text-4xl font-extrabold text-slate-800">{candidate.name}</h1>
          <p className="text-xl text-blue-600 font-medium">{candidate.role}</p>
        </div>
        <div className="mt-4 md:mt-0 space-x-3">
          <button className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition">Hire Me</button>
          <button className="border border-gray-300 px-6 py-2 rounded-lg hover:bg-gray-50 transition">Download CV</button>
        </div>
      </div>

      {/* Grid Content */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
        
        {/* Left Column: Sidebar Info */}
        <div className="md:col-span-1 space-y-8">
          <div>
            <h3 className="text-gray-400 uppercase text-xs font-bold tracking-widest mb-2">Contact Info</h3>
            <p className="text-slate-700 font-medium">{candidate.email}</p>
          </div>

          <div>
            <h3 className="text-gray-400 uppercase text-xs font-bold tracking-widest mb-2">Technical Skills</h3>
            <div className="flex flex-wrap gap-2">
              {candidate.skills.map((skill, index) => (
                <span key={index} className="bg-pink-100 text-pink-600 px-3 py-1 rounded-full text-sm font-bold">
                  {skill}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Right Column: Detailed Experience */}
        <div className="md:col-span-2 space-y-8">
          <div>
            <h3 className="text-xl font-bold text-slate-800 mb-3 border-l-4 border-blue-600 pl-3">Professional Bio</h3>
            <p className="text-slate-600 leading-relaxed">{candidate.bio}</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div className="bg-slate-50 p-5 rounded-xl">
              <h4 className="font-bold text-slate-800">Experience</h4>
              <p className="text-slate-600">{candidate.experience}</p>
            </div>
            <div className="bg-slate-50 p-5 rounded-xl">
              <h4 className="font-bold text-slate-800">Education</h4>
              <p className="text-slate-600">{candidate.education}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CandidateDetail;