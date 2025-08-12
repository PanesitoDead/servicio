import { ArrowRight } from "lucide-react";

interface FeatureCardProps {
  title: string;
  description: string;
  icon: string;
  color: string;
  detail: string;
  detailIcon: string;
  onClick: () => void;
}

const colorClasses = {
  blue: 'bg-blue-100 text-blue-600',
  emerald: 'bg-emerald-100 text-emerald-600',
  purple: 'bg-purple-100 text-purple-600',
  amber: 'bg-amber-100 text-amber-600',
  rose: 'bg-rose-100 text-rose-600',
  indigo: 'bg-indigo-100 text-indigo-600',
};

export default function FeatureCard({ 
  title, 
  description, 
  icon, 
  color, 
  detail, 
  detailIcon, 
  onClick 
}: FeatureCardProps) {
  return (
    <div 
      className="bg-white rounded-xl shadow-sm border border-slate-200 p-6 hover:shadow-md transition-shadow cursor-pointer group"
      onClick={onClick}
      data-testid={`card-${title.toLowerCase().replace(/\s+/g, '-')}`}
    >
      <div className="flex items-center justify-between mb-4">
        <div className={`rounded-lg p-3 ${colorClasses[color as keyof typeof colorClasses]}`}>
          <span className="text-2xl">{icon}</span>
        </div>
        <ArrowRight className="text-slate-400 group-hover:text-slate-600 transition-colors" size={20} />
      </div>
      
      <h3 className="text-xl font-semibold text-slate-900 mb-2">{title}</h3>
      <p className="text-slate-600 mb-4 text-sm leading-relaxed">{description}</p>
      
      <div className="flex items-center text-sm text-slate-500">
        <span className="mr-2">{detailIcon}</span>
        <span>{detail}</span>
      </div>
    </div>
  );
}
