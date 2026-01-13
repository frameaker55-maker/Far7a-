
import React, { useState } from 'react';
import { User } from '../types';

interface Props {
  user: User;
  onUpdateUser: (updates: Partial<User>) => void;
}

const Hasanat: React.FC<Props> = ({ user, onUpdateUser }) => {
  const [pulse, setPulse] = useState(false);

  const handleTasbih = (label: string) => {
    setPulse(true);
    onUpdateUser({
      hasanat: user.hasanat + 1,
      stars: user.stars + 1
    });
    setTimeout(() => setPulse(false), 300);
  };

  const buttons = [
    { label: 'سبحان الله', color: 'bg-green-400' },
    { label: 'الحمد لله', color: 'bg-blue-400' },
    { label: 'الله أكبر', color: 'bg-purple-400' },
    { label: 'لا حول ولا قوة إلا بالله', color: 'bg-yellow-400' },
  ];

  const progress = (user.hasanat % 100);

  return (
    <div className="space-y-6 flex flex-col items-center">
      <div className="text-center">
        <h2 className="text-2xl font-black text-purple-700">ركن الحسنات ✨</h2>
        <p className="text-gray-500 font-bold mt-1 italic">"كل تسبيحة بصدقة، وكل صدقة بفرحة 💛"</p>
      </div>

      <div className={`w-48 h-48 rounded-full farha-gradient flex flex-col items-center justify-center text-white shadow-2xl transition-transform ${pulse ? 'scale-110' : 'scale-100'}`}>
        <span className="text-6xl font-black">{user.hasanat}</span>
        <span className="text-xl opacity-80">حسنة</span>
      </div>

      <div className="w-full max-w-sm bg-gray-200 h-4 rounded-full overflow-hidden">
        <div 
          className="bg-yellow-400 h-full transition-all duration-500"
          style={{ width: `${progress}%` }}
        />
      </div>
      <p className="text-xs text-gray-400 font-bold">باقي {100 - progress} للبادج الجاي!</p>

      <div className="grid grid-cols-2 gap-4 w-full max-w-sm">
        {buttons.map((btn) => (
          <button
            key={btn.label}
            onClick={() => handleTasbih(btn.label)}
            className={`${btn.color} text-purple-900 font-black p-4 rounded-3xl shadow-lg active:scale-95 transition-all text-sm leading-tight`}
          >
            {btn.label}
          </button>
        ))}
      </div>

      {user.hasanat >= 400 && (
        <div className="bg-yellow-100 p-4 rounded-2xl border-2 border-yellow-400 text-center animate-pulse">
           <h3 className="font-black text-yellow-700">🌟 فتحتي نظام "الصلاة على رسول الله"</h3>
           <p className="text-xs text-yellow-600">كل ضغطة بـ 10 حسنات!</p>
        </div>
      )}
    </div>
  );
};

export default Hasanat;
