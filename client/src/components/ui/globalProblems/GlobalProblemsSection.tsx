// GlobalProblemsSection.tsx
import { Card, CardContent } from '@/components/ui/card';
import { GlobalProblemCard } from './GlobalProblemCard';
import { Thermometer, Users, Shield, DollarSign, Heart, Globe } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { ReactElement } from 'react';

// Interfeyslar
interface ProblemStat {
  label: string;
  value: string;
}

interface GlobalProblem {
  title: string;
  description: string;
  category: string;
  severity: number;
  impact: string;
  stats: ProblemStat[];
}

interface GlobalProblemUI extends GlobalProblem {
  icon: ReactElement;
  color: string;
}

export const GlobalProblemsSection = () => {
  const { t } = useTranslation("globalProblemsSection");

  const icons: ReactElement[] = [
    <Thermometer className="h-7 w-7" key="thermometer" />,
    <Heart className="h-7 w-7" key="heart" />,
    <DollarSign className="h-7 w-7" key="dollar" />,
    <Shield className="h-7 w-7" key="shield" />,
    <Globe className="h-7 w-7" key="globe" />,
    <Users className="h-7 w-7" key="users" />,
  ];

  const colors = [
    "from-emerald-500 to-teal-500",
    "from-red-500 to-rose-500",
    "from-amber-500 to-orange-500",
    "from-blue-500 to-indigo-500",
    "from-green-500 to-emerald-500",
    "from-purple-500 to-pink-500",
  ];

  // Type-safe object fetch
  const problems = t("problems", { returnObjects: true }) as GlobalProblem[];

  const globalProblems: GlobalProblemUI[] = problems.map((item: GlobalProblem, index: number) => ({
    icon: icons[index],
    title: item.title,
    description: item.description,
    category: item.category,
    severity: item.severity,
    color: colors[index],
    impact: item.impact,
    stats: item.stats,
  }));

  // CTA interfeysi
  interface CTA {
    title: string;
    description: string;
    addProblem: string;
    contribute: string;
  }

  const cta = t("cta", { returnObjects: true }) as CTA;

  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-slate-50/50 via-gray-50/50 to-zinc-50/50 dark:from-slate-900/50 dark:via-gray-900/50 dark:to-zinc-900/50">
      <div className="max-w-7xl mx-auto">

        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold mb-4">
            {t("title")}
            <span className="block text-lg text-muted-foreground mt-2">
              {t("subtitle")}
            </span>
          </h2>

          <p className="text-base sm:text-lg text-muted-foreground max-w-3xl mx-auto">
            {t("description")}
          </p>
        </div>

        {/* Cards */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {globalProblems.map((problem, index) => (
            <GlobalProblemCard 
              key={index}
              icon={problem.icon}
              title={problem.title}
              description={problem.description}
              category={problem.category}
              severity={problem.severity}
              color={problem.color}
              impact={problem.impact}
              stats={problem.stats}
            />
          ))}
        </div>

        {/* CTA */}
        <div className="mt-16 max-w-4xl mx-auto">
          <Card className="gradient-hero border-2 border-primary/30 overflow-hidden shadow-2xl relative">
            <CardContent className="p-12 text-center relative z-10">

              <h2 className="text-3xl sm:text-4xl font-bold mb-4">
                {cta.title}
              </h2>

              <p className="text-base sm:text-lg text-muted-foreground mb-8 max-w-2xl mx-auto">
                {cta.description}
              </p>

              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <button className="btn-primary gradient-primary text-white rounded-lg border-0 px-8 py-4 text-base shadow-xl shadow-slate-500/40 dark:shadow-slate-950/50 hover:shadow-2xl transition-shadow">
                  {cta.addProblem}
                </button>

                <button className="px-8 py-4 text-base border-2 border-rose-200/85 dark:border-gray-800/90 bg-rose-300/35 rounded-lg dark:bg-gray-800/70 hover:bg-primary/5 shadow-xl shadow-primary/30 hover:shadow-2xl dark:shadow-slate-950/50 transition-shadow">
                  {cta.contribute}
                </button>
              </div>

            </CardContent>
          </Card>
        </div>

      </div>
    </section>
  );
};