
import React, { useState, useEffect } from 'react';
import { ChildProfile } from './types';
import Onboarding from './components/Onboarding';
import Dashboard from './components/Dashboard';
import AICompanion from './components/AICompanion';
import WisdomCorner from './components/WisdomCorner';
import { COLORS, ICONS } from './constants';

const App: React.FC = () => {
  const [profile, setProfile] = useState<ChildProfile | null>(null);
  const [activeTab, setActiveTab] = useState<'home' | 'chat' | 'wisdom' | 'insights'>('home');

  // Persistence (Optional)
  useEffect(() => {
    const saved = localStorage.getItem('sanskaar_profile');
    if (saved) setProfile(JSON.parse(saved));
  }, []);

  const handleOnboardingComplete = (newProfile: ChildProfile) => {
    setProfile(newProfile);
    localStorage.setItem('sanskaar_profile', JSON.stringify(newProfile));
  };

  if (!profile) {
    return <Onboarding onComplete={handleOnboardingComplete} />;
  }

  return (
    <div className="min-h-screen bg-[#FDFBF7] relative flex flex-col">
      {/* Content Area */}
      <main className="flex-1">
        {activeTab === 'home' && <Dashboard profile={profile} />}
        {activeTab === 'chat' && <AICompanion profile={profile} />}
        {activeTab === 'wisdom' && <WisdomCorner />}
        {activeTab === 'insights' && (
          <div className="flex items-center justify-center h-full p-20 text-center text-gray-400">
            <div className="space-y-4">
              <ICONS.Insights />
              <p>Insights Timeline Coming Soon</p>
            </div>
          </div>
        )}
      </main>

      {/* Bottom Navigation */}
      <nav className="fixed bottom-0 left-0 right-0 bg-white/80 backdrop-blur-md border-t border-orange-100 flex justify-around items-center px-6 py-4 pb-8 z-50">
        <NavButton 
          active={activeTab === 'home'} 
          onClick={() => setActiveTab('home')}
          icon={<ICONS.Home />}
          label="Home"
        />
        <NavButton 
          active={activeTab === 'chat'} 
          onClick={() => setActiveTab('chat')}
          icon={<ICONS.Chat />}
          label="Co-Pilot"
        />
        <NavButton 
          active={activeTab === 'wisdom'} 
          onClick={() => setActiveTab('wisdom')}
          icon={<ICONS.Wisdom />}
          label="Wisdom"
        />
        <NavButton 
          active={activeTab === 'insights'} 
          onClick={() => setActiveTab('insights')}
          icon={<ICONS.Insights />}
          label="Growth"
        />
      </nav>
    </div>
  );
};

interface NavButtonProps {
  active: boolean;
  onClick: () => void;
  icon: React.ReactNode;
  label: string;
}

const NavButton: React.FC<NavButtonProps> = ({ active, onClick, icon, label }) => (
  <button 
    onClick={onClick}
    className={`flex flex-col items-center gap-1 transition-all duration-300 ${active ? 'scale-110' : 'opacity-40 grayscale'}`}
    style={{ color: active ? COLORS.primary : COLORS.secondary }}
  >
    <div className={`${active ? 'bg-orange-50 p-2 rounded-xl' : ''}`}>
      {icon}
    </div>
    <span className="text-[10px] font-bold uppercase tracking-wider">{label}</span>
  </button>
);

export default App;
