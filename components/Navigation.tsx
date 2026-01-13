
import React from 'react';
import { AppTab } from '../types';

interface Props {
  activeTab: AppTab;
  setActiveTab: (tab: AppTab) => void;
}

const Navigation: React.FC<Props> = ({ activeTab, setActiveTab }) => {
  const tabs = [
    { id: AppTab.MENU, label: 'Menu', icon: '🥗' },
    { id: AppTab.GAMES, label: 'Games', icon: '🎮' },
    { id: AppTab.HASANAT, label: 'Hasanat', icon: '✨' },
    { id: AppTab.QUIZ, label: 'Quiz', icon: '🧠' },
    { id: AppTab.REWARDS, label: 'Gift', icon: '🎁' },
    { id: AppTab.SHARE, label: 'Share', icon: '📲' },
  ];

  return (
    <nav className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-100 flex justify-around items-center h-20 px-2 pb-2 z-50">
      {tabs.map((tab) => (
        <button
          key={tab.id}
          onClick={() => setActiveTab(tab.id)}
          className={`flex flex-col items-center justify-center w-14 transition-all ${
            activeTab === tab.id ? 'scale-110' : 'opacity-50 grayscale'
          }`}
        >
          <div className={`text-2xl mb-1 ${activeTab === tab.id ? 'bg-yellow-100 p-2 rounded-2xl' : ''}`}>
            {tab.icon}
          </div>
          <span className={`text-[10px] font-black uppercase ${activeTab === tab.id ? 'text-purple-700' : 'text-gray-400'}`}>
            {tab.label}
          </span>
        </button>
      ))}
    </nav>
  );
};

export default Navigation;
