
import React, { useState } from 'react';
import { User } from '../types';
import { generateStoryText } from '../services/geminiService';

interface Props {
  user: User;
}

const Share: React.FC<Props> = ({ user }) => {
  const [loading, setLoading] = useState(false);
  const [story, setStory] = useState<string | null>(null);

  const handleGenerate = async () => {
    setLoading(true);
    const text = await generateStoryText(user.name);
    setStory(text);
    setLoading(false);
  };

  return (
    <div className="space-y-6 flex flex-col items-center">
      <div className="text-center">
        <h2 className="text-2xl font-black text-purple-700">شارك فرحتك 📲</h2>
        <p className="text-gray-500">صاوب ستوري واعرة بالذكاء الاصطناعي!</p>
      </div>

      <div className="w-full max-w-[280px] aspect-[9/16] farha-gradient rounded-[2rem] shadow-2xl relative p-8 flex flex-col justify-between text-center overflow-hidden">
        {/* Abstract shapes */}
        <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full -mr-16 -mt-16 blur-xl"></div>
        <div className="absolute bottom-0 left-0 w-32 h-32 bg-yellow-400/20 rounded-full -ml-16 -mb-16 blur-xl"></div>
        
        <div className="z-10 mt-12">
          <div className="w-16 h-16 bg-white rounded-full mx-auto flex items-center justify-center mb-4 shadow-lg">
            <span className="text-purple-600 font-black text-2xl">ف</span>
          </div>
          <h3 className="text-yellow-400 font-black text-2xl mb-2">{user.name}</h3>
          <p className="text-white text-lg font-bold">مع فرحة PROO</p>
        </div>

        <div className="z-10 mb-12">
          <p className="text-white font-black text-xl italic leading-relaxed">
            {loading ? '...جاري الكتابة' : (story || 'فرحتي اليوم مع أحسن ماكلة صحية! 💛')}
          </p>
        </div>

        <div className="z-10">
          <div className="bg-white/20 backdrop-blur-md rounded-2xl p-3 inline-block">
            <p className="text-white text-[10px] font-bold">Scan to join the joy @FarhaFood</p>
          </div>
        </div>
      </div>

      <button 
        onClick={handleGenerate}
        disabled={loading}
        className="bg-yellow-400 text-purple-900 px-8 py-4 rounded-full font-black text-lg shadow-xl hover:scale-105 transition-all flex items-center gap-2"
      >
        {loading ? '...جاري التحضير' : 'شارك فرحتك ✨'}
      </button>
      
      <p className="text-xs text-gray-400">ستوري واجدة للانستغرام أو فيسبوك</p>
    </div>
  );
};

export default Share;
