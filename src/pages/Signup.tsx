import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';

const Signup = () => {
  // 1. State for form inputs
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [field, setField] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [error, setError] = useState('');

  const navigate = useNavigate();

  // 2. Handle Form Submission
  const handleSignup = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    // Logic: Check if passwords match
    if (password !== confirmPassword) {
      setError("Passwords do not match!");
      return;
    }

    // Logic: Check if all fields are filled
    if (!fullName || !email || !field || !password) {
      setError("Please fill in all fields.");
      return;
    }

    console.log("Registering User:", { fullName, email, field, password });
    
    // Simulate Success
    alert("Account Created Successfully! Please login.");
    navigate('/login');
  };

  return (
    <div className="min-h-screen flex items-center justify-center px-4 bg-slate-50 py-12">
      {/* Decorative Blobs */}
      <div className="absolute top-10 right-10 w-72 h-72 bg-purple-300 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse"></div>
      <div className="absolute bottom-10 left-10 w-72 h-72 bg-blue-300 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse"></div>

      <div className="relative bg-white p-10 rounded-3xl shadow-2xl border border-gray-100 w-full max-w-lg">
        <div className="text-center mb-8">
          <h2 className="text-4xl font-extrabold text-slate-800">Join HireHub</h2>
          <p className="text-slate-500 mt-2 text-lg">Showcase your CV to the world</p>
        </div>

        {error && (
          <div className="bg-pink-50 border-l-4 border-pink-500 text-pink-700 p-4 mb-6 rounded shadow-sm">
            <p className="font-bold">Error</p>
            <p className="text-sm">{error}</p>
          </div>
        )}

        <form onSubmit={handleSignup} className="space-y-5">
          {/* Full Name */}
          <div className="flex flex-col">
            <label className="block text-sm font-bold text-slate-700 mb-1">Full Name</label>
            <input
              type="text"
              placeholder="John Doe"
              className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-blue-500 outline-none transition shadow-sm"
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
            />
          </div>

          {/* Email */}
          <div className="flex flex-col">
            <label className="block text-sm font-bold text-slate-700 mb-1">Email Address</label>
            <input
              type="email"
              placeholder="john@example.com"
              className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-blue-500 outline-none transition shadow-sm"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>

          {/* Professional Field (Select Dropdown) */}
          <div className="flex flex-col">
            <label className="block text-sm font-bold text-slate-700 mb-1">Professional Field</label>
            <select
              className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-blue-500 outline-none transition shadow-sm bg-white"
              value={field}
              onChange={(e) => setField(e.target.value)}
            >
              <option value="">Select your industry...</option>
              <option value="software">Software Engineering</option>
              <option value="medical">Medicine / Healthcare</option>
              <option value="accounting">Accounting / Finance</option>
              <option value="design">Graphic Design</option>
              <option value="other">Other</option>
            </select>
          </div>

          {/* Password Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="flex flex-col">
              <label className="block text-sm font-bold text-slate-700 mb-1">Password</label>
              <input
                type="password"
                placeholder="••••••••"
                className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-blue-500 outline-none transition shadow-sm"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
            </div>
            <div className="flex flex-col">
              <label className="block text-sm font-bold text-slate-700 mb-1">Confirm Password</label>
              <input
                type="password"
                placeholder="••••••••"
                className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-blue-500 outline-none transition shadow-sm"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
              />
            </div>
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            className="w-full bg-gradient-to-r from-pink-500 to-rose-500 text-white font-bold py-4 rounded-2xl hover:shadow-pink-200 hover:shadow-lg transition-all transform hover:-translate-y-1 active:scale-95 mt-4"
          >
            Create My Profile
          </button>
        </form>

        <div className="mt-8 text-center border-t pt-6">
          <p className="text-slate-600">
            Already have an account?{' '}
            <Link to="/login" className="text-blue-600 font-bold hover:underline">
              Log In
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Signup;