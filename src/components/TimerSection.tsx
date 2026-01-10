import { useState, useEffect, useRef, useCallback } from "react";
import { Play, Square, History } from "lucide-react";
import SessionHistory from "./SessionHistory";

interface Task {
  id: string;
  name: string;
  assignee: string;
  status: "pending" | "done";
}

interface Session {
  id: string;
  taskName: string;
  duration: number;
  date: Date;
}

interface TimerSectionProps {
  selectedTask: Task | null;
}

const TimerSection = ({ selectedTask }: TimerSectionProps) => {
  const [isRunning, setIsRunning] = useState(false);
  const [elapsed, setElapsed] = useState(0);
  const [sessions, setSessions] = useState<Session[]>([
    { id: "1", taskName: "Design homepage mockups", duration: 2700, date: new Date(Date.now() - 86400000) },
    { id: "2", taskName: "Review API documentation", duration: 720, date: new Date(Date.now() - 43200000) },
  ]);
  const [showHistory, setShowHistory] = useState(false);
  const intervalRef = useRef<number | null>(null);
  const currentTaskRef = useRef<Task | null>(null);

  useEffect(() => {
    if (isRunning) {
      intervalRef.current = window.setInterval(() => {
        setElapsed(prev => prev + 1);
      }, 1000);
    } else if (intervalRef.current) {
      clearInterval(intervalRef.current);
    }
    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, [isRunning]);

  const formatTime = (seconds: number) => {
    const hrs = Math.floor(seconds / 3600);
    const mins = Math.floor((seconds % 3600) / 60);
    const secs = seconds % 60;
    return `${hrs.toString().padStart(2, "0")}:${mins.toString().padStart(2, "0")}:${secs.toString().padStart(2, "0")}`;
  };

  const handleStart = useCallback(() => {
    if (!selectedTask) return;
    currentTaskRef.current = selectedTask;
    setIsRunning(true);
  }, [selectedTask]);

  const handleStop = useCallback(() => {
    if (elapsed > 0 && currentTaskRef.current) {
      const newSession: Session = {
        id: Date.now().toString(),
        taskName: currentTaskRef.current.name,
        duration: elapsed,
        date: new Date(),
      };
      setSessions(prev => [newSession, ...prev]);
    }
    setIsRunning(false);
    setElapsed(0);
    currentTaskRef.current = null;
  }, [elapsed]);

  // Keyboard shortcut for S
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) {
        return;
      }
      
      if (e.key.toLowerCase() === "s" && !isRunning && selectedTask) {
        e.preventDefault();
        handleStart();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isRunning, selectedTask, handleStart]);

  return (
    <div className="card-soft text-center">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-lg font-semibold text-foreground">Timer</h2>
        <button
          onClick={() => setShowHistory(!showHistory)}
          className={`p-2 rounded-lg transition-colors ${showHistory ? "bg-primary/10 text-primary" : "text-muted-foreground hover:text-foreground"}`}
          title="Session history"
        >
          <History className="w-4 h-4" />
        </button>
      </div>
      
      {showHistory ? (
        <SessionHistory sessions={sessions} />
      ) : (
        <>
          {/* Timer Display */}
          <div className="mb-6">
            <p className="text-5xl font-light text-foreground tracking-wider font-mono mb-4">
              {formatTime(elapsed)}
            </p>
            
            {selectedTask ? (
              <p className="text-sm text-muted-foreground">
                Working on: <span className="text-foreground font-medium">{selectedTask.name}</span>
              </p>
            ) : (
              <p className="text-sm text-muted-foreground">
                Select a task to start tracking
              </p>
            )}
          </div>

          {/* Controls */}
          <div className="flex justify-center gap-3">
            <button 
              onClick={handleStart}
              disabled={!selectedTask || isRunning}
              className={`btn-primary flex items-center gap-2 
                         ${(!selectedTask || isRunning) ? "opacity-50 cursor-not-allowed" : ""}`}
            >
              <Play className="w-4 h-4" />
              Start
            </button>
            <button 
              onClick={handleStop}
              disabled={!isRunning}
              className={`btn-secondary flex items-center gap-2
                         ${!isRunning ? "opacity-50 cursor-not-allowed" : ""}`}
            >
              <Square className="w-4 h-4" />
              Stop
            </button>
          </div>
        </>
      )}
    </div>
  );
};

export default TimerSection;
