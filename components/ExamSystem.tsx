
import React, { useState, useEffect } from 'react';
import { db, auth, handleFirestoreError, OperationType } from '../services/firebase';
import { collection, addDoc, serverTimestamp } from 'firebase/firestore';
import { ChevronLeft, ChevronRight, Send, AlertTriangle, Timer, ShieldAlert } from 'lucide-react';
import { COURSES_DATA } from '../constants';

interface Question {
  id: number;
  question: string;
  options: string[];
  correctAnswer: number;
}

interface Props {
  courseCode: string;
  onComplete: (score: number) => void;
}

const ExamSystem: React.FC<Props> = ({ courseCode, onComplete }) => {
  const course = COURSES_DATA.find(c => c.id === courseCode) || COURSES_DATA[0];
  const questions = course.questions as Question[];
  
  const [currentIdx, setCurrentIdx] = useState(0);
  const [answers, setAnswers] = useState<Record<number, number>>({});
  const [timeLeft, setTimeLeft] = useState(3600); // 60 minutes
  const [warnings, setWarnings] = useState(0);
  const [isFinished, setIsFinished] = useState(false);

  // Anti-cheat: Visibility API
  useEffect(() => {
    const handleVisibility = () => {
      if (document.hidden) {
        setWarnings(prev => prev + 1);
        logCheatAttempt('Tab switch detected');
      }
    };

    const handleContextMenu = (e: MouseEvent) => e.preventDefault();
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && (e.key === 'c' || e.key === 'v')) {
        e.preventDefault();
        setWarnings(prev => prev + 1);
        logCheatAttempt('Copy/Paste attempted');
      }
    };

    document.addEventListener('visibilitychange', handleVisibility);
    document.addEventListener('contextmenu', handleContextMenu);
    document.addEventListener('keydown', handleKeyDown);

    const timer = setInterval(() => {
      setTimeLeft(prev => {
        if (prev <= 1) {
          submitExam();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => {
      document.removeEventListener('visibilitychange', handleVisibility);
      document.removeEventListener('contextmenu', handleContextMenu);
      document.removeEventListener('keydown', handleKeyDown);
      clearInterval(timer);
    };
  }, [warnings]);

  const logCheatAttempt = async (reason: string) => {
    if (!auth.currentUser) return;

    try {
      await addDoc(collection(db, 'audit_logs'), {
        user_id: auth.currentUser.uid,
        action: 'exam_cheat_alert',
        metadata: { reason, courseCode, warnings: warnings + 1 },
        created_at: serverTimestamp()
      });
    } catch (error) {
      console.error("Error logging cheat attempt:", error);
    }

    if (warnings >= 3) {
      alert("Multiple violations detected. Exam auto-submitting.");
      submitExam();
    }
  };

  const submitExam = async () => {
    if (isFinished) return;
    setIsFinished(true);

    let correctCount = 0;
    questions.forEach((q, idx) => {
      if (answers[idx] === q.correctAnswer) {
        correctCount++;
      }
    });
    
    const finalScore = Math.round((correctCount / questions.length) * 100);
    
    if (auth.currentUser) {
      try {
        await addDoc(collection(db, 'exam_attempts'), {
          student_id: auth.currentUser.uid,
          course_code: courseCode,
          score: finalScore,
          passed: finalScore >= 70,
          logs: { warnings },
          created_at: serverTimestamp()
        });
      } catch (error) {
        handleFirestoreError(error, OperationType.WRITE, 'exam_attempts');
      }
    }

    onComplete(finalScore);
  };

  const currentQuestion = questions[currentIdx];

  return (
    <div className="max-w-5xl mx-auto p-8 bg-white rounded-[2.5rem] shadow-2xl border-t-8 border-[#003366] relative overflow-hidden select-none">
      <div className="flex justify-between items-center mb-8 bg-gray-50 p-6 rounded-3xl border border-gray-100">
        <div className="flex items-center gap-4">
          <div className="p-3 bg-[#003366] text-white rounded-2xl">
             <Timer size={24} />
          </div>
          <span className="text-2xl font-mono font-bold text-[#003366]">
            {Math.floor(timeLeft / 60)}:{(timeLeft % 60).toString().padStart(2, '0')}
          </span>
        </div>

        <div className="flex items-center gap-6">
          {warnings > 0 && (
             <div className="flex items-center gap-2 px-4 py-2 bg-red-50 text-red-600 rounded-xl font-bold animate-pulse">
                <ShieldAlert size={18} /> Alerts: {warnings}/3
             </div>
          )}
          <span className="font-black text-gray-400 uppercase tracking-widest text-xs">
            Question {currentIdx + 1} / {questions.length}
          </span>
        </div>
      </div>

      <div className="min-h-[400px] mb-10">
        <h2 className="text-3xl font-black text-gray-800 mb-10 leading-tight">
          {currentQuestion.question}
        </h2>
        
        <div className="grid gap-4">
          {currentQuestion.options.map((opt, i) => (
            <button
              key={i}
              onClick={() => setAnswers({ ...answers, [currentIdx]: i })}
              className={`p-6 text-left rounded-2xl border-2 transition-all group relative overflow-hidden ${
                answers[currentIdx] === i 
                ? 'border-[#003366] bg-blue-50/50 shadow-lg' 
                : 'border-gray-100 hover:border-[#003366]/30 hover:bg-gray-50'
              }`}
            >
              <div className="flex items-center gap-4 relative z-10">
                <span className={`w-10 h-10 rounded-full flex items-center justify-center font-bold transition-colors ${
                  answers[currentIdx] === i ? 'bg-[#003366] text-white' : 'bg-gray-100 text-gray-400'
                }`}>
                  {String.fromCharCode(65 + i)}
                </span>
                <span className={`text-lg font-medium ${answers[currentIdx] === i ? 'text-[#003366]' : 'text-gray-600'}`}>
                  {opt}
                </span>
              </div>
              {answers[currentIdx] === i && <div className="absolute right-6 top-1/2 -translate-y-1/2 text-[#003366] opacity-20"><Send size={40}/></div>}
            </button>
          ))}
        </div>
      </div>

      <div className="flex justify-between items-center border-t border-gray-100 pt-8">
        <button 
          disabled={currentIdx === 0}
          onClick={() => setCurrentIdx(prev => prev - 1)}
          className="flex items-center gap-2 px-8 py-4 bg-gray-100 text-gray-600 rounded-2xl font-black text-xs uppercase tracking-widest hover:bg-gray-200 transition-all disabled:opacity-30"
        >
          <ChevronLeft size={18}/> Anterior
        </button>

        {currentIdx === questions.length - 1 ? (
          <button 
            onClick={submitExam}
            className="flex items-center gap-3 px-12 py-4 bg-green-600 text-white rounded-2xl font-black text-xs uppercase tracking-[0.2em] shadow-xl hover:bg-green-700 transition-all transform hover:-translate-y-1"
          >
            Finalizar Examen <Send size={18}/>
          </button>
        ) : (
          <button 
            onClick={() => setCurrentIdx(prev => prev + 1)}
            className="flex items-center gap-2 px-12 py-4 bg-[#003366] text-white rounded-2xl font-black text-xs uppercase tracking-[0.2em] shadow-xl hover:bg-blue-700 transition-all transform hover:-translate-y-1"
          >
            Siguiente <ChevronRight size={18}/>
          </button>
        )}
      </div>
    </div>
  );
};

export default ExamSystem;
