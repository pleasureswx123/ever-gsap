import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer className="fixed z-[2000] bottom-0 w-full bg-black/50 border-t border-gray-800 flex items-center h-10">
      <div className="w-full max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center">
        <p className="text-gray-400 text-sm">
          © 2025 EverAI. 保留所有权利。
        </p>
        <div className="md:flex space-x-6 text-sm hidden md:visible">
          <Link to="/privacy" className="text-gray-400 hover:text-white transition-colors">
            EverCall
          </Link>
          <Link to="/terms" className="text-gray-400 hover:text-white transition-colors">
            EverMem
          </Link>
          <Link to="/cookies" className="text-gray-400 hover:text-white transition-colors">
            定价
          </Link>
          <Link to="/cookies" className="text-gray-400 hover:text-white transition-colors">
            关于我们
          </Link>
        </div>
      </div>
    </footer>
  );
}

