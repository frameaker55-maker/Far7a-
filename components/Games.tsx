
import React, { useState } from 'react';
import CandyTap from './CandyTap';
import JewelsBlast from './JewelsBlast';

interface Props {
  onWin: (stars: number, hasanat?: number) => void;
}

const Games: React.FC<Props> = ({ onWin }) => {
  const [selectedGame, setSelectedGame] = useState<'menu' | 'candy' | 'jewels'>('menu');

  if (selectedGame === 'candy') {
    return (
      <div className="space-y-4">
        <button onClick={() => setSelectedGame('menu')} className="text-purple-600 font-bold flex items-center gap-1">
          <span>←</span> رجوع للألعاب
        </button>
        <CandyTap onWin={(stars) => {
          onWin(stars);
          setSelectedGame('menu');
        }} />
      </div>
    );
  }

  if (selectedGame === 'jewels') {
    return (
      <div className="space-y-4">
        <button onClick={() => setSelectedGame('menu')} className="text-purple-600 font-bold flex items-center gap-1">
          <span>←</span> رجوع للألعاب
        </button>
        <JewelsBlast onWin={(stars, hasanat) => {
          onWin(stars, hasanat);
          setSelectedGame('menu');
        }} />
      </div>
    );
  }

  return (
    <div className="space-y-8 animate-fade-in">
      <div className="text-center">
        <h2 className="text-3xl font-black text-purple-700">مركز الألعاب 🎮</h2>
        <p className="text-gray-500">لعب واربح الجوائز والحسنات!</p>
      </div>

      <div className="grid grid-cols-1 gap-6">
        {/* Jewels Blast Card */}
        <button 
          onClick={() => setSelectedGame('jewels')}
          className="bg-white p-6 rounded-[2.5rem] shadow-xl border-b-8 border-purple-200 flex items-center gap-6 text-right active:scale-95 transition-all group"
        >
          <div className="w-20 h-20 farha-gradient rounded-3xl flex items-center justify-center text-4xl shadow-inner group-hover:rotate-12 transition-transform">💎</div>
          <div className="flex-1">
            <h3 className="text-xl font-black text-purple-900">Farha Jewels Blast</h3>
            <p className="text-sm text-gray-500 font-bold">فرقع المجوهرات واربح الحسنات ✨</p>
            <div className="mt-2 flex gap-2">
              <span className="bg-yellow-100 text-yellow-700 text-[10px] px-2 py-0.5 rounded-full font-bold">نجوم كثيرة ⭐</span>
              <span className="bg-purple-100 text-purple-700 text-[10px] px-2 py-0.5 rounded-full font-bold">بركة الحسنات ✨</span>
            </div>
          </div>
        </button>

        {/* Candy Tap Card */}
        <button 
          onClick={() => setSelectedGame('candy')}
          className="bg-white p-6 rounded-[2.5rem] shadow-xl border-b-8 border-yellow-200 flex items-center gap-6 text-right active:scale-95 transition-all group"
        >
          <div className="w-20 h-20 bg-yellow-400 rounded-3xl flex items-center justify-center text-4xl shadow-inner group-hover:rotate-12 transition-transform">🍭</div>
          <div className="flex-1">
            <h3 className="text-xl font-black text-yellow-900">لعبة الحلويات</h3>
            <p className="text-sm text-gray-500 font-bold">سرعة الكليك هي الرباح!</p>
            <div className="mt-2 flex gap-2">
              <span className="bg-yellow-100 text-yellow-700 text-[10px] px-2 py-0.5 rounded-full font-bold">نجوم سريعة ⭐</span>
            </div>
          </div>
        </button>
      </div>

      <div className="bg-purple-50 p-6 rounded-3xl text-center border-2 border-dashed border-purple-200">
        <p className="text-purple-600 font-bold text-sm">كل 50 نجمة كتقربك من وجبة فابور! 🥗</p>
      </div>
    </div>
  );
};

export default Games;
