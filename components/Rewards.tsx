
import React from 'react';
import { User } from '../types';
import { BADGES } from '../constants';

interface Props {
  user: User;
}

const Rewards: React.FC<Props> = ({ user }) => {
  const nextMilestone = 10 - (user.orderCount % 10);

  return (
    <div className="space-y-6">
      <div className="text-center">
        <h2 className="text-2xl font-black text-purple-700">الجوائز والهدايا 🎁</h2>
        <p className="text-gray-500">كل ما كليتي صحي، كل ما ربحتي!</p>
      </div>

      {/* Progress Card */}
      <div className="bg-white p-6 rounded-3xl shadow-md border-b-4 border-yellow-400">
        <div className="flex justify-between items-center mb-4">
          <h3 className="font-black text-lg">الطلبات المجانية</h3>
          <span className="bg-purple-100 text-purple-700 px-3 py-1 rounded-full text-xs font-bold">{user.orderCount}/10</span>
        </div>
        <div className="flex gap-2 mb-4">
          {Array.from({ length: 10 }).map((_, i) => (
            <div 
              key={i} 
              className={`flex-1 h-3 rounded-full ${i < (user.orderCount % 10) ? 'bg-purple-600' : 'bg-gray-100'}`}
            />
          ))}
        </div>
        <p className="text-sm text-gray-600 text-center font-bold">باقي ليك {nextMilestone} وجبات باش تاخد وحدة مجاناً! 🥗</p>
      </div>

      {/* Badges */}
      <div>
        <h3 className="font-black mb-3 px-2">أوسمة الفرحة</h3>
        <div className="grid grid-cols-2 gap-4">
          {BADGES.map((badge) => {
            const unlocked = user.hasanat >= badge.target;
            return (
              <div key={badge.id} className={`p-4 rounded-3xl text-center border-2 transition-all ${unlocked ? 'bg-yellow-50 border-yellow-400' : 'bg-gray-50 border-gray-100 opacity-40'}`}>
                <div className="text-3xl mb-1">{unlocked ? '🏆' : '🔒'}</div>
                <h4 className="font-black text-sm">{badge.nameAr}</h4>
                <p className="text-[10px] text-gray-500">{badge.target} حسنة</p>
              </div>
            );
          })}
        </div>
      </div>

      {/* Special Offer */}
      <div className="bg-purple-600 text-white p-6 rounded-3xl text-center">
        <h3 className="text-xl font-black mb-1">عيد ميلادك قرب؟ 🎂</h3>
        <p className="text-sm opacity-80">فرحة كتهديك وجبة فابور في نهار ميلادك!</p>
      </div>
    </div>
  );
};

export default Rewards;
