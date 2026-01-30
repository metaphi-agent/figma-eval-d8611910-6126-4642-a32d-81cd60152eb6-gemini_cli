import React, { useState } from 'react';
import Sidebar from './Sidebar';
import Navbar from './Navbar';
import { Outlet, useLocation } from 'react-router-dom';

const Layout = () => {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const location = useLocation();

  // Determine title based on path (simple logic for now)
  let title = "Dashboard";
  let subTitle = "Hi Andrei,";
  
  if (location.pathname !== '/') {
      const cleanPath = location.pathname.substring(1).replace(/-/g, ' ');
      title = cleanPath.charAt(0).toUpperCase() + cleanPath.slice(1);
      subTitle = "Pages / " + title;
  } else {
      title = "Dashboard";
      subTitle = "Hi Andrei,";
  }

  // Override for Dashboard 1 exact match "Welcome to Venus!"
  if (location.pathname === '/') {
      title = "Welcome to Venus!";
      subTitle = "Hi Andrei,";
  }

  return (
    <div className="flex h-screen bg-[#F4F7FE] overflow-hidden">
      <Sidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />
      
      <div className="flex-1 flex flex-col h-full overflow-hidden lg:ml-[290px] relative transition-all duration-300">
        <Navbar 
            onMenuClick={() => setSidebarOpen(true)} 
            title={title}
            subTitle={subTitle}
        />
        
        <main className="flex-1 overflow-y-auto p-4 md:p-6">
          <Outlet />
        </main>
      </div>
    </div>
  );
};

export default Layout;
