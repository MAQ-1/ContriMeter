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

const TeamWorkspace = () => {
  const navigate = useNavigate();
  const { teamId } = useParams();
  const [selectedTask, setSelectedTask] = useState<Task | null>(null);
  const [showManageModal, setShowManageModal] = useState(false);
  const [members, setMembers] = useState(mockMembers);

  const team = teamData[teamId || ""] || { name: "Team Workspace", code: "XXXXXX", isLeader: false };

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
            />
          </div>

          {/* Right Column - Timer & Contributions */}
          <div className="space-y-6">
            <TimerSection selectedTask={selectedTask} />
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
