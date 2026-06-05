import { useParams } from 'react-router-dom';

const CategoryListContent = () => {
  const { categoryId } = useParams(); // Gets 'software', 'medical', etc., from URL

  // Mock data for candidates
  const candidates = [
    { id: 101, name: "Alice Johnson", role: "Frontend Developer", cat: "software" },
    { id: 102, name: "Dr. Mark Ross", role: "Surgeon", cat: "medical" },
    { id: 103, name: "Emma Wilson", role: "CPA Accountant", cat: "accounting" },
    { id: 104, name: "James Lee", role: "UI Designer", cat: "design" },
  ];

  // Filter candidates based on the URL parameter
  const filteredCandidates = candidates.filter(c => c.cat === categoryId);

  return (
    <div>
      <h2 className="text-2xl font-bold mb-6 capitalize text-blue-600">
        Results for {categoryId}
      </h2>
      
      {filteredCandidates.length > 0 ? (
        <div className="space-y-4">
          {filteredCandidates.map(person => (
            <div key={person.id} className="flex justify-between items-center p-4 border-b hover:bg-slate-50 transition">
              <div>
                <p className="text-lg font-bold">{person.name}</p>
                <p className="text-slate-500">{person.role}</p>
              </div>
              <button className="bg-blue-100 text-blue-700 px-4 py-2 rounded-full font-medium hover:bg-blue-200">
                View Profile
              </button>
            </div>
          ))}
        </div>
      ) : (
        <p className="text-slate-400 italic">Select a category to see candidates.</p>
      )}
    </div>
  );
};

export default CategoryListContent;