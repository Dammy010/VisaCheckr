import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer className="bg-gray-50 border-t text-gray-600">
      <div className="max-w-7xl mx-auto px-6 py-10 flex flex-col md:flex-row items-center justify-between text-sm">
        <p className="text-center md:text-left">
          &copy; {new Date().getFullYear()} <span className="font-semibold text-blue-600">VisaCheckr</span>. All rights reserved.
        </p>

        <nav className="mt-4 md:mt-0 flex flex-wrap justify-center md:justify-end space-x-4">
          <Link to="/" className="hover:text-blue-600 transition-colors">Home</Link>
          <Link to="/check" className="hover:text-blue-600 transition-colors">Check</Link>
          <Link to="/about" className="hover:text-blue-600 transition-colors">About</Link>
          <Link to="/faq" className="hover:text-blue-600 transition-colors">FAQ</Link>
          <Link to="/privacy-policy" className="hover:text-blue-600 transition-colors">Privacy Policy</Link>
        </nav>
      </div>
    </footer>
  );
}
