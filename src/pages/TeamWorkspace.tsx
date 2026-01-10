import { useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import TaskSection from "@/components/TaskSection";
import TimerSection from "@/components/TimerSection";
import ContributionSection from "@/components/ContributionSection";

interface Task {
  id: string;
  name: string;
  assignee: string;
  status: "pending" | "done";
}

// Mock team data
const teamNames: Record<string, string> = {
  "1": "Product Design",
  "2": "Engineering",
  "3": "Marketing",
};

const TeamWorkspace = () => {
  const navigate = useNavigate();
  const { teamId } = useParams();
  const [selectedTask, setSelectedTask] = useState<Task | null>(null);

  const teamName = teamNames[teamId || ""] || "Team Workspace";

  return (
    <div className="min-h-screen bg-background px-6 py-12">
      <div className="max-w-5xl mx-auto animate-fade-in">
        <button 
          onClick={() => navigate("/dashboard")}
          className="text-muted-foreground hover:text-foreground transition-colors mb-8 text-sm"
        >
          ← Back to teams
        </button>

        <h1 className="text-3xl font-semibold text-foreground mb-10">{teamName}</h1>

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
    </div>
  );
};

export default TeamWorkspace;
