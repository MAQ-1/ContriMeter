import { useState } from "react";
import { Check } from "lucide-react";

interface Task {
  id: string;
  name: string;
  assignee: string;
  status: "pending" | "done";
}

interface TaskSectionProps {
  onTaskSelect: (task: Task | null) => void;
  selectedTask: Task | null;
}

const mockMembers = ["Alex Chen", "Sarah Kim", "Mike Johnson", "Emily Davis"];

const initialTasks: Task[] = [
  { id: "1", name: "Design homepage mockups", assignee: "Alex Chen", status: "done" },
  { id: "2", name: "Review API documentation", assignee: "Sarah Kim", status: "pending" },
  { id: "3", name: "Set up CI/CD pipeline", assignee: "Mike Johnson", status: "pending" },
];

const TaskSection = ({ onTaskSelect, selectedTask }: TaskSectionProps) => {
  const [tasks, setTasks] = useState<Task[]>(initialTasks);
  const [newTask, setNewTask] = useState("");
  const [assignee, setAssignee] = useState(mockMembers[0]);

  const addTask = () => {
    if (!newTask.trim()) return;
    const task: Task = {
      id: Date.now().toString(),
      name: newTask,
      assignee,
      status: "pending",
    };
    setTasks([...tasks, task]);
    setNewTask("");
  };

  const toggleStatus = (taskId: string) => {
    setTasks(tasks.map(t => 
      t.id === taskId 
        ? { ...t, status: t.status === "pending" ? "done" : "pending" } 
        : t
    ));
  };

  return (
    <div className="card-soft">
      <h2 className="text-lg font-semibold text-foreground mb-6">Tasks</h2>
      
      {/* Add Task Form */}
      <div className="flex flex-col sm:flex-row gap-3 mb-6">
        <input
          type="text"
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
        {tasks.map(task => (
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
              className={`w-5 h-5 rounded-full border-2 flex items-center justify-center transition-all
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
            
            <span className={`text-xs px-2 py-1 rounded-full
                            ${task.status === "done" 
                              ? "bg-primary/10 text-primary" 
                              : "bg-accent/20 text-muted-foreground"}`}>
              {task.status === "done" ? "Done" : "Pending"}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default TaskSection;
