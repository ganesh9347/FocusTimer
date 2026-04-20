import { useState, useEffect } from 'react';
import { Play, Square, RotateCcw } from 'lucide-react';
import { formatTime } from '../utils/formatTime';

const FocusTimer = ({ onSessionComplete }) => {
  const [time, setTime] = useState(0);
  const [isActive, setIsActive] = useState(false);

  useEffect(() => {
    let interval = null;

    if (isActive) {
      interval = setInterval(() => {
        setTime((time) => time + 1);
      }, 1000);
    } else if (!isActive && time !== 0) {
      clearInterval(interval);
    }

    return () => clearInterval(interval);
  }, [isActive, time]);

  const handleStart = () => setIsActive(true);
  
  const handleStop = () => {
    setIsActive(false);
    if (time > 0) {
      onSessionComplete(time);
      setTime(0); // Optional: auto reset on stop, but standard stopwatch stops.
      // Wait, is it better to reset on stop or keep paused?
      // A Focus Timer usually completes the session when stopped. Let's finish the session and log it.
    }
  };

  const handlePause = () => {
      setIsActive(false);
  }

  const handleComplete = () => {
    setIsActive(false);
    if(time > 0) {
        onSessionComplete(time);
        setTime(0);
    }
  }

  const handleReset = () => {
    setIsActive(false);
    setTime(0);
  };

  return (
    <div className="flex flex-col items-center justify-center p-8 bg-card text-card-foreground shadow-2xl rounded-3xl border border-border/40 backdrop-blur-sm relative overflow-hidden transition-all duration-300 transform motion-safe:hover:scale-[1.01]">
      <div className="absolute -inset-1 bg-gradient-to-r from-blue-500 to-purple-600 rounded-3xl blur opacity-20 transition duration-1000"></div>
      
      <div className="relative z-10 w-full mb-8">
        <h2 className="text-sm tracking-widest text-center text-muted-foreground uppercase font-semibold mb-2">Focus Session</h2>
        <div className="flex justify-center items-center py-6">
          <div className="text-7xl font-light tracking-tighter tabular-nums text-foreground drop-shadow-sm font-sans">
            {formatTime(time)}
          </div>
        </div>
      </div>

      <div className="relative z-10 flex gap-4 w-full max-w-[280px] justify-center text-sm font-medium">
        {!isActive ? (
          <button
            onClick={handleStart}
            className="flex-1 flex items-center justify-center gap-2 py-3 px-4 bg-primary text-primary-foreground rounded-xl shadow-lg hover:bg-primary/90 hover:shadow-primary/25 transition-all duration-200 active:scale-95"
          >
            <Play className="w-4 h-4 fill-current" />
            Start
          </button>
        ) : (
          <button
            onClick={handlePause}
            className="flex-1 flex items-center justify-center gap-2 py-3 px-4 bg-amber-500 text-white rounded-xl shadow-lg hover:bg-amber-600 transition-all duration-200 active:scale-95"
          >
            <Square className="w-4 h-4" />
            Pause
          </button>
        )}
        
        <button
          onClick={handleComplete}
          disabled={time === 0}
          className="flex-1 flex items-center justify-center gap-2 py-3 px-4 bg-emerald-500 text-white rounded-xl shadow-lg hover:bg-emerald-600 transition-all duration-200 active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:bg-emerald-500 disabled:active:scale-100"
        >
          <Square className="w-4 h-4 fill-current" />
          Finish
        </button>

        <button
          onClick={handleReset}
          disabled={time === 0 && !isActive}
          className="flex-none flex items-center justify-center p-3 bg-secondary text-secondary-foreground rounded-xl hover:bg-secondary/80 transition-all duration-200 active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed"
          aria-label="Reset Timer"
        >
          <RotateCcw className="w-5 h-5" />
        </button>
      </div>
    </div>
  );
};

export default FocusTimer;
