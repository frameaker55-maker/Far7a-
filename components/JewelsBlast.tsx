
import React, { useState, useEffect, useCallback, useRef } from 'react';

interface Props {
  onWin: (stars: number, hasanat: number) => void;
}

const JEWELS = ['💎', '🍎', '🍋', '🥬', '🍇', '🍊'];
const GRID_SIZE = 7;

const JewelsBlast: React.FC<Props> = ({ onWin }) => {
  const [grid, setGrid] = useState<string[][]>([]);
  const [selection, setSelection] = useState<{r: number, c: number} | null>(null);
  const [score, setScore] = useState(0);
  const [hasanatEarned, setHasanatEarned] = useState(0);
  const [timeLeft, setTimeLeft] = useState(60);
  const [gameState, setGameState] = useState<'idle' | 'playing' | 'ended'>('idle');
  const [floatingTexts, setFloatingTexts] = useState<{id: number, text: string, x: number, y: number}[]>([]);
  
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const spiritualWords = ['سبحان الله', 'الحمد لله', 'الله أكبر', 'لا حول ولا قوة إلا بالله'];

  const createGrid = () => {
    const newGrid: string[][] = [];
    for (let r = 0; r < GRID_SIZE; r++) {
      const row: string[] = [];
      for (let c = 0; c < GRID_SIZE; c++) {
        row.push(JEWELS[Math.floor(Math.random() * JEWELS.length)]);
      }
      newGrid.push(row);
    }
    return newGrid;
  };

  const startGame = () => {
    setGrid(createGrid());
    setScore(0);
    setHasanatEarned(0);
    setTimeLeft(60);
    setGameState('playing');
  };

  const addFloatingText = (text: string, x: number, y: number) => {
    const id = Date.now() + Math.random();
    setFloatingTexts(prev => [...prev, { id, text, x, y }]);
    setTimeout(() => {
      setFloatingTexts(prev => prev.filter(t => t.id !== id));
    }, 1500);
  };

  const checkForMatches = useCallback((currentGrid: string[][]) => {
    const matches: {r: number, c: number}[] = [];
    
    // Horizontal
    for (let r = 0; r < GRID_SIZE; r++) {
      for (let c = 0; c < GRID_SIZE - 2; c++) {
        const jewel = currentGrid[r][c];
        if (jewel && jewel === currentGrid[r][c+1] && jewel === currentGrid[r][c+2]) {
          // Fix: Corrected invalid object literal shorthand for expressions (e.g., {r, c+1} is illegal)
          matches.push({r, c}, {r, c: c + 1}, {r, c: c + 2});
        }
      }
    }
    // Vertical
    for (let c = 0; c < GRID_SIZE; c++) {
      for (let r = 0; r < GRID_SIZE - 2; r++) {
        const jewel = currentGrid[r][c];
        if (jewel && jewel === currentGrid[r+1][c] && jewel === currentGrid[r+2][c]) {
          // Fix: Corrected invalid object literal shorthand for expressions (e.g., {r+1, c} is illegal)
          matches.push({r, c}, {r: r + 1, c}, {r: r + 2, c});
        }
      }
    }

    return Array.from(new Set(matches.map(m => `${m.r},${m.c}`)))
      .map(s => {
        const [r, c] = s.split(',').map(Number);
        return {r, c};
      });
  }, []);

  const handleJewelClick = (r: number, c: number) => {
    if (gameState !== 'playing') return;

    if (!selection) {
      setSelection({r, c});
    } else {
      // Check if adjacent
      const isAdjacent = (Math.abs(selection.r - r) === 1 && selection.c === c) ||
                        (Math.abs(selection.c - c) === 1 && selection.r === r);
      
      if (isAdjacent) {
        const newGrid = [...grid.map(row => [...row])];
        const temp = newGrid[r][c];
        newGrid[r][c] = newGrid[selection.r][selection.c];
        newGrid[selection.r][selection.c] = temp;

        const matches = checkForMatches(newGrid);
        if (matches.length > 0) {
          setGrid(newGrid);
          if (window.navigator.vibrate) window.navigator.vibrate([20, 10, 20]);
        } else {
          // Illegal move feedback
          if (window.navigator.vibrate) window.navigator.vibrate(50);
        }
      }
      setSelection(null);
    }
  };

  useEffect(() => {
    if (gameState !== 'playing') return;

    const interval = setInterval(() => {
      const matches = checkForMatches(grid);
      if (matches.length > 0) {
        const newGrid = [...grid.map(row => [...row])];
        matches.forEach(m => {
          newGrid[m.r][m.c] = '';
        });

        // Award points
        setScore(s => s + matches.length);
        if (matches.length >= 4) {
          setHasanatEarned(h => h + 1);
          const randomWord = spiritualWords[Math.floor(Math.random() * spiritualWords.length)];
          addFloatingText(randomWord, matches[0].c * 14.2 + 7, matches[0].r * 14.2 + 7);
        }

        // Drop down
        for (let c = 0; c < GRID_SIZE; c++) {
          let emptyCount = 0;
          for (let r = GRID_SIZE - 1; r >= 0; r--) {
            if (newGrid[r][c] === '') {
              emptyCount++;
            } else if (emptyCount > 0) {
              newGrid[r + emptyCount][c] = newGrid[r][c];
              newGrid[r][c] = '';
            }
          }
          // Refill
          for (let i = 0; i < emptyCount; i++) {
            newGrid[i][c] = JEWELS[Math.floor(Math.random() * JEWELS.length)];
          }
        }
        setGrid(newGrid);
      }
    }, 300);

    return () => clearInterval(interval);
  }, [grid, gameState, checkForMatches]);

  useEffect(() => {
    if (gameState === 'playing' && timeLeft > 0) {
      const timer = setInterval(() => setTimeLeft(t => t - 1), 1000);
      return () => clearInterval(timer);
    } else if (timeLeft === 0 && gameState === 'playing') {
      setGameState('ended');
    }
  }, [timeLeft, gameState]);

  return (
    <div className="flex flex-col items-center space-y-4">
      <div className="w-full flex justify-between items-center px-4 bg-white p-3 rounded-3xl shadow-sm border-2 border-purple-100">
        <div className="text-purple-600 font-black">🕒 {timeLeft}s</div>
        <div className="text-yellow-600 font-black">⭐ {score}</div>
        <div className="text-green-600 font-black">✨ {hasanatEarned}</div>
      </div>

      <div className="relative w-full aspect-square bg-white rounded-[2rem] p-2 shadow-2xl overflow-hidden border-4 border-purple-50">
        {gameState === 'playing' ? (
          <div className="grid grid-cols-7 grid-rows-7 h-full w-full gap-1">
            {grid.map((row, r) => row.map((jewel, c) => (
              <button
                key={`${r}-${c}`}
                onClick={() => handleJewelClick(r, c)}
                className={`flex items-center justify-center text-3xl rounded-xl transition-all duration-300 transform ${
                  selection?.r === r && selection?.c === c ? 'scale-125 ring-4 ring-yellow-400 z-10' : 'hover:scale-105 active:scale-90'
                } ${jewel === '' ? 'opacity-0 scale-0' : 'opacity-100'}`}
                style={{
                  backgroundColor: selection?.r === r && selection?.c === c ? '#FEF3C7' : 'transparent'
                }}
              >
                {jewel}
              </button>
            )))}
          </div>
        ) : gameState === 'idle' ? (
          <div className="absolute inset-0 flex flex-col items-center justify-center text-center p-6 gap-6">
            <div className="text-7xl animate-pulse">💎</div>
            <div>
              <h3 className="text-2xl font-black text-purple-900">Jewels Blast</h3>
              <p className="text-gray-500 font-bold">فرقع المجوهرات باش تزيد البركة والحسنات!</p>
            </div>
            <button 
              onClick={startGame}
              className="bg-purple-600 text-white px-10 py-4 rounded-full font-black text-xl shadow-xl active:scale-95 transition-all"
            >
              إبدأ اللعب 🚀
            </button>
          </div>
        ) : (
          <div className="absolute inset-0 flex flex-col items-center justify-center bg-white/95 backdrop-blur-md text-center p-6 gap-4">
            <div className="text-6xl animate-bounce">🎊</div>
            <h3 className="text-3xl font-black text-purple-900">برافو عليك!</h3>
            <div className="bg-yellow-50 p-6 rounded-[2rem] border-2 border-yellow-200 w-full space-y-2">
              <p className="text-xl font-bold">جمعتي {score} نجمة ⭐</p>
              <p className="text-xl font-bold">زدتي {hasanatEarned} حسنة ✨</p>
            </div>
            <button 
              onClick={() => onWin(score, hasanatEarned)}
              className="w-full bg-purple-600 text-white py-4 rounded-full font-black text-xl shadow-xl active:scale-95 transition-all"
            >
              تسلم الجوائز 🎁
            </button>
          </div>
        )}

        {/* Floating texts for combos */}
        {floatingTexts.map(t => (
          <div 
            key={t.id}
            className="absolute pointer-events-none animate-float-up text-purple-600 font-black text-xl drop-shadow-md whitespace-nowrap"
            style={{ left: `${t.x}%`, top: `${t.y}%`, transform: 'translate(-50%, -50%)' }}
          >
            {t.text}
          </div>
        ))}
      </div>

      <style>{`
        @keyframes float-up {
          0% { opacity: 0; transform: translate(-50%, 0); }
          20% { opacity: 1; transform: translate(-50%, -20px); }
          100% { opacity: 0; transform: translate(-50%, -100px); }
        }
        .animate-float-up {
          animation: float-up 1.5s ease-out forwards;
        }
      `}</style>
    </div>
  );
};

export default JewelsBlast;
