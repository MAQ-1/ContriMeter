import { useState, useEffect, useRef } from "react";
import { Play, Square } from "lucide-react";

interface Task {
  id: string;
  name: string;
  assignee: string;
  status: "pending" | "done";
}

interface TimerSectionProps {
  selectedTask: Task | null;
}

const TimerSection = ({ selectedTask }: TimerSectionProps) => {
  const [isRunning, setIsRunning] = useState(false);
  const [elapsed, setElapsed] = useState(0);
  const intervalRef = useRef<number | null>(null);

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

  const handleStart = () => {
    if (!selectedTask) return;
    setIsRunning(true);
  };

  const handleStop = () => {
    setIsRunning(false);
    setElapsed(0);
  };

  return (
    <div className="card-soft text-center">
      <h2 className="text-lg font-semibold text-foreground mb-6">Timer</h2>
      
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
    </div>
  );
};

export default TimerSection;
