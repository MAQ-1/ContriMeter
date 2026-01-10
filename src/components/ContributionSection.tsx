import CircularProgress from "./CircularProgress";

interface Member {
  id: string;
  name: string;
  tasksCompleted: number;
  timeSpent: number; // in minutes
}

const mockMembers: Member[] = [
  { id: "1", name: "Alex Chen", tasksCompleted: 8, timeSpent: 245 },
  { id: "2", name: "Sarah Kim", tasksCompleted: 6, timeSpent: 180 },
  { id: "3", name: "Mike Johnson", tasksCompleted: 5, timeSpent: 150 },
  { id: "4", name: "Emily Davis", tasksCompleted: 3, timeSpent: 90 },
];

const ContributionSection = () => {
  // Calculate scores: Score = (Tasks × 10) + Time (minutes)
  const membersWithScores = mockMembers.map(member => ({
    ...member,
    score: (member.tasksCompleted * 10) + member.timeSpent,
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
                <h3 className="font-medium text-foreground truncate">{member.name}</h3>
                <div className="flex flex-wrap gap-x-4 gap-y-1 mt-1">
                  <span className="text-sm text-muted-foreground">
                    {member.tasksCompleted} tasks
                  </span>
                  <span className="text-sm text-muted-foreground">
                    {Math.floor(member.timeSpent / 60)}h {member.timeSpent % 60}m
                  </span>
                </div>
              </div>
              
              <div className="text-right">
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
