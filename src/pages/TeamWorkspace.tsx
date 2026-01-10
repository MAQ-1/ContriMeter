import { useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { Settings } from "lucide-react";
import TaskSection from "@/components/TaskSection";
import TimerSection from "@/components/TimerSection";
import ContributionSection from "@/components/ContributionSection";
import TeamManageModal from "@/components/TeamManageModal";
import KeyboardShortcutsHint from "@/components/KeyboardShortcutsHint";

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

// Mock team data
const teamData: Record<string, { name: string; code: string; isLeader: boolean }> = {
  "1": { name: "Product Design", code: "PD2024", isLeader: true },
  "2": { name: "Engineering", code: "ENG001", isLeader: false },
  "3": { name: "Marketing", code: "MKT99X", isLeader: false },
};

const mockMembers = [
  { id: "1", name: "You", isLeader: true },
  { id: "2", name: "Sarah Kim", isLeader: false },
  { id: "3", name: "Mike Johnson", isLeader: false },
  { id: "4", name: "Emily Davis", isLeader: false },
];

const now = new Date();
const initialTasks: Task[] = [
  { 
    id: "1", 
    name: "Design homepage mockups", 
    assignee: "You", 
    status: "done", 
    timeSpent: 45, 
    isActive: false,
    lastActivity: new Date(now.getTime() - 2 * 60 * 60 * 1000), // 2 hours ago
    createdAt: new Date(now.getTime() - 25 * 60 * 60 * 1000), // 25 hours ago
    manuallyMarkedAtRisk: false
  },
  { 
    id: "2", 
    name: "Review API documentation", 
    assignee: "Sarah Kim", 
    status: "pending", 
    timeSpent: 12, 
    isActive: false,
    lastActivity: new Date(now.getTime() - 50 * 60 * 60 * 1000), // 50 hours ago
    createdAt: new Date(now.getTime() - 26 * 60 * 60 * 1000), // 26 hours ago
    manuallyMarkedAtRisk: false
  },
  { 
    id: "3", 
    name: "Set up CI/CD pipeline", 
    assignee: "You", 
    status: "pending", 
    timeSpent: 5, 
    isActive: false,
    lastActivity: new Date(now.getTime() - 30 * 60 * 60 * 1000), // 30 hours ago
    createdAt: new Date(now.getTime() - 30 * 60 * 60 * 1000), // 30 hours ago
    manuallyMarkedAtRisk: false
  },
];

const TeamWorkspace = () => {
  const navigate = useNavigate();
  const { teamId } = useParams();
  const [selectedTask, setSelectedTask] = useState<Task | null>(null);
  const [showManageModal, setShowManageModal] = useState(false);
  const [members, setMembers] = useState(mockMembers);
  const [tasks, setTasks] = useState<Task[]>(initialTasks);
  const [stopTaskTimer, setStopTaskTimer] = useState<((taskId: string) => void) | null>(null);

  const team = teamData[teamId || ""] || { name: "Team Workspace", code: "XXXXXX", isLeader: false };

  const handleTaskUpdate = (taskId: string, updates: Partial<Task>) => {
    setTasks(prev => {
      const existingTask = prev.find(t => t.id === taskId);
      if (existingTask) {
        // Update existing task
        return prev.map(t => t.id === taskId ? { ...t, ...updates } : t);
      } else {
        // Add new task
        return [...prev, { id: taskId, ...updates } as Task];
      }
    });
    
    // Update selected task if it's the one being updated
    if (selectedTask?.id === taskId) {
      setSelectedTask(prev => prev ? { ...prev, ...updates } : null);
    }
  };

  const handleRemoveMember = (memberId: string) => {
    setMembers(members.filter(m => m.id !== memberId));
  };

  const handleLeaveTeam = () => {
    navigate("/dashboard");
  };

  const handleDeleteTeam = () => {
    navigate("/dashboard");
  };

  return (
    <div className="min-h-screen bg-background px-6 py-12">
      <div className="max-w-5xl mx-auto animate-fade-in">
        <div className="flex items-center justify-between mb-8">
          <button 
            onClick={() => navigate("/dashboard")}
            className="text-muted-foreground hover:text-foreground transition-colors text-sm"
          >
            ← Back to teams
          </button>
          
          <div className="flex items-center gap-2">
            <KeyboardShortcutsHint />
            <button
              onClick={() => setShowManageModal(true)}
              className="p-2 text-muted-foreground hover:text-foreground transition-colors"
              title="Team settings"
            >
              <Settings className="w-4 h-4" />
            </button>
          </div>
        </div>

        <div className="flex items-center gap-3 mb-10">
          <h1 className="text-3xl font-semibold text-foreground">{team.name}</h1>
          <span className="text-sm text-muted-foreground font-mono bg-card px-2 py-1 rounded">
            {team.code}
          </span>
        </div>

        <div className="grid lg:grid-cols-3 gap-6">
          {/* Left Column - Tasks */}
          <div className="lg:col-span-2">
            <TaskSection 
              onTaskSelect={setSelectedTask} 
              selectedTask={selectedTask}
              tasks={tasks}
              onTaskUpdate={handleTaskUpdate}
              onStopTaskTimer={stopTaskTimer}
            />
          </div>

          {/* Right Column - Timer & Contributions */}
          <div className="space-y-6">
            <TimerSection 
              selectedTask={selectedTask} 
              onTaskUpdate={handleTaskUpdate}
              onStopTaskTimer={setStopTaskTimer}
            />
            <ContributionSection />
          </div>
        </div>
      </div>

      <TeamManageModal
        isOpen={showManageModal}
        onClose={() => setShowManageModal(false)}
        teamName={team.name}
        teamCode={team.code}
        members={members}
        isLeader={team.isLeader}
        onRemoveMember={handleRemoveMember}
        onLeaveTeam={handleLeaveTeam}
        onDeleteTeam={handleDeleteTeam}
      />
    </div>
  );
};

export default TeamWorkspace;
