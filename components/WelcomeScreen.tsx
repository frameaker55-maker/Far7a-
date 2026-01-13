
import React, { useState } from 'react';
import { User } from '../types';

interface Props {
  onStart: (data: Partial<User>) => void;
}

const WelcomeScreen: React.FC<Props> = ({ onStart }) => {
  const [name, setName] = useState('');
  const [day, setDay] = useState('01');
  const [month, setMonth] = useState('01');
  const [gender, setGender] = useState<'male' | 'female'>('male');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name) return;
    onStart({ name, birthday: `${month}-${day}`, gender });
  };

  return (
    <div className="min-h-screen farha-gradient flex flex-col items-center justify-center p-6 text-white text-center overflow-hidden">
      <style>{`
        @keyframes bubbly-float {
          0%, 100% { transform: translateY(0) scale(1) rotate(0deg); }
          33% { transform: translateY(-12px) scale(1.03) rotate(2deg); }
          66% { transform: translateY(4px) scale(0.98) rotate(-2deg); }
        }
        @keyframes char-pulse {
          0%, 100% { transform: scale(1); }
          50% { transform: scale(1.1) translateY(-2px); }
        }
        @keyframes glow-pulse {
          0%, 100% { filter: drop-shadow(0 0 10px rgba(253, 224, 71, 0.4)); }
          50% { filter: drop-shadow(0 0 30px rgba(253, 224, 71, 0.8)); }
        }
        .animate-bubbly-logo {
          animation: bubbly-float 4s ease-in-out infinite;
        }
        .animate-char-bounce {
          animation: char-pulse 2s ease-in-out infinite;
          display: inline-block;
        }
        .animate-glow {
          animation: glow-pulse 3s infinite;
        }
        .farha-logo-shadow {
          box-shadow: 0 15px 35px -5px rgba(0, 0, 0, 0.3), inset 0 -4px 10px rgba(0, 0, 0, 0.1);
        }
      `}</style>
      
      <div className="relative mb-10">
        {/* Background Sparkles */}
        <div className="absolute inset-0 -m-8 pointer-events-none">
          <div className="absolute top-0 right-0 animate-pulse text-yellow-300 text-2xl">⭐</div>
          <div className="absolute bottom-0 left-0 animate-bounce text-white text-xl">✨</div>
          <div className="absolute top-1/2 -left-10 animate-ping text-yellow-200 text-sm opacity-50">✦</div>
        </div>

        {/* Logo Container */}
        <div className="relative z-10 animate-bubbly-logo">
          <div className="w-28 h-28 bg-white rounded-[2.5rem] flex items-center justify-center animate-glow farha-logo-shadow border-4 border-yellow-300 transform transition-all">
            <span className="text-purple-600 font-black text-6xl select-none leading-none pt-1 animate-char-bounce">ف</span>
          </div>
          
          {/* Bubble Decor */}
          <div className="absolute -bottom-2 -right-2 w-10 h-10 bg-yellow-400 rounded-full border-4 border-white shadow-lg flex items-center justify-center text-[10px] font-black text-purple-900 animate-pulse">PRO</div>
        </div>
      </div>
      
      <div className="space-y-1 mb-8">
        <h1 className="text-4xl font-black tracking-tight drop-shadow-md">مرحبا بك فـ فرحة 💛</h1>
        <p className="text-purple-100 font-bold opacity-90 text-lg">عالم الماكلة الصحية والنشاط!</p>
      </div>

      <form onSubmit={handleSubmit} className="w-full max-w-sm space-y-4 bg-white/10 p-8 rounded-[3rem] backdrop-blur-xl border border-white/20 shadow-2xl relative">
        <div className="text-right">
          <label className="block text-xs font-black mb-2 mr-2 opacity-70 uppercase tracking-widest">شنو سميتك؟</label>
          <input 
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="w-full p-4 rounded-2xl bg-white text-purple-900 font-bold focus:outline-none focus:ring-4 focus:ring-yellow-400 placeholder-gray-300 transition-all text-lg"
            placeholder="الاسم الكامل"
          />
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div className="text-right relative">
            <label className="block text-xs font-black mb-2 mr-2 opacity-70 uppercase tracking-widest">يوم الميلاد</label>
            <select 
              value={day}
              onChange={(e) => setDay(e.target.value)}
              className="w-full p-4 rounded-2xl bg-white text-purple-900 font-bold focus:outline-none appearance-none text-center text-lg border-2 border-transparent hover:border-yellow-200"
            >
              {Array.from({ length: 31 }, (_, i) => (i + 1).toString().padStart(2, '0')).map(d => (
                <option key={d} value={d}>{d}</option>
              ))}
            </select>
            <div className="absolute bottom-4 left-3 pointer-events-none text-purple-300 text-xs">▼</div>
          </div>
          <div className="text-right relative">
            <label className="block text-xs font-black mb-2 mr-2 opacity-70 uppercase tracking-widest">شهر الميلاد</label>
            <select 
              value={month}
              onChange={(e) => setMonth(e.target.value)}
              className="w-full p-4 rounded-2xl bg-white text-purple-900 font-bold focus:outline-none appearance-none text-center text-lg border-2 border-transparent hover:border-yellow-200"
            >
              {Array.from({ length: 12 }, (_, i) => (i + 1).toString().padStart(2, '0')).map(m => (
                <option key={m} value={m}>{m}</option>
              ))}
            </select>
            <div className="absolute bottom-4 left-3 pointer-events-none text-purple-300 text-xs">▼</div>
          </div>
        </div>

        <div className="flex gap-4 pt-2">
          <button 
            type="button"
            onClick={() => setGender('male')}
            className={`flex-1 p-4 rounded-2xl transition-all font-black text-lg flex items-center justify-center gap-2 ${gender === 'male' ? 'bg-yellow-400 text-purple-900 shadow-xl scale-105 ring-4 ring-white/50' : 'bg-white/10 text-white border border-white/20'}`}
          >
            ذكر ♂
          </button>
          <button 
            type="button"
            onClick={() => setGender('female')}
            className={`flex-1 p-4 rounded-2xl transition-all font-black text-lg flex items-center justify-center gap-2 ${gender === 'female' ? 'bg-yellow-400 text-purple-900 shadow-xl scale-105 ring-4 ring-white/50' : 'bg-white/10 text-white border border-white/20'}`}
          >
            أنثى ♀
          </button>
        </div>

        <button 
          type="submit"
          className="w-full p-5 bg-yellow-400 text-purple-900 rounded-3xl font-black text-2xl shadow-2xl hover:scale-[1.02] active:scale-95 transition-all mt-6 border-b-8 border-yellow-600 flex items-center justify-center gap-3"
        >
          نبدأ 🚀
        </button>
      </form>

      {/* Footer Branding */}
      <p className="mt-8 text-xs font-bold text-white/50 tracking-widest uppercase">Moroccan Soul • Healthy Fast Food</p>
    </div>
  );
};

export default WelcomeScreen;
