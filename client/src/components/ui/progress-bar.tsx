// components/ui/progress-bar.tsx - Yangi Progress Bar komponenti
interface ProgressBarProps {
  value: number;
  max?: number;
  className?: string;
}

export const ProgressBar = ({ value, max = 100, className = '' }: ProgressBarProps) => {
  const percentage = Math.min(100, Math.max(0, (value / max) * 100));
  
  return (
    <div className={`w-full bg-gray-200 rounded-full h-2 dark:bg-gray-700 ${className}`}>
      <div 
        className="h-2 rounded-full bg-gradient-to-r from-emerald-500 to-teal-500 transition-all duration-1000 ease-out"
        style={{ width: `${percentage}%` }}
      >
        <div className="h-full w-full animate-pulse opacity-30 bg-white rounded-full"></div>
      </div>
    </div>
  );
};