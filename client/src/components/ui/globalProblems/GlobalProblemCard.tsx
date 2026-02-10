import { ReactNode } from 'react';
import { useTranslation } from "react-i18next";
import { Card, CardContent } from '@/components/ui/card';

interface GlobalProblemCardProps {
  icon: ReactNode;
  title: string;
  description: string;
  category: string;
  severity: number;
  color: string;
  impact: string;
  stats: {
    label: string;
    value: string;
  }[];
}

export const GlobalProblemCard = ({
  icon,
  title,
  description,
  category,
  severity,
  color,
  impact,
  stats
}: GlobalProblemCardProps) => {

  const { t } = useTranslation("globalProblems");

  const getSeverityColor = (level: number) => {
    if (level >= 80) return 'bg-red-500';
    if (level >= 60) return 'bg-orange-500';
    if (level >= 40) return 'bg-yellow-500';
    return 'bg-blue-500';
  };

  return (
    <Card className="group relative overflow-hidden h-full border-2 hover:shadow-2xl transition-all duration-500 hover:-translate-y-2 transform">
      <div className={`absolute inset-0 opacity-5 group-hover:opacity-10 transition-opacity duration-500 bg-${color}-500`}></div>

      <CardContent className="p-6 relative z-10">
        
        <div className="flex justify-between items-start mb-4">
          <div className={`w-14 h-14 rounded-xl bg-gradient-to-br ${color} flex items-center justify-center text-white shadow-lg`}>
            {icon}
          </div>

          <span className={`px-3 py-1 rounded-full text-xs font-bold ${color.replace('from-', 'bg-').replace('to-', '/20')} ${color.replace('from-', 'text-').replace('to-', '600')}`}>
            {category}
          </span>
        </div>

        <h3 className="text-xl font-bold mb-2 text-gray-800 dark:text-white">{title}</h3>
        <p className="text-sm text-muted-foreground leading-relaxed mb-6">{description}</p>

        <div className="space-y-4">
          
          <div>
            <div className="flex justify-between text-sm mb-1">
              <span className="font-medium">{t("severity.label")}</span>
              <span className="font-bold">{severity}%</span>
            </div>

            <div className="w-full bg-gray-200 rounded-full h-2 dark:bg-gray-700">
              <div 
                className={`h-2 rounded-full ${getSeverityColor(severity)}`} 
                style={{ width: `${severity}%` }}
              />
            </div>
          </div>

          <div>
            <p className="text-sm font-medium mb-2">{t("impact.label")}</p>
            <p className={`text-sm font-bold ${color.replace('from-', 'text-').replace('to-', '600')}`}>
              {impact}
            </p>
          </div>

          <div className="grid grid-cols-2 gap-2 pt-4 border-t border-gray-200 dark:border-gray-700">
            {stats.map((stat, index) => (
              <div key={index} className="text-center">
                <div className="text-lg font-bold text-gray-800 dark:text-white">{stat.value}</div>
                <div className="text-xs text-muted-foreground">{stat.label}</div>
              </div>
            ))}
          </div>

        </div>
      </CardContent>
    </Card>
  );
};
