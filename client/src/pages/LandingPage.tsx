import {
  AlertCircle,
  ArrowRight,
  CheckCircle,
  Eye,
  MessageSquare, Shield, Sparkles,
  Star,
  Target,
  ThumbsUp,
  TrendingUp,
  Users,
  Zap,
} from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';
import { Button } from '../components/ui/button';
import { Card, CardContent } from '../components/ui/card';
import { GlobalProblemsSection } from '../components/ui/globalProblems/GlobalProblemsSection';

export default function LandingPage() {
  const { t } = useTranslation('landing');


  const features = [
    {
      icon: <AlertCircle className="h-8 w-8" />,
      title: t('features_section.features.0.title', 'Muammolarni bildirish'),
      description: t('features_section.features.0.description', 'Jamiyatdagi muammolarni tezkor va oson tarzda bildiring. Har qanday muammoni 3 daqiqada qo\'shing.'),
      gradient: "from-pink-500 to-rose-500",
      delay: "100"
    },
    {
      icon: <Users className="h-8 w-8" />,
      title: t('features_section.features.1.title', 'Jamoa bilan hamkorlik'),
      description: t('features_section.features.1.description', 'Muammolarni birgalikda muhokama qiling va yechim toping. Hamkorlik orqali kuchliroq yechimlar.'),
      gradient: "from-orange-500 to-amber-500",
      delay: "200"
    },
    {
      icon: <TrendingUp className="h-8 w-8" />,
      title: t('features_section.features.2.title', 'Taraqqiyotni kuzating'),
      description: t('features_section.features.2.description', 'Muammolarning hal qilinish jarayonini real vaqtda kuzating. Har bir qadamni ko\'ring.'),
      gradient: "from-purple-500 to-fuchsia-500",
      delay: "300"
    },
    {
      icon: <MessageSquare className="h-8 w-8" />,
      title: t('features_section.features.3.title', 'Izohlar va fikrlar'),
      description: t('features_section.features.3.description', 'O\'z fikrlaringizni bildiring va boshqalarni qo\'llab-quvvatlang. Faol muhokamalarda qatnashing.'),
      gradient: "from-pink-500 to-orange-500",
      delay: "400"
    },
    {
      icon: <Shield className="h-8 w-8" />,
      title: t('features_section.features.4.title', 'Xavfsizlik'),
      description: t('features_section.features.4.description', 'Ma\'lumotlaringiz himoyalangan va xavfsiz. Anonimlik imkoniyati bilan ishtirok eting.'),
      gradient: "from-rose-500 to-purple-500",
      delay: "500"
    },
    {
      icon: <CheckCircle className="h-8 w-8" />,
      title: t('features_section.features.5.title', 'Yechimlar bazasi'),
      description: t('features_section.features.5.description', 'Hal qilingan muammolar tajribasidan foydalaning. Tayyor yechimlar bilan vaqt tejang.'),
      gradient: "from-fuchsia-500 to-pink-500",
      delay: "600"
    }
  ];

  const stats = [
    { 
      value: t('stats_section.stats.0.value', '1,250+'), 
      label: t('stats_section.stats.0.label', 'Hal qilingan muammolar'), 
      gradient: "from-pink-600 to-rose-600",
    },
    { 
      value: t('stats_section.stats.1.value', '5,800+'), 
      label: t('stats_section.stats.1.label', 'Faol foydalanuvchilar'), 
      gradient: "from-orange-600 to-amber-600",
    },
    { 
      value: t('stats_section.stats.2.value', '75+'), 
      label: t('stats_section.stats.2.label', 'Hamkor tashkilotlar'), 
      gradient: "from-purple-600 to-fuchsia-600",
    },
    { 
      value: t('stats_section.stats.3.value', '98.5%'), 
      label: t('stats_section.stats.3.label', 'Mamnunlik darajasi'), 
      gradient: "from-rose-600 to-purple-600",
    }
  ];

  const successStories = [
    {
      id: 1,
      title: t('success_stories.stories.0.title', 'Ko\'cha yoritgichlari muammosi'),
      location: t('success_stories.stories.0.location', 'Yunusobod tumani'),
      solved: t('success_stories.stories.0.solved', '3 hafta ichida'),
      impact: t('success_stories.stories.0.impact', '10,000+ aholi foydalandi'),
      image: "💡",
      color: "from-yellow-500 to-amber-500"
    },
    {
      id: 2,
      title: t('success_stories.stories.1.title', 'Maktab ta\'mirlash loyihasi'),
      location: t('success_stories.stories.1.location', 'Mirzo Ulug\'bek tumani'),
      solved: t('success_stories.stories.1.solved', '2 oy ichida'),
      impact: t('success_stories.stories.1.impact', '500+ o\'quvchi foyda ko\'rdi'),
      image: "🏫",
      color: "from-blue-500 to-cyan-500"
    },
    {
      id: 3,
      title: t('success_stories.stories.2.title', 'Sog\'lomlashtirish zonasini'),
      location: t('success_stories.stories.2.location', 'Chilonzor tumani'),
      solved: t('success_stories.stories.2.solved', '1 oy ichida'),
      impact: t('success_stories.stories.2.impact', '15,000+ aholi sog\'lomlashtirildi'),
      image: "🌳",
      color: "from-green-500 to-emerald-500"
    }
  ];

  const howItWorks = [
    {
      step: "1",
      title: t('how_it_works.steps.0.title', 'Muammoni qo\'shing'),
      description: t('how_it_works.steps.0.description', 'O\'zingiz ko\'rgan muammoni tasvirlang va joylashuvni belgilang'),
      icon: <AlertCircle className="h-6 w-6" />
    },
    {
      step: "2",
      title: t('how_it_works.steps.1.title', 'Jamoani yig\'ing'),
      description: t('how_it_works.steps.1.description', 'Muammoga qiziqqan odamlarni yig\'ing va muhokama qiling'),
      icon: <Users className="h-6 w-6" />
    },
    {
      step: "3",
      title: t('how_it_works.steps.2.title', 'Yechimni toping'),
      description: t('how_it_works.steps.2.description', 'Birlashgan kuchlar bilan eng yaxshi yechimni ishlab chiqing'),
      icon: <Target className="h-6 w-6" />
    },
    {
      step: "4",
      title: t('how_it_works.steps.3.title', 'Natijani kuzating'),
      description: t('how_it_works.steps.3.description', 'Muammoning hal qilinish jarayonini real vaqtda kuzating'),
      icon: <Eye className="h-6 w-6" />
    }
  ];

  const stepColors = [
    {
      circle: 'from-pink-500 to-rose-500',
      line: 'border-pink-400',
      arrow: 'text-pink-500'
    },
    {
      circle: 'from-violet-500 to-indigo-500',
      line: 'border-violet-400',
      arrow: 'text-violet-500'
    },
    {
      circle: 'from-amber-500 to-orange-500',
      line: 'border-amber-400',
      arrow: 'text-amber-500'
    },
    {
      circle: 'from-green-500 to-emerald-500',   // 4-qadam: YASHIL
      line: 'border-green-400',
      arrow: 'text-green-500'
    }
  ];


  const testimonials = [
    {
      name: t('testimonials.0.name','Aziza Alimova'),
      role: t('testimonials.0.role', 'Mahalla faoli'),
      avatar: "👩‍💼",
      text: t('testimonials.0.text', 'ProblemSolutions yordamida mahallamizdagi ko\'cha yoritish muammosini hal qildik. Hamkorlikda ishlash ajoyib narsa!'),
      rating: 5
    },
    {
      name: "Javlon Ismoilov",
      role: t('testimonials.1.role', 'Talaba'),
      avatar: "👨‍🎓",
      text: t('testimonials.1.text', 'Bu platforma yosh avlodning o\'z jamiyati uchun qayg\'urishini ko\'rsatadi. Men ham o\'z hissamni qo\'shmoqchiman.'),
      rating: 5
    },
    {
      name: "Dilnoza Xolmatova",
      role: t('testimonials.2.role', 'Ishbilarmon ayol'),
      avatar: "👩‍💻",
      text: t('testimonials.2.text', 'Professional yondashuv va samarali yechimlar. Har bir muammo e\'tiborga olinadi va hal qilinadi.'),
      rating: 4
    }
  ];

  return (
    <div className="min-h-screen overflow-hidden">
      {/* Hero Section */}
      <section className="hero-section relative pt-28 pb-20 px-4 sm:px-6 lg:px-8 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-pink-50/30 via-orange-50/20 to-purple-50/30 dark:from-pink-950/10 dark:via-orange-950/5 dark:to-purple-950/20"></div>
        <div className="max-w-7xl mx-auto relative">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-8 z-10">
              <div className="inline-flex items-center gap-2 animate-pulse">
                <span className="px-4 py-2 rounded-full text-sm font-medium gradient-primary text-white shadow-lg shadow-primary/50 flex items-center gap-2 w-fit">
                  <Sparkles className="h-4 w-4" />
                  {t('hero.badge', 'Jamiyat uchun yangi yechim')}
                </span>
                <div className="flex -space-x-2">
                  <div className="w-8 h-8 rounded-full bg-gradient-to-r from-pink-500 to-rose-500 border-2 border-white"></div>
                  <div className="w-8 h-8 rounded-full bg-gradient-to-r from-orange-500 to-amber-500 border-2 border-white"></div>
                  <div className="w-8 h-8 rounded-full bg-gradient-to-r from-purple-500 to-fuchsia-500 border-2 border-white"></div>
                </div>
              </div>

              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight">
                {t('hero.title_1', 'Muammolarni birgalikda')}
                <span className="text-gradient block mt-2 animate-gradient">
                  {t('hero.title_2', 'hal qilaylik')}
                </span>
              </h1>

              <p className="text-lg text-muted-foreground max-w-xl leading-relaxed">
                <span className="font-semibold text-primary">ProblemSolutions</span> - {t('hero.description', 'bu jamiyat muammolarini aniqlash, muhokama qilish va hal qilish uchun zamonaviy platforma. Birgalikda yaxshi kelajak quramiz!')}
              </p>

              <div className="flex flex-col sm:flex-row gap-4 pt-4">
                <Link to="/register">
                  <Button size="lg" className="btn-primary gradient-primary text-white border-0 px-8 py-6 text-base shadow-xl shadow-primary/40 hover:shadow-2xl hover:scale-105 transition-all duration-300">
                    <span className="flex items-center gap-2">
                      <Zap className="h-5 w-5" />
                      {t('hero.cta_start', 'Hoziroq boshlash')}
                      <ArrowRight className="ml-2 h-5 w-5" />
                    </span>
                  </Button>
                </Link>
                <Link to="/issues">
                  <Button size="lg" className="btn-outline border-2 border-pink-400 px-8 py-6 text-base shadow-xl shadow-secondary/55 dark:shadow-teal-700/50 hover:gradient-secondary hover:scale-105 transition-transform duration-300">
                    <span className="flex items-center gap-2">
                      <Eye className="h-5 w-5" />
                      {t('hero.cta_view', 'Muammolarni ko\'rish')}
                    </span>
                  </Button>
                </Link>
              </div>

              {/* Trust indicators */}
              <div className="flex items-center gap-6 pt-8">
                <div className="flex items-center gap-2">
                  <div className="flex -space-x-3">
                    {[1, 2, 3, 4, 5].map((i) => (
                      <div key={i} className="w-8 h-8 rounded-full bg-gradient-to-r from-gray-300 to-gray-400 border-2 border-white"></div>
                    ))}
                  </div>
                  <span className="text-sm font-medium">{t('hero.participants', '5,800+ ishtirokchi')}</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="flex items-center gap-1">
                    {[1, 2, 3, 4, 5].map((i) => (
                      <Star key={i} className="h-4 w-4 fill-amber-500 text-amber-500" />
                    ))}
                  </div>
                  <span className="text-sm font-medium">{t('hero.rating', '4.9/5 reyting')}</span>
                </div>
              </div>
            </div>

            {/* Hero Card */}
            <div className="relative z-10">
              <div className="relative">
                <Card className="glass-effect border-2 border-primary/70 overflow-hidden shadow-2xl hover:shadow-3xl transition-shadow duration-500">
                  <CardContent className="p-8">
                    <div className="space-y-6">
                      <div className="inline-flex items-center justify-between p-4 border-2 rounded-lg bg-gradient-to-r from-pink-50 to-orange-50 border-primary/20 dark:from-neutral-300 dark:to-neutral-400 dark:border-gray/30 w-full">
                        <div className="flex items-center space-x-3">
                          <div className="w-3 h-3 rounded-full animate-pulse bg-gradient-to-r from-blue-500 to-purple-500"></div>
                          <span className="font-semibold text-gray-800 dark:text-gray-900">
                            {t('hero.demo_issue.title', 'Muammo #1234')}
                          </span>
                        </div>
                        <span className="badge-status gradient-primary text-white px-3 py-1 rounded-full text-sm font-medium">
                          {t('hero.demo_issue.status', 'Yangi')}
                        </span>
                      </div>

                      <div className="p-6 bg-gradient-to-br from-purple-50/50 to-pink-50/50 rounded-xl border border-purple-200/50 dark:from-purple-900/20 dark:to-pink-900/20">
                        <div className="flex items-center gap-3 mb-3">
                          <div className="w-10 h-10 rounded-full bg-gradient-to-r from-pink-500 to-rose-500 flex items-center justify-center text-white">
                            👤
                          </div>
                          <div>
                            <h3 className="font-bold text-lg text-gray-800 dark:text-white">
                              {t('hero.demo_issue.problem_title', 'Ko\'cha yoritish muammosi')}
                            </h3>
                            <p className="text-sm text-muted-foreground">
                              {t('hero.demo_issue.location', 'Yunusobod, 12-mavze')}
                            </p>
                          </div>
                        </div>
                        <p className="text-sm text-muted-foreground mb-4">
                          {t('hero.demo_issue.description', 'Mahalla ko\'chalarida yoritish tizimi ishlamayapti, bu esa aholi xavfsizligiga tahdid solmoqda. 2 haftadan beri hal qilinmagan.')}
                        </p>
                        <div className="flex items-center justify-between text-xs text-muted-foreground">
                          <div className="flex items-center gap-4">
                            <span className="flex items-center font-medium">
                              <Users className="h-3 w-3 mr-1 text-primary" />
                              <span className="font-bold">42</span> {t('hero.demo_issue.votes', 'ovoz')}
                            </span>
                            <span className="flex items-center font-medium">
                              <MessageSquare className="h-3 w-3 mr-1 text-secondary" />
                              <span className="font-bold">18</span> {t('hero.demo_issue.comments', 'izoh')}
                            </span>
                            <span className="flex items-center font-medium">
                              <ThumbsUp className="h-3 w-3 mr-1 text-green-500" />
                              <span className="font-bold">85%</span> {t('hero.demo_issue.support', 'qo\'llab-quvvatlash')}
                            </span>
                          </div>
                        </div>
                      </div>

                      <div className="grid grid-cols-3 gap-3">
                        <div className="stat-card p-4 bg-gradient-to-br from-pink-50 to-pink-100 rounded-lg text-center border border-pink-200 dark:from-pink-900/20 dark:to-pink-900/30">
                          <div className="text-2xl font-bold text-pink-600 dark:text-pink-400">24</div>
                          <div className="text-xs text-pink-600/70 dark:text-pink-400/70 mt-1 font-medium">
                            {t('hero.stats.active', 'Faol')}
                          </div>
                        </div>
                        <div className="stat-card p-4 bg-gradient-to-br from-orange-50 to-orange-100 rounded-lg text-center border border-orange-200 dark:from-orange-900/20 dark:to-orange-900/30">
                          <div className="text-2xl font-bold text-orange-600 dark:text-orange-400">156</div>
                          <div className="text-xs text-orange-600/70 dark:text-orange-400/70 mt-1 font-medium">
                            {t('hero.stats.resolved', 'Hal qilindi')}
                          </div>
                        </div>
                        <div className="stat-card p-4 bg-gradient-to-br from-purple-50 to-purple-100 rounded-lg text-center border border-purple-200 dark:from-purple-900/20 dark:to-purple-900/30">
                          <div className="text-2xl font-bold text-purple-600 dark:text-purple-400">892</div>
                          <div className="text-xs text-purple-600/70 dark:text-purple-400/70 mt-1 font-medium">
                            {t('hero.stats.total', 'Jami')}
                          </div>
                        </div>
                      </div>

                      <div className="pt-4 border-t border-gray-200 dark:border-gray-700">
                        <div className="flex items-center justify-between">
                          <span className="text-sm font-medium">
                            {t('hero.resolution_rate', 'Hal qilinish darajasi')}:
                          </span>
                          <div className="w-32 bg-gray-200 rounded-full h-2 dark:bg-gray-700">
                            <div className="bg-gradient-to-r from-green-500 to-emerald-500 h-2 rounded-full" style={{ width: '65%' }}></div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
                
                {/* Floating elements */}
                <div className="absolute -top-4 -right-4 w-16 h-16 rounded-full bg-gradient-to-r from-pink-500 to-rose-500 flex items-center justify-center text-white shadow-2xl animate-bounce">
                  🔥
                </div>
                <div className="absolute -bottom-4 -left-4 w-20 h-20 rounded-full bg-gradient-to-r from-purple-500 to-fuchsia-500 flex items-center justify-center text-white shadow-2xl animate-pulse">
                  🚀
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-pink-100/70 via-orange-50/50 to-purple-50/50 dark:from-pink-950/20 dark:via-orange-950/10 dark:to-purple-950/20">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div key={index} className="text-center group">
                <div className={`text-4xl font-bold bg-gradient-to-r ${stat.gradient} bg-clip-text text-transparent`}>
                  {stat.value}
                </div>
                <div className="text-sm text-muted-foreground mt-2 font-medium">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold mb-4">
              {t('features_section.title', 'Nima uchun ProblemHub?')}
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              {t('features_section.subtitle', 'Platformamiz jamiyat a\'zolariga muammolarni tez va samarali hal qilish imkonini beradi')}
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <Card 
                key={index} 
                className="feature-card border-2 hover:border-primary/50 hover:shadow-xl transition-all duration-500 hover:-translate-y-2 group cursor-pointer"
                style={{ animationDelay: `${feature.delay}ms` }}
              >
                <CardContent className="p-6">
                  <div className={`w-14 h-14 rounded-xl bg-gradient-to-br ${feature.gradient} flex items-center justify-center text-white mb-4 shadow-lg group-hover:scale-110 transition-transform duration-300`}>
                    {feature.icon}
                  </div>
                  <h3 className="text-xl font-bold mb-3 text-gray-800 dark:text-white">{feature.title}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed mb-4">{feature.description}</p>
                  <div className="flex items-center text-primary font-medium text-sm">
                    <span>{t('common.details', 'Batafsil')}</span>
                    <ArrowRight className="h-4 w-4 ml-2 group-hover:translate-x-1 transition-transform" />
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-900/70 dark:to-gray-800/50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold mb-4">
              {t('how_it_works.title')}
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              {t('how_it_works.subtitle')}
            </p>
          </div>

          {/* Colors */}
          { /* Har bir step ranglari */ }
          { /* Pastga qo'yiladi */ }
          { /* stepColors massivini tepada yarating */ }

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {howItWorks.map((step, index) => {
              const colors = stepColors[index];

              return (
                <div key={index} className="relative">
                  <Card className="border-2 hover:border-primary/70 hover:shadow-lg transition-all duration-300 h-full">
                    <CardContent className="p-6 text-center">

                      {/* Step raqami */}
                      <div
                        className={
                          `w-12 h-12 rounded-full bg-gradient-to-br ${colors.circle} 
                          flex items-center justify-center text-white text-xl font-bold mb-4 mx-auto`
                        }
                      >
                        {step.step}
                      </div>

                      {/* Icon uchun gradient halqa */}
                      <div
                        className={
                          `w-12 h-12 rounded-full bg-gradient-to-br ${colors.circle} 
                          opacity-90 flex items-center justify-center text-primary mb-4 mx-auto`
                        }
                      >
                        {step.icon}
                      </div>

                      <h3 className="text-lg font-bold mb-2 text-gray-800 dark:text-white">
                        {step.title}
                      </h3>
                      <p className="text-sm text-muted-foreground">{step.description}</p>
                    </CardContent>
                  </Card>

                  {/* O‘ngdagi chiziq + strelka */}
                  {index < howItWorks.length - 1 && (
                    <div className="hidden lg:flex items-center absolute top-1/2 right-0 transform translate-x-1/2 -translate-y-1/2">
                      <div className={`w-8 border-t-2 border-dashed ${colors.line}`}></div>
                      <ArrowRight className={`h-7 w-7 ml-2 ${colors.arrow}`} />
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Global Problems Section */}
      <GlobalProblemsSection />

      {/* Success Stories */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold mb-4">
              {t('success_stories.title', 'Erishgan Muvaffaqiyatlarimiz')}
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              {t('success_stories.subtitle', 'Birgalikda erishgan muvaffaqiyatlarimiz')}
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {successStories.map((story) => (
              <Card key={story.id} className="border-2 hover:shadow-xl transition-all duration-300 hover:-translate-y-2">
                <CardContent className="p-6">
                  <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${story.color} flex items-center justify-center text-3xl mb-4`}>
                    {story.image}
                  </div>
                  <h3 className="text-xl font-bold mb-2 text-gray-800 dark:text-white">{story.title}</h3>
                  <div className="space-y-3 mb-4">
                    <div className="flex items-center gap-2 text-sm text-muted-foreground">
                      <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                      </svg>
                      {story.location}
                    </div>
                    <div className="flex items-center gap-2 text-sm text-muted-foreground">
                      <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                      {t('success_stories.solved_label', 'Hal qilindi')}: {story.solved}
                    </div>
                  </div>
                  <div className="p-3 bg-gradient-to-r from-gray-50 to-gray-100 dark:from-gray-800 dark:to-gray-900 rounded-lg">
                    <div className="text-sm font-medium text-gray-600 dark:text-gray-300 mb-1">
                      {t('success_stories.result_label', 'Natija')}:
                    </div>
                    <div className="font-bold text-gray-800 dark:text-white">{story.impact}</div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-primary/5 via-secondary/5 to-accent/5">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold mb-4">
              {t('testimonials.title', 'Foydalanuvchilar fikrlari')}
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              {t('testimonials.subtitle', 'Platformamizdan foydalanayotgan insonlarning sharhlari')}
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <Card key={index} className="border-2 hover:shadow-lg transition-all duration-300">
                <CardContent className="p-6">
                  <div className="flex items-center gap-4 mb-4">
                    <div className="w-12 h-12 rounded-full bg-gradient-to-r from-primary to-secondary flex items-center justify-center text-xl text-white">
                      {testimonial.avatar}
                    </div>
                    <div>
                      <h4 className="font-bold text-gray-800 dark:text-white">{testimonial.name}</h4>
                      <p className="text-sm text-muted-foreground">{testimonial.role}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-1 mb-3">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star 
                        key={i} 
                        className={`h-4 w-4 ${i < testimonial.rating ? 'fill-amber-500 text-amber-500' : 'fill-gray-300 text-gray-300'}`} 
                      />
                    ))}
                  </div>
                  <p className="text-sm text-muted-foreground italic">"{testimonial.text}"</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <Card className="gradient-hero border-2 border-primary/30 overflow-hidden shadow-2xl relative">
            <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-secondary/10 to-accent/10"></div>
            <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-primary/20 to-transparent rounded-full -translate-y-16 translate-x-16"></div>
            <div className="absolute bottom-0 left-0 w-40 h-40 bg-gradient-to-tr from-secondary/20 to-transparent rounded-full translate-y-20 -translate-x-20"></div>
            
            <CardContent className="p-12 text-center relative z-10">
              <div className="text-6xl mb-6 animate-bounce">🚀</div>
              <h2 className="text-3xl sm:text-4xl font-bold mb-4">
                {t('final_cta.title', 'Bugun jamiyatingizga yordam bering')}
              </h2>
              <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto">
                {t('final_cta.description', 'Bir necha daqiqada ro\'yxatdan o\'ting va muammolarni hal qilishga hissa qo\'shing. Kelajakni birgalikda quramiz!')}
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link to="/register">
                  <Button size="lg" className="btn-primary gradient-primary text-white border-0 px-8 py-6 text-base shadow-xl shadow-primary/40 hover:shadow-2xl hover:scale-105 transition-all">
                    <span className="flex items-center gap-2">
                      <Sparkles className="h-5 w-5" />
                      {t('final_cta.free_register', 'Bepul ro\'yxatdan o\'tish')}
                      <ArrowRight className="ml-2 h-5 w-5" />
                    </span>
                  </Button>
                </Link>
                <Link to="/about">
                  <Button size="lg" variant="outline" className="px-8 py-6 text-base border-2 hover:border-primary/50 hover:bg-primary/5 transition-all">
                    {t('final_cta.about_platform', 'Platforma haqida')}
                  </Button>
                </Link>
              </div>
              <p className="text-sm text-muted-foreground mt-6">
                {t('final_cta.note', 'Hech qanday karta ma\'lumotlari talab qilinmaydi. 100% bepul.')}
              </p>
            </CardContent>
          </Card>
        </div>
      </section>

    {/* Footer Banner */}
    <div className="py-8 px-4 sm:px-6 lg:px-8 bg-gradient-to-r from-primary to-secondary">
      <div className="max-w-7xl mx-auto text-center">
        <p className="text-white font-medium">
          <span className="font-bold">
            {t('footer_banner.join_now')}
          </span> 
          {t('footer_banner.solved_count')}
          <span className="ml-2 inline-block animate-pulse">👉</span>
        </p>
      </div>
    </div>
    </div>
  );
} 