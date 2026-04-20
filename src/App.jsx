import { useState } from 'react';
import ThemeToggle from './components/ThemeToggle';
import FocusTimer from './components/FocusTimer';
import SessionHistory from './components/SessionHistory';
import { Timer } from 'lucide-react';

function App() {
  const [sessions, setSessions] = useState([]);

  const handleSessionComplete = (duration) => {
    const newSession = {
      id: Date.now().toString(),
      duration: duration,
      timestamp: Date.now(),
    };
    setSessions((prev) => [newSession, ...prev]);
  };

  return (
    <div className="min-h-screen bg-background text-foreground transition-colors duration-300 font-sans sm:p-6 md:p-12 lg:p-24 overflow-x-hidden relative flex flex-col justify-center py-10">
      {/* Decorative background blobs */}
      <div className="fixed top-[-10%] left-[-10%] w-96 h-96 bg-blue-500/10 rounded-full blur-[120px] pointer-events-none -z-10 mix-blend-multiply dark:mix-blend-lighten" />
      <div className="fixed bottom-[-10%] right-[-10%] w-96 h-96 bg-purple-500/10 rounded-full blur-[120px] pointer-events-none -z-10 mix-blend-multiply dark:mix-blend-lighten" />

      <main className="w-full max-w-md mx-auto z-10 relative">
        <header className="flex items-center justify-between mb-8 px-2">
          <div className="flex items-center gap-3">
            <div className="p-2.5 bg-gradient-to-br from-blue-500 to-purple-600 rounded-2xl text-white shadow-lg shadow-blue-500/20">
               <Timer className="w-6 h-6" />
            </div>
            <div>
              <h1 className="text-2xl font-bold tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-blue-600 to-purple-600 dark:from-blue-400 dark:to-purple-400">
                Focus Timer
              </h1>
              <p className="text-xs text-muted-foreground font-medium uppercase tracking-wider">Stay productive</p>
            </div>
          </div>
          <ThemeToggle />
        </header>

        <FocusTimer onSessionComplete={handleSessionComplete} />
        
        <SessionHistory sessions={sessions} />
      </main>
    </div>
  );
}

export default App;
