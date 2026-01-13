
import React, { useState, useEffect } from 'react';
import { User, AppTab } from './types';
import WelcomeScreen from './components/WelcomeScreen';
import Menu from './components/Menu';
import Games from './components/Games';
import Quiz from './components/Quiz';
import Hasanat from './components/Hasanat';
import Rewards from './components/Rewards';
import Share from './components/Share';
import Navigation from './components/Navigation';

const App: React.FC = () => {
  const [user, setUser] = useState<User | null>(null);
  const [activeTab, setActiveTab] = useState<AppTab>(AppTab.MENU);
  const [showWelcome, setShowWelcome] = useState(true);

  // Load from local storage
  useEffect(() => {
    const saved = localStorage.getItem('farha_user');
    if (saved) {
      setUser(JSON.parse(saved));
      setShowWelcome(false);
    }
  }, []);

  const handleUserInit = (userData: Partial<User>) => {
    const newUser: User = {
      name: userData.name || 'Zayr',
      birthday: userData.birthday || '01-01',
      gender: userData.gender || 'male',
      stars: 0,
      hasanat: 0,
      orderCount: 0,
      badges: [],
    };
    setUser(newUser);
    localStorage.setItem('farha_user', JSON.stringify(newUser));
    setShowWelcome(false);
  };

  const updateUser = (updates: Partial<User>) => {
    if (!user) return;
    const updated = { ...user, ...updates };
    setUser(updated);
    localStorage.setItem('farha_user', JSON.stringify(updated));
  };

  if (showWelcome) {
    return <WelcomeScreen onStart={handleUserInit} />;
  }

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col pb-24">
      {/* Header */}
      <header className="p-4 bg-white shadow-sm flex items-center justify-between sticky top-0 z-50">
        <div className="flex items-center gap-2">
          <div className="w-10 h-10 farha-gradient rounded-full flex items-center justify-center text-white font-bold text-xl">ف</div>
          <h1 className="text-purple-600 font-black text-xl">فرحة <span className="text-yellow-500">PROO</span></h1>
        </div>
        <div className="flex gap-2">
          <div className="bg-yellow-100 text-yellow-700 px-3 py-1 rounded-full text-sm font-bold flex items-center gap-1">
            ⭐ {user?.stars || 0}
          </div>
          <div className="bg-purple-100 text-purple-700 px-3 py-1 rounded-full text-sm font-bold flex items-center gap-1">
            ✨ {user?.hasanat || 0}
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 p-4 overflow-y-auto">
        {activeTab === AppTab.MENU && <Menu user={user!} onUpdateUser={updateUser} />}
        {activeTab === AppTab.GAMES && (
          <Games onWin={(stars, hasanat) => {
            updateUser({ 
              stars: (user?.stars || 0) + stars,
              hasanat: (user?.hasanat || 0) + (hasanat || 0)
            });
          }} />
        )}
        {activeTab === AppTab.QUIZ && (
          <Quiz onCorrect={(stars, hasanat) => {
            updateUser({ 
              stars: (user?.stars || 0) + stars,
              hasanat: (user?.hasanat || 0) + hasanat
            });
          }} />
        )}
        {activeTab === AppTab.HASANAT && <Hasanat user={user!} onUpdateUser={updateUser} />}
        {activeTab === AppTab.REWARDS && <Rewards user={user!} />}
        {activeTab === AppTab.SHARE && <Share user={user!} />}
      </main>

      {/* Bottom Nav */}
      <Navigation activeTab={activeTab} setActiveTab={setActiveTab} />
    </div>
  );
};

export default App;
