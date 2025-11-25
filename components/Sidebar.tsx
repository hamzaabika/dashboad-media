import React from 'react';
import { 
  LayoutDashboard, 
  Users, 
  Briefcase, 
  BarChart2, 
  CreditCard, 
  FileText, 
  Settings, 
  HelpCircle, 
  LogOut 
} from 'lucide-react';
import { NavItem } from '../types';
import { Logo } from './Logo';

interface SidebarProps {
  activeTab: NavItem;
  setActiveTab: (tab: NavItem) => void;
  isOpen: boolean;
}

const Sidebar: React.FC<SidebarProps> = ({ activeTab, setActiveTab, isOpen }) => {
  const navItems = [
    { name: NavItem.Dashboard, icon: LayoutDashboard },
    { name: NavItem.Users, icon: Users },
    { name: NavItem.Projects, icon: Briefcase },
    { name: NavItem.Analytics, icon: BarChart2 },
    { name: NavItem.Billing, icon: CreditCard },
    { name: NavItem.Reports, icon: FileText },
    { name: NavItem.Settings, icon: Settings },
  ];

  return (
    <aside 
      className={`
        fixed inset-y-0 left-0 z-50 bg-nova-secondary text-white transition-all duration-300 ease-in-out shadow-2xl
        ${isOpen ? 'w-64' : 'w-20'} 
        flex flex-col
      `}
    >
      {/* Header / Logo */}
      <div className="h-20 flex items-center px-6 border-b border-gray-800">
        <Logo collapsed={!isOpen} />
      </div>

      {/* Navigation */}
      <nav className="flex-1 py-8 px-4 space-y-2 overflow-y-auto no-scrollbar">
        {navItems.map((item) => {
          const isActive = activeTab === item.name;
          return (
            <button
              key={item.name}
              onClick={() => setActiveTab(item.name)}
              className={`
                w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 group
                ${isActive 
                  ? 'bg-nova-primary text-white shadow-lg shadow-nova-primary/30' 
                  : 'text-gray-400 hover:bg-white/5 hover:text-white'}
              `}
            >
              <item.icon 
                size={22} 
                className={`flex-shrink-0 transition-colors ${isActive ? 'text-white' : 'text-gray-400 group-hover:text-white'}`} 
              />
              <span className={`font-medium whitespace-nowrap transition-opacity duration-300 ${!isOpen && 'opacity-0 hidden'}`}>
                {item.name}
              </span>
              
              {isActive && isOpen && (
                <div className="ml-auto w-1.5 h-1.5 rounded-full bg-white animate-pulse" />
              )}
            </button>
          );
        })}
      </nav>

      {/* Footer Actions */}
      <div className="p-4 border-t border-gray-800 space-y-1">
        <button className="w-full flex items-center gap-3 px-4 py-3 text-gray-400 hover:text-white hover:bg-white/5 rounded-xl transition-all">
          <HelpCircle size={22} />
          <span className={`${!isOpen && 'hidden'}`}>Help & Support</span>
        </button>
        <button className="w-full flex items-center gap-3 px-4 py-3 text-nova-danger hover:bg-nova-danger/10 rounded-xl transition-all">
          <LogOut size={22} />
          <span className={`${!isOpen && 'hidden'}`}>Logout</span>
        </button>
      </div>
    </aside>
  );
};

export default Sidebar;