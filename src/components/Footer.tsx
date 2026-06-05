import { Link } from 'react-router-dom';

const Footer = () => {
  return (
    <footer className="bg-slate-900 text-white pt-12 pb-6 px-10">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-10">
        
        {/* Branding Section */}
        <div className="space-y-4">
          <h2 className="text-2xl font-extrabold bg-gradient-to-r from-blue-400 to-pink-500 bg-clip-text text-transparent">
            HireHub
          </h2>
          <p className="text-slate-400 max-w-xs">
            The world's most transparent recruitment platform. Find elite talent or showcase your professional journey today.
          </p>
        </div>

        {/* Navigation Links */}
        <div>
          <h3 className="text-lg font-semibold mb-4 text-blue-400 underline underline-offset-8 decoration-2 decoration-pink-500">
            Quick Links
          </h3>
          <ul className="space-y-3">
            <li>
              <Link to="/" className="text-slate-300 hover:text-white transition-colors duration-200">
                Home
              </Link>
            </li>
            <li>
              <Link to="/about" className="text-slate-300 hover:text-white transition-colors duration-200">
                About Us
              </Link>
            </li>
            <li>
              <Link to="/contact" className="text-slate-300 hover:text-white transition-colors duration-200">
                Contact Support
              </Link>
            </li>
            <li>
              <Link to="/categories" className="text-slate-300 hover:text-white transition-colors duration-200">
                Browse Categories
              </Link>
            </li>
          </ul>
        </div>

        {/* Contact/Social Section */}
        <div>
          <h3 className="text-lg font-semibold mb-4 text-blue-400 underline underline-offset-8 decoration-2 decoration-pink-500">
            Get in Touch
          </h3>
          <p className="text-slate-300 mb-2">Email: hello@hirehub.com</p>
          <p className="text-slate-300 mb-6">Phone: +1 (555) 000-1111</p>
          
          <div className="flex space-x-4">
            {/* Simple colored circles to represent social icons */}
            <div className="w-8 h-8 rounded-full bg-blue-600 flex items-center justify-center cursor-pointer hover:scale-110 transition-transform">In</div>
            <div className="w-8 h-8 rounded-full bg-blue-400 flex items-center justify-center cursor-pointer hover:scale-110 transition-transform">Tw</div>
            <div className="w-8 h-8 rounded-full bg-pink-600 flex items-center justify-center cursor-pointer hover:scale-110 transition-transform">Ig</div>
          </div>
        </div>
      </div>

      {/* Bottom Copyright */}
      <div className="border-t border-slate-800 mt-12 pt-6 text-center text-slate-500 text-sm">
        <p>© {new Date().getFullYear()} HireHub Platform. Built with React & TypeScript.</p>
      </div>
    </footer>
  );
};

export default Footer;