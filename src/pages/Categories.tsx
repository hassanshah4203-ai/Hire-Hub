import { NavLink, Outlet } from 'react-router-dom';

const Categories = () => {
  // List of categories to map through
  const categoryList = [
    { id: 'software', name: 'Software Engineering', icon: '💻', color: 'hover:bg-blue-500' },
    { id: 'medical', name: 'Medical & Healthcare', icon: '🏥', color: 'hover:bg-red-500' },
    { id: 'accounting', name: 'Finance & Accounting', icon: '📊', color: 'hover:bg-green-500' },
    { id: 'design', name: 'Graphic Design', icon: '🎨', color: 'hover:bg-pink-500' },
  ];

  return (
    <div className="min-h-screen bg-gray-50 p-8">
      <h1 className="text-4xl font-bold text-center mb-10 text-slate-800">
        Browse by <span className="text-blue-600">Industry</span>
      </h1>

      <div className="flex flex-col md:flex-row gap-8 max-w-7xl mx-auto">
        
        {/* Sidebar: Sub-Navigation */}
        <aside className="w-full md:w-1/4 flex flex-col gap-4">
          {categoryList.map((cat) => (
            <NavLink
              key={cat.id}
              to={`/categories/${cat.id}`}
              className={({ isActive }) => `
                flex items-center gap-3 p-4 rounded-xl transition-all duration-300 shadow-sm
                ${isActive 
                  ? 'bg-blue-600 text-white translate-x-2' 
                  : `bg-white text-slate-700 ${cat.color} hover:text-white`
                }
              `}
            >
              <span className="text-2xl">{cat.icon}</span>
              <span className="font-semibold">{cat.name}</span>
            </NavLink>
          ))}
        </aside>

        {/* Content Area: Where Nested Content Appears */}
        <main className="w-full md:w-3/4 bg-white rounded-2xl shadow-xl p-8 border border-gray-100">
          <Outlet /> 
          {/* ^ This is where the CategoryListContent component will render */}
        </main>
      </div>
    </div>
  );
};

export default Categories;