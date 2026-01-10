import { useState } from "react";
import { useNavigate } from "react-router-dom";
import TeamCard from "@/components/TeamCard";
import CreateTeamModal from "@/components/CreateTeamModal";
import JoinTeamModal from "@/components/JoinTeamModal";

interface Team {
  id: string;
  name: string;
  code: string;
  isLeader: boolean;
}

// Mock data
const initialTeams: Team[] = [
  { id: "1", name: "Product Design", code: "PD2024", isLeader: true },
  { id: "2", name: "Engineering", code: "ENG001", isLeader: false },
  { id: "3", name: "Marketing", code: "MKT99X", isLeader: false },
];

const Dashboard = () => {
  const navigate = useNavigate();
  const [teams, setTeams] = useState<Team[]>(initialTeams);
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [showJoinModal, setShowJoinModal] = useState(false);

  const handleCreateTeam = (name: string, code: string) => {
    const newTeam: Team = {
      id: Date.now().toString(),
      name,
      code,
      isLeader: true,
    };
    setTeams([...teams, newTeam]);
  };

  const handleJoinTeam = (code: string) => {
    // Mock: simulate finding a team by code
    const existingTeam = teams.find(t => t.code === code);
    if (existingTeam) {
      // Already in team
      return;
    }
    // Mock: create a "joined" team
    const newTeam: Team = {
      id: Date.now().toString(),
      name: `Team ${code}`,
      code,
      isLeader: false,
    };
    setTeams([...teams, newTeam]);
  };

  return (
    <div className="min-h-screen bg-background px-6 py-12">
      <div className="max-w-2xl mx-auto animate-fade-in">
        <button 
          onClick={() => navigate("/")}
          className="text-muted-foreground hover:text-foreground transition-colors mb-8 text-sm"
        >
          ← Sign out
        </button>

        <h1 className="text-3xl font-semibold text-foreground mb-8">Your Teams</h1>

        <div className="flex gap-3 mb-3">
          <button 
            onClick={() => setShowCreateModal(true)}
            className="btn-primary"
          >
            Create Team
          </button>
          <button 
            onClick={() => setShowJoinModal(true)}
            className="btn-secondary"
          >
            Join Team
          </button>
        </div>
        
        {/* Micro-copy */}
        <div className="flex gap-6 mb-10">
          <p className="text-xs text-muted-foreground/70">Start something fair.</p>
          <p className="text-xs text-muted-foreground/70">Step into the action.</p>
        </div>

        <div className="space-y-4">
          {teams.map((team, index) => (
            <div 
              key={team.id} 
              className="animate-slide-up"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <TeamCard {...team} />
            </div>
          ))}
        </div>

        {teams.length === 0 && (
          <div className="text-center py-16">
            <p className="text-muted-foreground">No teams yet. Create or join one to get started.</p>
          </div>
        )}
      </div>

      <CreateTeamModal
        isOpen={showCreateModal}
        onClose={() => setShowCreateModal(false)}
        onCreateTeam={handleCreateTeam}
      />

      <JoinTeamModal
        isOpen={showJoinModal}
        onClose={() => setShowJoinModal(false)}
        onJoinTeam={handleJoinTeam}
      />
    </div>
  );
};

export default Dashboard;
