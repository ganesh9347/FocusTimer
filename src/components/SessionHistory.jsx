import { Calendar, Clock, History } from 'lucide-react';
import { formatDuration } from '../utils/formatTime';

const SessionHistory = ({ sessions }) => {
  if (sessions.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center p-8 mt-8 border border-dashed border-border/60 rounded-3xl text-muted-foreground bg-card/30">
        <History className="w-10 h-10 mb-3 opacity-20" />
        <p className="text-sm font-medium">No sessions yet</p>
        <p className="text-xs opacity-70">Complete a focus timer to see your history.</p>
      </div>
    );
  }

  return (
    <div className="mt-8 rounded-3xl bg-card border border-border/40 shadow-sm overflow-hidden flex flex-col">
      <div className="p-5 border-b border-border/40 bg-muted/20">
        <h3 className="font-semibold text-foreground flex items-center gap-2 text-sm tracking-wide">
          <History className="w-4 h-4 text-primary" />
          Session History
        </h3>
      </div>
      <div className="max-h-[320px] overflow-y-auto p-2">
        <ul className="space-y-1">
          {sessions.map((session) => (
            <li
              key={session.id}
              className="flex items-center justify-between p-3 rounded-2xl hover:bg-muted/50 transition-colors group"
            >
              <div className="flex items-center gap-3">
                <div className="h-10 w-10 flex items-center justify-center rounded-full bg-primary/10 text-primary group-hover:scale-110 transition-transform duration-300">
                  <Clock className="w-5 h-5" />
                </div>
                <div>
                  <p className="font-medium text-sm text-foreground">Focus Session</p>
                  <div className="flex items-center gap-1.5 text-xs text-muted-foreground mt-0.5">
                    <Calendar className="w-3 h-3" />
                    <span>
                      {new Date(session.timestamp).toLocaleDateString(undefined, {
                        month: 'short',
                        day: 'numeric',
                        hour: '2-digit',
                        minute: '2-digit',
                      })}
                    </span>
                  </div>
                </div>
              </div>
              <div className="text-right">
                <span className="font-semibold text-sm bg-secondary/80 text-secondary-foreground px-3 py-1 rounded-full group-hover:bg-primary group-hover:text-primary-foreground transition-colors duration-300 inline-block">
                  {formatDuration(session.duration)}
                </span>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};

export default SessionHistory;
