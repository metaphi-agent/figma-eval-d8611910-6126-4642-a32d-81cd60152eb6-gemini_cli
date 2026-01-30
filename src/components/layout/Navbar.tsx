import React from 'react';
import { Search, Bell, Info, Moon, Menu } from 'lucide-react';

interface NavbarProps {
  onMenuClick: () => void;
  title: string;
  subTitle?: string;
}

const Navbar = ({ onMenuClick, title, subTitle }: NavbarProps) => {
  return (
    <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 p-4 md:p-6 bg-transparent">
      <div className="flex items-center gap-3">
        <button onClick={onMenuClick} className="lg:hidden text-gray-500">
          <Menu size={24} />
        </button>
        <div className="flex flex-col">
           {subTitle && <span className="text-sm font-medium text-[#707EAE]">{subTitle}</span>}
           <h1 className="text-2xl md:text-[34px] font-bold text-[#2B3674] leading-tight">{title}</h1>
        </div>
      </div>

      <div className="flex items-center gap-3 bg-white p-2.5 rounded-full shadow-sm">
        <div className="relative flex items-center bg-[#F4F7FE] rounded-full px-4 py-2 w-full md:w-64">
          <Search className="text-[#8F9BBA] w-4 h-4 mr-2" />
          <input 
            type="text" 
            placeholder="Search..." 
            className="bg-transparent border-none outline-none text-sm text-[#2B3674] placeholder-[#8F9BBA] w-full"
          />
        </div>
        
        <button className="text-[#A3AED0] hover:text-[#2B3674] transition-colors p-1">
          <Bell className="w-5 h-5" />
        </button>
        <button className="text-[#A3AED0] hover:text-[#2B3674] transition-colors p-1">
          <Info className="w-5 h-5" />
        </button>
        <button className="text-[#A3AED0] hover:text-[#2B3674] transition-colors p-1">
          <Moon className="w-5 h-5" />
        </button>
        
        <div className="w-10 h-10 rounded-full bg-[#11047A] text-white flex items-center justify-center font-bold text-sm overflow-hidden">
             {/* Avatar placeholder */}
             AP
        </div>
      </div>
    </div>
  );
};

export default Navbar;
