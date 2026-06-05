import { Link } from 'react-router-dom';

const About = () => {
  // Mock data for the team section - demonstrating the use of mapping
  const team = [
    { name: "Alex Rivera", role: "Founder & CEO", image: "https://api.dicebear.com/7.x/avataaars/svg?seed=Alex" },
    { name: "Sarah Chen", role: "Head of Talent", image: "https://api.dicebear.com/7.x/avataaars/svg?seed=Sarah" },
    { name: "Marcus Tso", role: "Lead Developer", image: "https://api.dicebear.com/7.x/avataaars/svg?seed=Marcus" },
  ];

  return (
    <div className="bg-white min-h-screen">
      {/* 1. Hero Section */}
      <section className="bg-slate-900 text-white py-20 px-6 text-center">
        <h1 className="text-5xl font-extrabold mb-4">
          We’re on a mission to <span className="text-blue-400">humanize</span> hiring.
        </h1>
        <p className="text-xl text-slate-400 max-w-2xl mx-auto">
          HireHub was built to bridge the gap between extraordinary talent and the world's most innovative companies.
        </p>
      </section>

      {/* 2. Our Story Section */}
      <section className="max-w-6xl mx-auto py-20 px-6 grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
        <div>
          <h2 className="text-3xl font-bold text-slate-800 mb-6 border-l-4 border-pink-500 pl-4">Our Story</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            Founded in 2024, HireHub started as a small project to help software engineers showcase their skills beyond a simple PDF. We realized that every professional—from surgeons to accountants—needs a platform that makes their expertise shine.
          </p>
          <p className="text-slate-600 leading-relaxed">
            Today, we host thousands of CVs and help hundreds of recruiters find the perfect match every single day.
          </p>
        </div>
        <div className="bg-gradient-to-br from-blue-500 to-pink-500 rounded-3xl p-1 h-80 shadow-2xl">
           <div className="bg-white h-full w-full rounded-[1.4rem] flex items-center justify-center p-8 text-center">
              <span className="text-6xl mb-4">🚀</span>
              <h3 className="text-2xl font-bold text-slate-800">10,000+ Professionals Hired</h3>
           </div>
        </div>
      </section>

      {/* 3. Team Section (Mapping Example) */}
      <section className="bg-slate-50 py-20 px-6">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-bold text-center text-slate-800 mb-12">Meet the Visionaries</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10">
            {team.map((member, index) => (
              <div key={index} className="bg-white p-8 rounded-2xl shadow-sm hover:shadow-xl transition-shadow text-center border border-slate-100">
                <img 
                  src={member.image} 
                  alt={member.name} 
                  className="w-24 h-24 mx-auto rounded-full mb-4 bg-slate-100"
                />
                <h4 className="text-xl font-bold text-slate-800">{member.name}</h4>
                <p className="text-blue-600 font-medium">{member.role}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Call to Action */}
      <section className="py-20 text-center">
        <h2 className="text-3xl font-bold mb-6">Ready to join the community?</h2>
        <div className="flex justify-center gap-4">
          <Link to="/signup" className="bg-blue-600 text-white px-8 py-3 rounded-full font-bold hover:bg-blue-700 transition">
            Create Your CV
          </Link>
          <Link to="/categories" className="border border-slate-300 px-8 py-3 rounded-full font-bold hover:bg-slate-50 transition">
            Browse Talent
          </Link>
        </div>
      </section>
    </div>
  );
};

export default About;