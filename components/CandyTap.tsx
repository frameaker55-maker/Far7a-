
import React, { useState, useEffect, useRef } from 'react';

interface Props {
  onWin: (stars: number) => void;
}

const CandyTap: React.FC<Props> = ({ onWin }) => {
  const [score, setScore] = useState(0);
  const [timeLeft, setTimeLeft] = useState(30);
  const [gameState, setGameState] = useState<'idle' | 'playing' | 'ended'>('idle');
  const [candyPos, setCandyPos] = useState({ top: '50%', left: '50%' });
  const timerRef = useRef<number | null>(null);

  const startGame = () => {
    setScore(0);
    setTimeLeft(30);
    setGameState('playing');
    moveCandy();
  };

  const moveCandy = () => {
    const t = Math.floor(Math.random() * 80) + 10;
    const l = Math.floor(Math.random() * 80) + 10;
    setCandyPos({ top: `${t}%`, left: `${l}%` });
  };

  const handleTap = () => {
    if (gameState !== 'playing') return;
    setScore(s => s + 1);
    moveCandy();
    // Micro-haptic feedback if supported
    if (window.navigator.vibrate) window.navigator.vibrate(10);
  };

  useEffect(() => {
    if (gameState === 'playing' && timeLeft > 0) {
      timerRef.current = window.setInterval(() => {
        setTimeLeft(t => t - 1);
      }, 1000);
    } else if (timeLeft === 0) {
      setGameState('ended');
      if (timerRef.current) clearInterval(timerRef.current);
    }
    return () => { if (timerRef.current) clearInterval(timerRef.current); };
  }, [gameState, timeLeft]);

  return (
    <div className="h-[70vh] flex flex-col items-center justify-center space-y-4">
      <div className="relative w-full h-80 bg-white rounded-[3rem] shadow-inner overflow-hidden border-4 border-yellow-100">
        {gameState === 'playing' && (
          <>
            <div className="absolute top-4 left-4 font-black text-purple-600">الوقت: {timeLeft}s</div>
            <div className="absolute top-4 right-4 font-black text-yellow-600">النقاط: {score}</div>
            <button
              onClick={handleTap}
              style={{ top: candyPos.top, left: candyPos.left }}
              className="absolute w-14 h-14 bg-yellow-400 rounded-full flex items-center justify-center text-3xl shadow-lg transition-all transform active:scale-125 -translate-x-1/2 -translate-y-1/2"
            >
              🍬
            </button>
          </>
        )}

        {gameState === 'idle' && (
          <div className="absolute inset-0 flex flex-col items-center justify-center gap-4">
            <span className="text-6xl">🍭</span>
            <button onClick={startGame} className="bg-purple-600 text-white px-8 py-4 rounded-full font-black text-xl shadow-xl active:scale-95 transition-all">
              إبدأ اللعب!
            </button>
          </div>
        )}

        {gameState === 'ended' && (
          <div className="absolute inset-0 flex flex-col items-center justify-center bg-white/95 backdrop-blur-sm">
            <div className="text-6xl mb-4 animate-bounce">🎉</div>
            <h3 className="text-2xl font-black text-purple-700">سالا الوقت!</h3>
            <p className="text-xl font-bold">ربحتي {Math.floor(score / 5)} نجمة!</p>
            <button 
              onClick={() => onWin(Math.floor(score / 5))} 
              className="mt-6 bg-yellow-400 text-purple-900 px-8 py-3 rounded-full font-black text-lg shadow-lg active:scale-95 transition-all"
            >
              جمع الجوائز 🎁
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default CandyTap;
