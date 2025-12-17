import React from 'react';
import { Tab } from '../types';
import { Home, List, PieChart, Settings, User } from 'lucide-react';

interface LayoutProps {
  children: React.ReactNode;
  activeTab: Tab;
  onTabChange: (tab: Tab) => void;
  onAddClick: () => void;
}

export const Layout: React.FC<LayoutProps> = ({ children, activeTab, onTabChange, onAddClick }) => {
  return (
    <div className="min-h-screen pb-24">
      {/* Top Header */}
      <header className="fixed top-0 left-0 w-full h-[60px] bg-background/90 backdrop-blur-md flex justify-between items-center px-5 z-40 border-b border-zinc-800">
        <div className="text-xl font-bold tracking-wide">
          OTHER<span className="text-neon-blue">EYES</span>
        </div>
        <div className="text-neon-blue">
          <User size={24} />
        </div>
      </header>

      {/* Main Content Area */}
      <main className="pt-[80px] px-5 max-w-2xl mx-auto">
        {children}
      </main>

      {/* FAB - Add Button */}
      <button 
        onClick={onAddClick}
        className="fixed bottom-[90px] right-5 w-14 h-14 bg-neon-blue rounded-full flex items-center justify-center text-black shadow-[0_0_20px_rgba(0,229,255,0.4)] z-40 hover:scale-105 active:scale-95 transition-transform text-3xl font-light"
      >
        +
      </button>

      {/* Bottom Navigation */}
      <nav className="fixed bottom-0 left-0 w-full h-[70px] bg-card border-t border-zinc-800 flex justify-around items-center z-50">
        <NavButton 
          isActive={activeTab === Tab.HOME} 
          onClick={() => onTabChange(Tab.HOME)} 
          icon={<Home size={22} />} 
          label="Home" 
        />
        <NavButton 
          isActive={activeTab === Tab.HISTORY} 
          onClick={() => onTabChange(Tab.HISTORY)} 
          icon={<List size={22} />} 
          label="Transações" 
        />
        <NavButton 
          isActive={activeTab === Tab.ANALYTICS} 
          onClick={() => onTabChange(Tab.ANALYTICS)} 
          icon={<PieChart size={22} />} 
          label="Gráficos" 
        />
        <NavButton 
          isActive={activeTab === Tab.SETTINGS} 
          onClick={() => onTabChange(Tab.SETTINGS)} 
          icon={<Settings size={22} />} 
          label="Config" 
        />
      </nav>
    </div>
  );
};

interface NavButtonProps {
  isActive: boolean;
  onClick: () => void;
  icon: React.ReactNode;
  label: string;
}

const NavButton: React.FC<NavButtonProps> = ({ isActive, onClick, icon, label }) => (
  <button 
    onClick={onClick}
    className={`flex flex-col items-center gap-1 transition-colors ${isActive ? 'text-neon-blue' : 'text-text-muted hover:text-white'}`}
  >
    <div className={isActive ? 'drop-shadow-[0_0_8px_rgba(0,229,255,0.8)]' : ''}>
      {icon}
    </div>
    <span className="text-[10px] font-medium">{label}</span>
  </button>
);