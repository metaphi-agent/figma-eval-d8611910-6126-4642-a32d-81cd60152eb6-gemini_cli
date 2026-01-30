import React from 'react';
import { LayoutDashboard, ShoppingCart, BarChart3, Kanban, User, LogIn, X } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';

const Sidebar = ({ isOpen, onClose }: { isOpen: boolean; onClose: () => void }) => {
  const location = useLocation();

  const links = [
    { name: 'Dashboard', icon: LayoutDashboard, path: '/' },
    { name: 'NFT Marketplace', icon: ShoppingCart, path: '/nft-marketplace' },
    { name: 'Tables', icon: BarChart3, path: '/tables' },
    { name: 'Kanban', icon: Kanban, path: '/kanban' },
    { name: 'Profile', icon: User, path: '/profile' },
    { name: 'Sign In', icon: LogIn, path: '/sign-in' },
  ];

  return (
    <>
      {/* Mobile backdrop */}
      <div 
        className={`fixed inset-0 bg-black/50 z-40 lg:hidden transition-opacity ${isOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}
        onClick={onClose}
      />

      {/* Sidebar */}
      <div className={`fixed top-0 left-0 h-full w-[290px] bg-white z-50 transition-transform duration-300 lg:translate-x-0 ${isOpen ? 'translate-x-0' : '-translate-x-full'}`}>
        <div className="flex flex-col h-full py-8 px-8">
          {/* Logo */}
          <div className="flex items-center justify-between mb-8">
            <div className="text-[26px] font-bold text-[#2B3674] tracking-wide">
              HORIZON <span className="font-normal">FREE</span>
            </div>
            <button onClick={onClose} className="lg:hidden text-gray-500">
              <X size={24} />
            </button>
          </div>

          <div className="w-full h-px bg-gray-200 mb-8 lg:hidden"></div>

          {/* Links */}
          <nav className="flex flex-col gap-4">
            {links.map((link) => {
              const isActive = location.pathname === link.path;
              return (
                <Link
                  key={link.name}
                  to={link.path}
                  className={`flex items-center gap-4 px-4 py-3 rounded-lg transition-colors relative group ${
                    isActive 
                      ? 'font-bold text-[#2B3674]' 
                      : 'font-medium text-[#A3AED0] hover:text-[#2B3674]'
                  }`}
                >
                  <link.icon 
                    size={20} 
                    className={`${isActive ? 'text-[#4318FF]' : 'text-inherit group-hover:text-[#4318FF]'}`} 
                  />
                  <span>{link.name}</span>
                  {isActive && (
                    <div className="absolute right-[-32px] top-1/2 -translate-y-1/2 w-1 h-9 bg-[#4318FF] rounded-l-full" />
                  )}
                </Link>
              );
            })}
          </nav>
          
          <div className="mt-auto">
            {/* Upgrade card could go here */}
          </div>
        </div>
      </div>
    </>
  );
};

export default Sidebar;
