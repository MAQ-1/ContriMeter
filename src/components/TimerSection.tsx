import { useState, useEffect, useRef, useCallback } from "react";
import { Play, Square, History } from "lucide-react";
import SessionHistory from "./SessionHistory";
import { updateContribution } from "@/services/contributions";

interface Task {
  id: string;
  name: string;
  assignee: string;
  status: "pending" | "done";
  timeSpent?: number;
  isActive?: boolean;
  lastActivity?: Date;
  createdAt?: Date;
  manuallyMarkedAtRisk?: boolean;
}

interface Session {
  id: string;
  taskName: string;
  duration: number;
  date: Date;
}

interface TimerSectionProps {
  selectedTask: Task | null;
  onTaskUpdate: (taskId: string, updates: Partial<Task>) => void;
  onStopTaskTimer?: (stopFn: (taskId: string) => void) => void;
  teamId?: string;
  userId?: string;
}

const TimerSection = ({ selectedTask, onTaskUpdate, onStopTaskTimer, teamId, userId }: TimerSectionProps) => {
  const [taskTimers, setTaskTimers] = useState<Record<string, number>>({});
  const [activeTaskIds, setActiveTaskIds] = useState<Set<string>>(new Set());
  const [sessions, setSessions] = useState<Session[]>([
    { id: "1", taskName: "Design homepage mockups", duration: 2700, date: new Date(Date.now() - 86400000) },
    { id: "2", taskName: "Review API documentation", duration: 720, date: new Date(Date.now() - 43200000) },
  ]);
  const [showHistory, setShowHistory] = useState(false);
  const intervalRef = useRef<number | null>(null);

  useEffect(() => {
    if (activeTaskIds.size > 0) {
      intervalRef.current = window.setInterval(() => {
        setTaskTimers(prev => {
          const updated = { ...prev };
          activeTaskIds.forEach(taskId => {
            updated[taskId] = (updated[taskId] || 0) + 1;
          });
          return updated;
        });
      }, 1000);
    } else if (intervalRef.current) {
      clearInterval(intervalRef.current);
    }
    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, [activeTaskIds]);

  const formatTime = (seconds: number) => {
    const hrs = Math.floor(seconds / 3600);
    const mins = Math.floor((seconds % 3600) / 60);
    const secs = seconds % 60;
    return `${hrs.toString().padStart(2, "0")}:${mins.toString().padStart(2, "0")}:${secs.toString().padStart(2, "0")}`;
  };

  const handleStart = useCallback(() => {
    if (!selectedTask || selectedTask.status === "done") return;
    setActiveTaskIds(prev => new Set([...prev, selectedTask.id]));
    onTaskUpdate(selectedTask.id, { 
      isActive: true,
      lastActivity: new Date()
    });
  }, [selectedTask, onTaskUpdate]);

  const handleStop = useCallback(async () => {
    if (!selectedTask || !activeTaskIds.has(selectedTask.id)) return;
    
    const duration = taskTimers[selectedTask.id] || 0;
    if (duration > 0) {
      const newSession: Session = {
        id: Date.now().toString(),
        taskName: selectedTask.name,
        duration,
        date: new Date(),
      };
      setSessions(prev => [newSession, ...prev]);
      
      // Update task with accumulated time
      const totalTime = Math.floor(duration / 60); // Convert to minutes
      onTaskUpdate(selectedTask.id, { 
        timeSpent: (selectedTask.timeSpent || 0) + totalTime,
        isActive: false,
        lastActivity: new Date()
      });

      // Update contributions
      if (teamId && userId) {
        await updateContribution(teamId, userId, totalTime, 0);
      }
    }
    
    setActiveTaskIds(prev => {
      const updated = new Set(prev);
      updated.delete(selectedTask.id);
      return updated;
    });
    setTaskTimers(prev => ({ ...prev, [selectedTask.id]: 0 }));
  }, [selectedTask, activeTaskIds, taskTimers, onTaskUpdate]);

  const stopTaskTimer = useCallback((taskId: string) => {
    if (!activeTaskIds.has(taskId)) return;
    
    setActiveTaskIds(prev => {
      const updated = new Set(prev);
      updated.delete(taskId);
      return updated;
    });
    setTaskTimers(prev => ({ ...prev, [taskId]: 0 }));
  }, [activeTaskIds]);

  // Expose stopTaskTimer function via callback
  useEffect(() => {
    if (onStopTaskTimer) {
      onStopTaskTimer(stopTaskTimer);
    }
  }, [stopTaskTimer, onStopTaskTimer]);

  // Keyboard shortcut for S
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) {
        return;
      }
      
      if (e.key.toLowerCase() === "s" && selectedTask && !activeTaskIds.has(selectedTask.id)) {
        e.preventDefault();
        handleStart();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [selectedTask, activeTaskIds, handleStart]);

  const currentElapsed = selectedTask ? (taskTimers[selectedTask.id] || 0) : 0;
  const isRunning = selectedTask ? activeTaskIds.has(selectedTask.id) : false;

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
              {formatTime(currentElapsed)}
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
            
            {activeTaskIds.size > 1 && (
              <p className="text-xs text-muted-foreground mt-2">
                {activeTaskIds.size} tasks running
              </p>
            )}
          </div>

          {/* Controls */}
          <div className="flex justify-center gap-3">
            <button 
              onClick={handleStart}
              disabled={!selectedTask || isRunning || selectedTask.status === "done"}
              className={`btn-primary flex items-center gap-2 
                         ${(!selectedTask || isRunning || selectedTask.status === "done") ? "opacity-50 cursor-not-allowed" : ""}`}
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
