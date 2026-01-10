import { useNavigate } from "react-router-dom";

interface TeamCardProps {
  id: string;
  name: string;
  code: string;
}

const TeamCard = ({ id, name, code }: TeamCardProps) => {
  const navigate = useNavigate();

  return (
    <div 
      onClick={() => navigate(`/team/${id}`)}
      className="card-soft cursor-pointer hover:shadow-soft-lg transition-all duration-200 
                 hover:-translate-y-0.5 active:scale-[0.99]"
    >
      <h3 className="text-lg font-medium text-foreground mb-1">{name}</h3>
      <p className="text-sm text-muted-foreground font-mono">#{code}</p>
    </div>
  );
};

export default TeamCard;
