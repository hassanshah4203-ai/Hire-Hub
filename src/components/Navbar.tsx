// src/components/Navbar.tsx
import { NavLink, Link } from 'react-router-dom';

const Navbar = () => {
  return (
    <nav className="bg-white shadow-md p-4 flex justify-between items-center px-10">
      <Link to="/" className="text-2xl font-bold text-blue-600">HireHub</Link>
      <div className="space-x-6 flex items-center">
        <NavLink to="/" className={({isActive}) => isActive ? "text-blue-600 font-bold" : "text-gray-600"}>Home</NavLink>
        <NavLink to="/categories" className={({isActive}) => isActive ? "text-blue-600 font-bold" : "text-gray-600"}>Categories</NavLink>
        <Link to="/login" className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700">Login</Link>
        <Link to="/signup" className="border border-blue-600 text-blue-600 px-4 py-2 rounded-lg">Sign Up</Link>
      </div>
    </nav>
  );
};
export default Navbar;