
import React, { useState, useEffect } from 'react';
import { User, MenuItem } from '../types';
import { MENU_ITEMS } from '../constants';
import { getRecommendations } from '../services/geminiService';

interface Props {
  user: User;
  onUpdateUser: (updates: Partial<User>) => void;
}

const Menu: React.FC<Props> = ({ user, onUpdateUser }) => {
  const [recommendation, setRecommendation] = useState('جاري البحث عن أحسن وجبة ليك...');
  const [orderingId, setOrderingId] = useState<string | null>(null);
  const [confirmedItem, setConfirmedItem] = useState<MenuItem | null>(null);

  useEffect(() => {
    const time = new Date().getHours();
    const timeOfDay = time < 12 ? 'morning' : (time < 18 ? 'afternoon' : 'evening');
    
    getRecommendations(user.name, user.gender, timeOfDay).then(setRecommendation);
  }, [user.name, user.gender]);

  const handleOrder = (item: MenuItem) => {
    setOrderingId(item.id);
    // Simulate API call
    setTimeout(() => {
      onUpdateUser({
        stars: user.stars + item.stars,
        hasanat: user.hasanat + item.hasanat,
        orderCount: user.orderCount + 1
      });
      setOrderingId(null);
      setConfirmedItem(item);
      
      if (window.navigator.vibrate) window.navigator.vibrate([100, 50, 100]);

      // Auto-hide after 3.5 seconds
      setTimeout(() => {
        setConfirmedItem(null);
      }, 3500);
    }, 1200);
  };

  return (
    <div className="space-y-6 relative">
      <style>{`
        @keyframes sunburst {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        .animate-sunburst {
          animation: sunburst 15s linear infinite;
        }
        @keyframes pop-in {
          0% { transform: scale(0.5); opacity: 0; }
          70% { transform: scale(1.1); }
          100% { transform: scale(1); opacity: 1; }
        }
        .animate-pop-in {
          animation: pop-in 0.5s cubic-bezier(0.175, 0.885, 0.32, 1.275) forwards;
        }
      `}</style>

      {/* AI Bubble */}
      <div className="bg-purple-600 text-white p-4 rounded-3xl shadow-lg relative overflow-hidden">
        <div className="flex items-start gap-3">
          <div className="w-12 h-12 bg-white rounded-full flex-shrink-0 flex items-center justify-center text-purple-600 text-2xl">🤖</div>
          <div>
            <p className="text-xs uppercase font-bold opacity-70">اقتراح فرحة الذكي</p>
            <p className="font-bold text-lg leading-snug">{recommendation}</p>
          </div>
        </div>
        <div className="absolute -bottom-4 -right-4 w-20 h-20 bg-white/10 rounded-full blur-2xl"></div>
      </div>

      {/* Menu Grid */}
      <div className="grid grid-cols-1 gap-4">
        {MENU_ITEMS.map((item) => (
          <div key={item.id} className="bg-white rounded-3xl overflow-hidden shadow-md flex h-32 relative group border-2 border-transparent hover:border-purple-100 transition-colors">
            <img src={item.image} alt={item.name} className="w-32 h-full object-cover" />
            <div className="p-3 flex flex-col justify-between flex-1">
              <div>
                <div className="flex justify-between items-start">
                  <h3 className="font-black text-gray-800 text-lg">{item.nameAr}</h3>
                  <span className="text-purple-600 font-bold">{item.price} DH</span>
                </div>
                <p className="text-xs text-gray-500 line-clamp-1">{item.description}</p>
              </div>
              <div className="flex justify-between items-center">
                <div className="flex gap-2">
                  <span className="text-[10px] bg-yellow-100 text-yellow-700 px-2 py-0.5 rounded-full font-bold">+{item.stars} ⭐</span>
                  {item.hasanat > 0 && <span className="text-[10px] bg-green-100 text-green-700 px-2 py-0.5 rounded-full font-bold">+{item.hasanat} ✨</span>}
                </div>
                <button 
                  onClick={() => handleOrder(item)}
                  disabled={orderingId !== null}
                  className="bg-yellow-400 text-purple-900 px-4 py-1.5 rounded-xl font-black text-sm active:scale-95 transition-all shadow-sm disabled:opacity-50 hover:bg-yellow-300"
                >
                  {orderingId === item.id ? 'جاري...' : 'Order'}
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Order Confirmation Overlay */}
      {confirmedItem && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-6 bg-purple-900/60 backdrop-blur-md animate-fade-in">
          {/* Animated Sunburst Background */}
          <div className="absolute inset-0 overflow-hidden pointer-events-none opacity-20">
             <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[200%] aspect-square bg-[conic-gradient(from_0deg,transparent_0deg_20deg,#fff_20deg_40deg,transparent_40deg_60deg)] animate-sunburst"></div>
          </div>

          <div className="relative bg-white w-full max-w-sm rounded-[3rem] p-8 shadow-2xl text-center animate-pop-in border-4 border-yellow-300">
             {/* Floating Decorations */}
             <div className="absolute -top-12 left-1/2 -translate-x-1/2 text-7xl drop-shadow-xl animate-bounce">
                ✅
             </div>
             
             <div className="mt-4 space-y-4">
                <h2 className="text-4xl font-black text-purple-700">بصحتك! 🥗</h2>
                <p className="text-gray-500 font-bold text-lg leading-tight">
                   طلبك لـ <span className="text-purple-900">"{confirmedItem.nameAr}"</span> داز بنجاح!
                </p>

                <div className="flex flex-col gap-2 bg-yellow-50 p-6 rounded-[2rem] border-2 border-yellow-100">
                   <div className="flex justify-between items-center text-lg font-black text-yellow-700">
                      <span>النجوم اللي ربحتي:</span>
                      <span className="text-2xl">+{confirmedItem.stars} ⭐</span>
                   </div>
                   {confirmedItem.hasanat > 0 && (
                     <div className="flex justify-between items-center text-lg font-black text-green-600">
                        <span>البركة اللي زدتي:</span>
                        <span className="text-2xl">+{confirmedItem.hasanat} ✨</span>
                     </div>
                   )}
                </div>

                <div className="pt-4">
                   <button 
                     onClick={() => setConfirmedItem(null)}
                     className="w-full bg-purple-600 text-white py-4 rounded-2xl font-black text-xl shadow-xl active:scale-95 transition-all hover:bg-purple-700"
                   >
                     صافي! 💛
                   </button>
                </div>
                
                <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">فرحة PROO • الماكلة بنينة وصحية</p>
             </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Menu;
