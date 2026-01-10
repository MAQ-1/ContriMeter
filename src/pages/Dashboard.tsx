import { useState } from "react";
import { useNavigate } from "react-router-dom";
import TeamCard from "@/components/TeamCard";

// Mock data
const mockTeams = [
  { id: "1", name: "Product Design", code: "PD2024" },
  { id: "2", name: "Engineering", code: "ENG001" },
  { id: "3", name: "Marketing", code: "MKT99" },
];

const Dashboard = () => {
  const navigate = useNavigate();
  const [teams] = useState(mockTeams);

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

        <div className="flex gap-3 mb-10">
          <button className="btn-primary">Create Team</button>
          <button className="btn-secondary">Join Team</button>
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
    </div>
  );
};

export default Dashboard;
