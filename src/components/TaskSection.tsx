import { useState, useEffect, useCallback } from "react";
import { Check } from "lucide-react";
import StatusBadge, { calculateStatus } from "./StatusBadge";

interface Task {
  id: string;
  name: string;
  assignee: string;
  status: "pending" | "done";
  timeSpent?: number; // in minutes
}

interface TaskSectionProps {
  onTaskSelect: (task: Task | null) => void;
  selectedTask: Task | null;
  onMarkDone?: () => void;
}

type FilterType = "all" | "active" | "completed";

const mockMembers = ["Alex Chen", "Sarah Kim", "Mike Johnson", "Emily Davis"];

const initialTasks: Task[] = [
  { id: "1", name: "Design homepage mockups", assignee: "Alex Chen", status: "done", timeSpent: 45 },
  { id: "2", name: "Review API documentation", assignee: "Sarah Kim", status: "pending", timeSpent: 12 },
  { id: "3", name: "Set up CI/CD pipeline", assignee: "Mike Johnson", status: "pending", timeSpent: 0 },
];

const TaskSection = ({ onTaskSelect, selectedTask, onMarkDone }: TaskSectionProps) => {
  const [tasks, setTasks] = useState<Task[]>(initialTasks);
  const [newTask, setNewTask] = useState("");
  const [assignee, setAssignee] = useState(mockMembers[0]);
  const [filter, setFilter] = useState<FilterType>("all");

  const addTask = useCallback(() => {
    if (!newTask.trim()) return;
    const task: Task = {
      id: Date.now().toString(),
      name: newTask,
      assignee,
      status: "pending",
      timeSpent: 0,
    };
    setTasks(prev => [...prev, task]);
    setNewTask("");
  }, [newTask, assignee]);

  const toggleStatus = (taskId: string) => {
    setTasks(tasks.map(t => 
      t.id === taskId 
        ? { ...t, status: t.status === "pending" ? "done" : "pending" } 
        : t
    ));
  };

  const markSelectedDone = useCallback(() => {
    if (selectedTask && selectedTask.status === "pending") {
      toggleStatus(selectedTask.id);
    }
  }, [selectedTask]);

  // Keyboard shortcuts
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      // Ignore if typing in input
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) {
        return;
      }
      
      if (e.key.toLowerCase() === "n") {
        e.preventDefault();
        document.querySelector<HTMLInputElement>('[data-task-input]')?.focus();
      }
      if (e.key.toLowerCase() === "d") {
        e.preventDefault();
        markSelectedDone();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [markSelectedDone]);

  // Expose markDone for external use
  useEffect(() => {
    if (onMarkDone) {
      onMarkDone();
    }
  }, [onMarkDone]);

  const filteredTasks = tasks.filter(task => {
    if (filter === "active") return task.status === "pending";
    if (filter === "completed") return task.status === "done";
    return true;
  });

  const getTaskStatus = (task: Task): "active" | "at-risk" | "inactive" => {
    const completedCount = task.status === "done" ? 1 : 0;
    const timeSpent = task.timeSpent || 0;
    const lastActive = task.status === "done" ? 5 : (timeSpent > 0 ? 10 : 120);
    return calculateStatus(completedCount, timeSpent, lastActive);
  };

  return (
    <div className="card-soft">
      <h2 className="text-lg font-semibold text-foreground mb-6">Tasks</h2>
      
      {/* Filter Tabs */}
      <div className="flex gap-1 mb-6 p-1 bg-background rounded-lg w-fit">
        {(["all", "active", "completed"] as FilterType[]).map((f) => (
          <button
            key={f}
            onClick={() => setFilter(f)}
            className={`px-3 py-1.5 text-sm rounded-md transition-all duration-200 capitalize
                       ${filter === f 
                         ? "bg-card text-foreground shadow-sm" 
                         : "text-muted-foreground hover:text-foreground"}`}
          >
            {f}
          </button>
        ))}
      </div>
      
      {/* Add Task Form */}
      <div className="flex flex-col sm:flex-row gap-3 mb-6">
        <input
          type="text"
          data-task-input
          placeholder="New task..."
          value={newTask}
          onChange={(e) => setNewTask(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && addTask()}
          className="input-clean flex-1"
        />
        <select 
          value={assignee}
          onChange={(e) => setAssignee(e.target.value)}
          className="input-clean sm:w-40"
        >
          {mockMembers.map(member => (
            <option key={member} value={member}>{member}</option>
          ))}
        </select>
        <button onClick={addTask} className="btn-primary">Add</button>
      </div>

      {/* Task List */}
      <div className="space-y-2">
        {filteredTasks.map(task => (
          <div 
            key={task.id}
            onClick={() => onTaskSelect(selectedTask?.id === task.id ? null : task)}
            className={`flex items-center gap-4 p-4 rounded-lg transition-all duration-200 cursor-pointer
                       ${selectedTask?.id === task.id 
                         ? "bg-primary/5 ring-1 ring-primary/20" 
                         : "bg-background hover:bg-background/80"}`}
          >
            <button
              onClick={(e) => { e.stopPropagation(); toggleStatus(task.id); }}
              className={`w-5 h-5 rounded-full border-2 flex items-center justify-center transition-all flex-shrink-0
                         ${task.status === "done" 
                           ? "bg-primary border-primary" 
                           : "border-muted-foreground/40 hover:border-primary"}`}
            >
              {task.status === "done" && <Check className="w-3 h-3 text-primary-foreground" />}
            </button>
            
            <div className="flex-1 min-w-0">
              <p className={`font-medium truncate ${task.status === "done" ? "text-muted-foreground line-through" : "text-foreground"}`}>
                {task.name}
              </p>
              <p className="text-sm text-muted-foreground">{task.assignee}</p>
            </div>
            
            <div className="flex items-center gap-2 flex-shrink-0">
              <StatusBadge status={getTaskStatus(task)} />
            </div>
          </div>
        ))}
        
        {filteredTasks.length === 0 && (
          <p className="text-sm text-muted-foreground text-center py-8">
            No {filter === "all" ? "" : filter} tasks
          </p>
        )}
      </div>
    </div>
  );
};

export default TaskSection;
