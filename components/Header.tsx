import React from 'react';
import { Search, Bell, Mail, ChevronDown, Menu } from 'lucide-react';

interface HeaderProps {
  title: string;
  onMenuClick: () => void;
  searchQuery: string;
  setSearchQuery: (query: string) => void;
}

const Header: React.FC<HeaderProps> = ({ title, onMenuClick, searchQuery, setSearchQuery }) => {
  return (
    <header className="sticky top-0 z-40 bg-white/80 backdrop-blur-md border-b border-gray-200 h-20 px-6 sm:px-8 flex items-center justify-between shadow-sm">
      <div className="flex items-center gap-4">
        <button onClick={onMenuClick} className="lg:hidden p-2 hover:bg-gray-100 rounded-lg text-gray-600 transition-colors">
          <Menu size={24} />
        </button>
        <h1 className="text-2xl font-bold text-nova-text hidden sm:block tracking-tight">{title}</h1>
      </div>

      <div className="flex items-center gap-4 sm:gap-6">
        {/* Search */}
        <div className="hidden md:flex items-center bg-gray-100 rounded-full px-4 py-2.5 w-64 border border-transparent focus-within:border-nova-primary focus-within:bg-white transition-all duration-200 group">
          <Search size={18} className="text-gray-400 group-focus-within:text-nova-primary" />
          <input 
            type="text" 
            placeholder="Search database..." 
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="bg-transparent border-none outline-none ml-2 text-sm w-full text-gray-700 placeholder-gray-400"
          />
        </div>

        {/* Actions */}
        <div className="flex items-center gap-2 sm:gap-4 border-r border-gray-200 pr-4 sm:pr-6">
          <button className="relative p-2.5 rounded-xl text-gray-500 hover:bg-gray-100 hover:text-nova-primary transition-all">
            <Bell size={20} />
            <span className="absolute top-2 right-2.5 w-2 h-2 bg-nova-danger rounded-full border border-white"></span>
          </button>
          <button className="relative p-2.5 rounded-xl text-gray-500 hover:bg-gray-100 hover:text-nova-primary transition-all">
            <Mail size={20} />
          </button>
        </div>

        {/* Profile */}
        <div className="flex items-center gap-3 cursor-pointer group">
          <div className="w-10 h-10 rounded-full overflow-hidden border-2 border-gray-100 group-hover:border-nova-primary transition-colors shadow-sm">
            <img 
              src="https://api.dicebear.com/7.x/avataaars/svg?seed=Hamza" 
              alt="User Profile" 
              className="w-full h-full object-cover bg-gray-100"
            />
          </div>
          <div className="hidden lg:block text-sm">
            <p className="font-semibold text-gray-800 leading-none">Hamza Abika</p>
            <p className="text-gray-500 text-xs mt-1">Super Admin</p>
          </div>
          <ChevronDown size={16} className="text-gray-400 hidden lg:block group-hover:text-nova-primary transition-colors" />
        </div>
      </div>
    </header>
  );
};

export default Header;