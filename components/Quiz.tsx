
import React, { useState, useEffect, useRef } from 'react';
import { generateEnglishQuiz } from '../services/geminiService';

interface EnglishQuestion {
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
  coach_tip: string;
}

interface Props {
  onCorrect: (stars: number, hasanat: number) => void;
}

const QUESTION_TIME = 20;

const Quiz: React.FC<Props> = ({ onCorrect }) => {
  const [questions, setQuestions] = useState<EnglishQuestion[]>([]);
  const [currentIdx, setCurrentIdx] = useState(0);
  const [loading, setLoading] = useState(true);
  const [feedback, setFeedback] = useState<{ isCorrect: boolean; text: string; tip: string } | null>(null);
  const [streak, setStreak] = useState(0);
  const [progress, setProgress] = useState(0);
  const [timeLeft, setTimeLeft] = useState(QUESTION_TIME);
  
  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    loadQuestions();
  }, []);

  useEffect(() => {
    if (!loading && !feedback && timeLeft > 0) {
      timerRef.current = window.setInterval(() => {
        setTimeLeft(prev => prev - 1);
      }, 1000);
    } else if (timeLeft === 0 && !feedback) {
      handleTimeout();
    }

    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [loading, feedback, timeLeft]);

  const loadQuestions = async () => {
    setLoading(true);
    const qs = await generateEnglishQuiz();
    setQuestions(qs);
    setLoading(false);
    setTimeLeft(QUESTION_TIME);
  };

  const handleTimeout = () => {
    setStreak(0);
    setFeedback({
      isCorrect: false,
      text: "Time's up! سالا الوقت، حاول تكون أسرع المرة الجاية!",
      tip: "Don't worry, English takes practice. Mazal t3lem!"
    });
  };

  const handleAnswer = (idx: number) => {
    if (feedback || questions.length === 0) return;
    if (timerRef.current) clearInterval(timerRef.current);

    const q = questions[currentIdx];
    const correct = idx === q.correctIndex;
    
    if (correct) {
      const newStreak = streak + 1;
      setStreak(newStreak);
      setProgress(prev => Math.min(prev + 5, 100));
      
      let bonus = 0;
      if (newStreak % 5 === 0) {
        bonus = 10;
      }
      onCorrect(3 + bonus, 1);
      if (window.navigator.vibrate) window.navigator.vibrate([30, 50, 30]);
    } else {
      setStreak(0);
      if (window.navigator.vibrate) window.navigator.vibrate(100);
    }
    
    setFeedback({ 
      isCorrect: correct, 
      text: q.explanation,
      tip: q.coach_tip
    });
  };

  const nextQuestion = () => {
    setFeedback(null);
    setTimeLeft(QUESTION_TIME);
    if (currentIdx < questions.length - 1) {
      setCurrentIdx(currentIdx + 1);
    } else {
      loadQuestions();
      setCurrentIdx(0);
    }
  };

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center p-20 gap-4">
        <div className="text-6xl animate-bounce">🇬🇧</div>
        <div className="w-12 h-12 border-4 border-purple-200 border-t-purple-600 rounded-full animate-spin"></div>
        <p className="font-black text-purple-700 text-center">Preparing your English challenge... <br/> دقيقة ونبداو! 🧠</p>
      </div>
    );
  }

  const currentQ = questions[currentIdx];

  return (
    <div className="space-y-6 animate-fade-in pb-10">
      {/* Header & Progress */}
      <div className="text-center space-y-3">
        <div className="flex items-center justify-center gap-3">
            <span className="text-3xl">🇬🇧</span>
            <h2 className="text-2xl font-black text-purple-700">Quiz Your English</h2>
        </div>
        
        {/* Progress Bar Container */}
        <div className="w-full max-w-xs mx-auto space-y-2">
          <div className="h-4 bg-gray-200 rounded-full overflow-hidden border-2 border-white shadow-inner relative">
            <div 
              className="h-full bg-gradient-to-r from-purple-500 to-yellow-400 transition-all duration-700"
              style={{ width: `${progress}%` }}
            />
            <span className="absolute inset-0 flex items-center justify-center text-[10px] font-black text-purple-900 drop-shadow-sm">
               LEVEL {Math.floor(progress / 20) + 1}
            </span>
          </div>
        </div>
      </div>

      {/* Game Stats Bar */}
      <div className="flex justify-between items-center px-4">
        <div className={`px-4 py-1 rounded-full font-black text-sm flex items-center gap-2 shadow-sm border transition-all ${timeLeft < 5 ? 'bg-red-100 text-red-600 border-red-200 animate-pulse' : 'bg-white text-purple-600 border-purple-100'}`}>
           <span className="text-lg">⏱️</span> {timeLeft}s
        </div>
        {streak > 0 && (
          <div className="bg-orange-100 text-orange-600 px-4 py-1 rounded-full font-black text-sm animate-bounce flex items-center gap-1 shadow-sm border border-orange-200">
            🔥 {streak} STREAK
          </div>
        )}
      </div>

      {/* Quiz Card */}
      <div className="bg-white p-6 rounded-[2.5rem] shadow-xl border-b-8 border-purple-100 relative">
        {/* AI Coach Mini Bubble */}
        <div className="absolute -top-4 right-6 bg-yellow-400 p-2 px-4 rounded-2xl shadow-lg rotate-[5deg] flex items-center gap-2 z-10 border-2 border-white">
          <span className="text-xl">🤖</span>
          <span className="text-[10px] font-black text-purple-900 uppercase">Coach Farha</span>
        </div>

        <div className="mt-4 space-y-6">
          <div className="min-h-[80px] flex items-center justify-center">
            <p className="text-2xl font-black text-center text-gray-800 leading-tight">
                {currentQ.question}
            </p>
          </div>

          <div className="grid grid-cols-1 gap-3">
            {currentQ.options.map((opt, i) => (
              <button
                key={i}
                onClick={() => handleAnswer(i)}
                disabled={!!feedback}
                className={`p-5 rounded-2xl text-center font-black transition-all border-2 text-lg shadow-sm ${
                  feedback 
                    ? (i === currentQ.correctIndex ? 'bg-green-100 border-green-500 text-green-700 scale-105 z-10' : (feedback.isCorrect ? 'opacity-30 border-transparent' : 'bg-red-50 border-red-200 text-red-700'))
                    : 'bg-gray-50 border-gray-100 hover:border-purple-300 hover:bg-purple-50 active:scale-95'
                }`}
              >
                {opt}
              </button>
            ))}
          </div>

          {feedback && (
            <div className={`p-5 rounded-[2rem] space-y-4 animate-slide-up shadow-inner ${feedback.isCorrect ? 'bg-green-50 border-2 border-green-200' : 'bg-red-50 border-2 border-red-200'}`}>
              <div className="flex items-start gap-3">
                <span className="text-4xl">{feedback.isCorrect ? '✨' : '🧐'}</span>
                <div>
                  <p className={`font-black text-xl ${feedback.isCorrect ? 'text-green-700' : 'text-red-700'}`}>
                    {feedback.isCorrect ? 'You Got It!' : 'Not Quite...'}
                  </p>
                  <p className="text-sm font-bold opacity-80">{feedback.text}</p>
                </div>
              </div>
              
              <div className="bg-white/70 p-4 rounded-2xl border border-white/50 relative">
                <div className="absolute -top-2 -left-2 text-xs bg-purple-600 text-white px-2 py-0.5 rounded-lg font-bold">Coach's Tip</div>
                <p className="text-sm font-bold text-purple-700 italic">
                  "{feedback.tip}"
                </p>
              </div>

              <button 
                onClick={nextQuestion} 
                className="w-full bg-purple-600 text-white py-4 rounded-2xl font-black text-xl shadow-lg active:scale-95 transition-all hover:bg-purple-700"
              >
                {streak > 0 && streak % 5 === 0 && feedback.isCorrect ? 'GET BONUS & NEXT →' : 'Next Question →'}
              </button>
            </div>
          )}
        </div>
      </div>

      <style>{`
        @keyframes slide-up {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-slide-up {
          animation: slide-up 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275) forwards;
        }
        .animate-fade-in {
          animation: fadeIn 0.5s ease-out forwards;
        }
        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }
      `}</style>
    </div>
  );
};

export default Quiz;
