import CircularProgress from "./CircularProgress";
import StatusBadge, { calculateStatus } from "./StatusBadge";
import LastActiveIndicator from "./LastActiveIndicator";

interface Member {
  id: string;
  name: string;
  tasksCompleted: number;
  timeSpent: number; // in minutes
  lastActiveMinutes: number;
}

const mockMembers: Member[] = [
  { id: "1", name: "Alex Chen", tasksCompleted: 8, timeSpent: 245, lastActiveMinutes: 5 },
  { id: "2", name: "Sarah Kim", tasksCompleted: 6, timeSpent: 180, lastActiveMinutes: 12 },
  { id: "3", name: "Mike Johnson", tasksCompleted: 5, timeSpent: 150, lastActiveMinutes: 45 },
  { id: "4", name: "Emily Davis", tasksCompleted: 3, timeSpent: 90, lastActiveMinutes: 120 },
];

const ContributionSection = () => {
  // Calculate scores: Score = (Tasks × 10) + Time (minutes)
  const membersWithScores = mockMembers.map(member => ({
    ...member,
    score: (member.tasksCompleted * 10) + member.timeSpent,
    status: calculateStatus(member.tasksCompleted, member.timeSpent, member.lastActiveMinutes),
  }));

  const maxScore = Math.max(...membersWithScores.map(m => m.score));

  return (
    <div className="card-soft">
      <h2 className="text-lg font-semibold text-foreground mb-6">Contributions</h2>
      
      <div className="space-y-4">
        {membersWithScores.map((member, index) => {
          const percentage = maxScore > 0 ? (member.score / maxScore) * 100 : 0;
          
          return (
            <div 
              key={member.id}
              className="flex items-center gap-5 p-4 bg-background rounded-lg animate-slide-up"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <CircularProgress percentage={percentage} size={64} strokeWidth={5} />
              
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 mb-0.5">
                  <h3 className="font-medium text-foreground truncate">{member.name}</h3>
                  <StatusBadge status={member.status} />
                </div>
                <div className="flex flex-wrap gap-x-4 gap-y-1">
                  <span className="text-sm text-muted-foreground">
                    {member.tasksCompleted} tasks
                  </span>
                  <span className="text-sm text-muted-foreground">
                    {Math.floor(member.timeSpent / 60)}h {member.timeSpent % 60}m
                  </span>
                </div>
                <LastActiveIndicator minutes={member.lastActiveMinutes} className="mt-1" />
              </div>
              
              <div className="text-right flex-shrink-0">
                <p className="text-lg font-semibold text-foreground">{member.score}</p>
                <p className="text-xs text-muted-foreground">score</p>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default ContributionSection;
