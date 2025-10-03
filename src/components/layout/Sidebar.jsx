import {ChevronDown, ChevronRight, Menu } from "lucide-react";
import { useState } from "react";


const Sidebar = ({ isCollapsed, setIsCollapsed }) => {
  const [openMenus, setOpenMenus] = useState({ loyaltySuite: true });

  const toggleMenu = (menuName) => {
    setOpenMenus(prev => ({
      ...prev,
      [menuName]: !prev[menuName]
    }));
  };

  return (
    <div className={`${isCollapsed ? 'w-20' : 'w-64'} fixed h-screen bg-[#131718] border-r border-gray-800 flex flex-col transition-all duration-300 overflow-hidden z-50`}>
      {/* Header */}
      <div className="p-6 border-b border-gray-800 flex items-center justify-between flex-shrink-0">
        {!isCollapsed && (
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-blue-600 rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-lg">A</span>
            </div>
            <span className="text-white font-semibold text-lg">Agency X</span>
          </div>
        )}
       
        <div>
          <button
            onClick={() => setIsCollapsed(!isCollapsed)}
            className="flex rounded-lg text-gray-400 hover:text-white"
            title={isCollapsed ? "Expand sidebar" : "Collapse sidebar"}
          >
            {isCollapsed ? <ChevronRight size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 p-4 overflow-y-auto">
        <div className="space-y-1">
          <NavItem icon="📊" label="Dashboard" isCollapsed={isCollapsed} />
          <NavItem icon="👥" label="Agents" isCollapsed={isCollapsed} />
          <NavItem icon="🔄" label="Workflow" isCollapsed={isCollapsed} />
          <NavItem icon="💼" label="CRM" isCollapsed={isCollapsed} />
          
          {/* Loyalty Suite with Submenu */}
          <div className="bg-gray-800 rounded-lg">
            <NavItem 
              icon="🎁" 
              label="Loyalty Suite" 
              active 
              isCollapsed={isCollapsed}
              hasSubmenu
              isOpen={openMenus.loyaltySuite}
              onToggle={() => toggleMenu('loyaltySuite')}
            />
            {!isCollapsed && openMenus.loyaltySuite && (
              <div className="ml-8 mt-1 space-y-1 pb-2">
                <SubNavItem label="Dashboard" />
                <SubNavItem label="Customer" active />
                <SubNavItem label="Campaign Manager" />
                <SubNavItem label="Card Manager" />
                <SubNavItem label="Rewards" />
                <SubNavItem label="Push Notifications" />
                <SubNavItem label="Workflows" />
                <SubNavItem label="Settings" />
              </div>
            )}
          </div>
          
          <NavItem icon="🎵" label="Audio Library" isCollapsed={isCollapsed} />
          <NavItem icon="📈" label="Analytics" isCollapsed={isCollapsed} />
          <NavItem icon="⚙️" label="Settings" isCollapsed={isCollapsed} />
        </div>
      </nav>

      {/* Footer */}
      <div className="p-4 border-t border-gray-800 flex-shrink-0">
        {!isCollapsed ? (
          <>
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 bg-green-600 rounded-full flex items-center justify-center relative">
                <span className="text-white font-semibold text-sm">HM</span>
                <div className="absolute bottom-0 right-0 w-3 h-3 bg-green-400 rounded-full border-2 border-[#131718]"></div>
              </div>
              <div className="flex-1">
                <p className="text-white text-sm font-medium">Hassan Morino</p>
                <p className="text-gray-400 text-xs">hassan@gualery.ai</p>
              </div>
            </div>
            <button className="w-full bg-gradient-to-r from-purple-600 to-blue-600 text-white py-2 px-4 rounded-lg text-sm font-medium hover:opacity-90 transition-opacity">
              Upgraded to Pro
            </button>
          </>
        ) : (
          <div className="flex justify-center">
            <div className="w-10 h-10 bg-green-600 rounded-full flex items-center justify-center relative">
              <span className="text-white font-semibold text-sm">HM</span>
              <div className="absolute bottom-0 right-0 w-3 h-3 bg-green-400 rounded-full border-2 border-[#131718]"></div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Sidebar;

const NavItem = ({ icon, label, active = false, isCollapsed, hasSubmenu, isOpen, onToggle }) => (
  <button
    onClick={hasSubmenu ? onToggle : undefined}
    className={`w-full flex items-center gap-3 px-3 py-2 rounded-lg text-sm ${
      active
        ? "bg-gray-800 text-white"
        : "text-gray-400 hover:text-white hover:bg-gray-800/50"
    } transition-colors ${isCollapsed ? 'justify-center' : ''}`}
    title={isCollapsed ? label : ''}
  >
    <span className="text-lg">{icon}</span>
    {!isCollapsed && (
      <>
        <span className="flex-1 text-left">{label}</span>
        {hasSubmenu && (
          isOpen ? <ChevronDown size={16} /> : <ChevronRight size={16} />
        )}
      </>
    )}
  </button>
);

const SubNavItem = ({ label, active = false }) => (
  <button
    className={`w-full text-left px-3 py-1.5 rounded-lg text-sm ${
      active
        ? "bg-gray-700 text-white"
        : "text-gray-400 hover:text-white hover:bg-gray-800/50"
    } transition-colors`}
  >
    {label}
  </button>
);