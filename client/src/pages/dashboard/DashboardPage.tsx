// src/pages/dashboard/DashboardPage.tsx
import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Card, CardContent } from '../../components/ui/card';
import { Button } from '../../components/ui/button';
import { 
  AlertCircle, 
  TrendingUp, 
  Users, 
  CheckCircle,
  Sparkles,
  ArrowRight,
  Target,
  MessageSquare,
  Calendar,
  MapPin,
  Award,
  Bell
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { supabase } from '../../lib/supabase';

interface Issue {
  id: string;
  title: string;
  description: string;
  status: 'pending' | 'in_progress' | 'resolved' | 'rejected';
  created_at: string;
  location: string;
}

export default function DashboardPage() {
  const { user, profile } = useAuth();
  const [stats, setStats] = useState({
    activeIssues: 0,
    resolvedIssues: 0,
    contributions: 0,
    upvotes: 0
  });
  const [recentIssues, setRecentIssues] = useState<Issue[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const fetchDashboardData = async () => {
    try {
      // Fetch user's contributions
      const { data: issuesData, error: issuesError } = await supabase
        .from('issues')
        .select('*')
        .eq('user_id', user?.id)
        .order('created_at', { ascending: false })
        .limit(5);

      if (!issuesError && issuesData) {
        setRecentIssues(issuesData);
        
        // Calculate stats
        const active = issuesData.filter(issue => 
          issue.status === 'pending' || issue.status === 'in_progress'
        ).length;
        
        const resolved = issuesData.filter(issue => 
          issue.status === 'resolved'
        ).length;

        setStats({
          activeIssues: active,
          resolvedIssues: resolved,
          contributions: issuesData.length,
          upvotes: 0 // You can add logic to calculate upvotes
        });
      }

      // Fetch user's upvotes/comments
      const { count: upvotesCount, error: upvotesError } = await supabase
        .from('issue_upvotes')
        .select('*', { count: 'exact', head: true })
        .eq('user_id', user?.id);

      if (!upvotesError && upvotesCount !== null) {
        setStats(prev => ({ ...prev, upvotes: upvotesCount }));
      }

    } catch (error) {
      console.error('Error fetching dashboard data:', error);
    } finally {
      setLoading(false);
    }
  };

  const getStatusColor = (status: string) => {
    switch(status) {
      case 'pending': return 'text-amber-600 bg-amber-50 border-amber-200';
      case 'in_progress': return 'text-blue-600 bg-blue-50 border-blue-200';
      case 'resolved': return 'text-green-600 bg-green-50 border-green-200';
      case 'rejected': return 'text-red-600 bg-red-50 border-red-200';
      default: return 'text-gray-600 bg-gray-50 border-gray-200';
    }
  };

  const getStatusText = (status: string) => {
    switch(status) {
      case 'pending': return 'Kutilmoqda';
      case 'in_progress': return 'Jarayonda';
      case 'resolved': return 'Hal qilindi';
      case 'rejected': return 'Rad etildi';
      default: return status;
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen pt-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-gray-50/50 to-gray-100/50">
      <div className="max-w-7xl mx-auto">
        {/* Welcome Header */}
        <div className="mb-10">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="flex items-center gap-4">
              <div className="relative">
                <div className="w-16 h-16 rounded-2xl bg-gradient-to-r from-pink-500 to-purple-500 flex items-center justify-center text-white text-xl font-bold">
                  {profile?.full_name?.[0]?.toUpperCase() || user?.email?.[0]?.toUpperCase() || 'U'}
                </div>
                <div className="absolute -top-1 -right-1 w-6 h-6 rounded-full bg-gradient-to-r from-green-500 to-emerald-500 flex items-center justify-center">
                  <Sparkles className="h-3 w-3 text-white" />
                </div>
              </div>
              <div>
                <h1 className="text-3xl sm:text-4xl font-bold">
                  Salom,{' '}
                  <span className="bg-gradient-to-r from-pink-600 to-purple-600 bg-clip-text text-transparent">
                    {profile?.full_name?.split(' ')[0] || 'Foydalanuvchi'}!
                  </span>
                </h1>
                <p className="text-muted-foreground mt-1 flex items-center gap-2">
                  <span className="text-primary font-medium">{user?.email}</span>
                  <span className="px-2 py-1 text-xs rounded-full bg-primary/10 text-primary">
                    {profile?.role === 'admin' ? 'Admin' : 'Foydalanuvchi'}
                  </span>
                </p>
              </div>
            </div>
            
            <div className="flex flex-wrap gap-3">
              <Link to="/issues/new">
                <Button className="gradient-primary text-white shadow-lg">
                  <span className="flex items-center gap-2">
                    <AlertCircle className="h-4 w-4" />
                    Yangi muammo
                  </span>
                </Button>
              </Link>
              <Link to="/profile">
                <Button variant="outline">
                  <span className="flex items-center gap-2">
                    Profilni sozlash
                    <ArrowRight className="h-4 w-4" />
                  </span>
                </Button>
              </Link>
            </div>
          </div>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
          {[
            {
              title: 'Faol Muammolar',
              value: stats.activeIssues,
              icon: <Target className="h-5 w-5" />,
              color: 'from-pink-500 to-rose-500',
              change: '+2',
              description: 'Jarayonda'
            },
            {
              title: 'Hal Qilinganlar',
              value: stats.resolvedIssues,
              icon: <CheckCircle className="h-5 w-5" />,
              color: 'from-green-500 to-emerald-500',
              change: '+5',
              description: 'Bu oy'
            },
            {
              title: 'Hissalaringiz',
              value: stats.contributions,
              icon: <TrendingUp className="h-5 w-5" />,
              color: 'from-blue-500 to-cyan-500',
              change: '+12%',
              description: 'Umumiy'
            },
            {
              title: 'Ovozlar',
              value: stats.upvotes,
              icon: <Users className="h-5 w-5" />,
              color: 'from-purple-500 to-fuchsia-500',
              change: '+8',
              description: 'Olgan ovozlar'
            }
          ].map((stat, index) => (
            <Card key={index} className="border-2 hover:shadow-xl hover:-translate-y-1 transition-all duration-300">
              <CardContent className="p-6">
                <div className="flex items-center justify-between mb-4">
                  <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${stat.color} flex items-center justify-center`}>
                    <div className="text-white">
                      {stat.icon}
                    </div>
                  </div>
                  <span className="text-xs font-medium px-2 py-1 rounded-full bg-gradient-to-r from-green-50 to-emerald-50 text-green-600">
                    {stat.change}
                  </span>
                </div>
                <p className="text-2xl font-bold mb-1">{stat.value}</p>
                <p className="text-sm text-muted-foreground">{stat.title}</p>
                <p className="text-xs text-gray-500 mt-1">{stat.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Main Content Grid */}
        <div className="grid lg:grid-cols-3 gap-8">
          {/* Left Column - Quick Actions & Recent Issues */}
          <div className="lg:col-span-2 space-y-8">
            {/* Quick Actions */}
            <Card className="border-2 border-primary/20">
              <CardContent className="p-8">
                <div className="flex items-center justify-between mb-6">
                  <h2 className="text-2xl font-bold">Tezkor Amallar</h2>
                  <Sparkles className="h-6 w-6 text-amber-500" />
                </div>
                
                <div className="grid sm:grid-cols-2 gap-4">
                  {[
                    {
                      title: 'Muammo Qo\'shish',
                      description: 'Yangi muammo qo\'shing',
                      icon: <AlertCircle className="h-5 w-5" />,
                      color: 'from-pink-500 to-rose-500',
                      link: '/issues/new'
                    },
                    {
                      title: 'Muammolarni Ko\'rish',
                      description: 'Barcha muammolar ro\'yxati',
                      icon: <MessageSquare className="h-5 w-5" />,
                      color: 'from-blue-500 to-cyan-500',
                      link: '/issues'
                    },
                    {
                      title: 'Profilni Yangilash',
                      description: 'Ma\'lumotlaringizni yangilang',
                      icon: <Award className="h-5 w-5" />,
                      color: 'from-purple-500 to-fuchsia-500',
                      link: '/profile'
                    },
                    {
                      title: 'Statistikani Ko\'rish',
                      description: 'Faolligingizni kuzating',
                      icon: <TrendingUp className="h-5 w-5" />,
                      color: 'from-green-500 to-emerald-500',
                      link: '/analytics'
                    }
                  ].map((action, index) => (
                    <Link key={index} to={action.link}>
                      <div className="group p-4 border-2 border-gray-200 rounded-xl hover:border-primary/50 hover:shadow-lg transition-all duration-300 cursor-pointer">
                        <div className="flex items-center gap-4">
                          <div className={`w-12 h-12 rounded-lg bg-gradient-to-br ${action.color} flex items-center justify-center group-hover:scale-110 transition-transform`}>
                            <div className="text-white">
                              {action.icon}
                            </div>
                          </div>
                          <div className="flex-1">
                            <h3 className="font-semibold text-gray-800 group-hover:text-primary transition-colors">
                              {action.title}
                            </h3>
                            <p className="text-sm text-muted-foreground">{action.description}</p>
                          </div>
                          <ArrowRight className="h-5 w-5 text-gray-400 group-hover:text-primary group-hover:translate-x-1 transition-all" />
                        </div>
                      </div>
                    </Link>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Recent Issues */}
            <Card>
              <CardContent className="p-8">
                <div className="flex items-center justify-between mb-6">
                  <h2 className="text-2xl font-bold">So'nggi Muammolar</h2>
                  <Link to="/issues" className="text-primary hover:underline text-sm font-medium">
                    Barchasini ko'rish
                  </Link>
                </div>
                
                {recentIssues.length > 0 ? (
                  <div className="space-y-4">
                    {recentIssues.map((issue) => (
                      <div key={issue.id} className="p-4 border-2 rounded-xl hover:shadow-md transition-shadow">
                        <div className="flex items-start justify-between mb-3">
                          <h3 className="font-semibold text-gray-800">{issue.title}</h3>
                          <span className={`px-3 py-1 rounded-full text-xs font-medium border ${getStatusColor(issue.status)}`}>
                            {getStatusText(issue.status)}
                          </span>
                        </div>
                        <p className="text-sm text-muted-foreground mb-3 line-clamp-2">
                          {issue.description}
                        </p>
                        <div className="flex items-center justify-between text-sm">
                          <div className="flex items-center gap-4">
                            <span className="flex items-center gap-1 text-gray-600">
                              <MapPin className="h-4 w-4" />
                              {issue.location}
                            </span>
                            <span className="flex items-center gap-1 text-gray-600">
                              <Calendar className="h-4 w-4" />
                              {new Date(issue.created_at).toLocaleDateString()}
                            </span>
                          </div>
                          <Link 
                            to={`/issues/${issue.id}`}
                            className="text-primary hover:underline font-medium"
                          >
                            Ko'rish →
                          </Link>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="text-center py-12">
                    <div className="w-16 h-16 rounded-full bg-gradient-to-r from-gray-200 to-gray-300 flex items-center justify-center mx-auto mb-4">
                      <AlertCircle className="h-8 w-8 text-gray-400" />
                    </div>
                    <h3 className="text-lg font-semibold mb-2">Hozircha muammo yo'q</h3>
                    <p className="text-muted-foreground mb-6">
                      Birinchi muammongizni qo'shishni boshlang
                    </p>
                    <Link to="/issues/new">
                      <Button className="gradient-primary text-white">
                        Muammo qo'shish
                      </Button>
                    </Link>
                  </div>
                )}
              </CardContent>
            </Card>
          </div>

          {/* Right Column - Profile & Notifications */}
          <div className="space-y-8">
            {/* Profile Card */}
            <Card className="border-2 border-gray-200">
              <CardContent className="p-6">
                <div className="text-center mb-6">
                  <div className="w-20 h-20 rounded-full bg-gradient-to-r from-pink-500 to-purple-500 flex items-center justify-center mx-auto mb-4 text-white text-2xl font-bold">
                    {profile?.full_name?.[0]?.toUpperCase() || 'U'}
                  </div>
                  <h3 className="text-xl font-bold">{profile?.full_name || 'Foydalanuvchi'}</h3>
                  <p className="text-muted-foreground">{user?.email}</p>
                  <div className="mt-2">
                    <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-primary/10 text-primary text-sm">
                      <Award className="h-3 w-3" />
                      {profile?.role === 'admin' ? 'Admin' : 'Faol foydalanuvchi'}
                    </span>
                  </div>
                </div>

                <div className="space-y-3">
                  {[
                    { label: 'Telefon', value: profile?.phone || 'Qo\'shilmagan', icon: '📱' },
                    { label: 'Manzil', value: profile?.location || 'Qo\'shilmagan', icon: '📍' },
                    { label: 'A\'zo bo\'lgan sana', value: new Date(profile?.created_at || Date.now()).toLocaleDateString(), icon: '📅' }
                  ].map((item, index) => (
                    <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                      <div className="flex items-center gap-3">
                        <span className="text-lg">{item.icon}</span>
                        <span className="text-sm text-gray-600">{item.label}</span>
                      </div>
                      <span className="font-medium text-gray-800">{item.value}</span>
                    </div>
                  ))}
                </div>

                <div className="mt-6">
                  <Link to="/profile">
                    <Button variant="outline" className="w-full">
                      Profilni tahrirlash
                    </Button>
                  </Link>
                </div>
              </CardContent>
            </Card>

            {/* Notifications */}
            <Card>
              <CardContent className="p-6">
                <div className="flex items-center justify-between mb-6">
                  <h3 className="font-bold text-lg flex items-center gap-2">
                    <Bell className="h-5 w-5" />
                    Bildirishnomalar
                  </h3>
                  <span className="w-2 h-2 rounded-full bg-red-500"></span>
                </div>

                <div className="space-y-4">
                  {[
                    { text: 'Yangi muammo qo\'shish uchun eslatma', time: '2 soat oldin' },
                    { text: 'Sizning muammoingizga 5 ta yangi izoh', time: 'Kecha' },
                    { text: 'Muammo muvaffaqiyatli hal qilindi!', time: '3 kun oldin' }
                  ].map((notification, index) => (
                    <div key={index} className="p-3 bg-gradient-to-r from-gray-50 to-gray-100 rounded-lg">
                      <p className="text-sm font-medium text-gray-800">{notification.text}</p>
                      <p className="text-xs text-gray-500 mt-1">{notification.time}</p>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Quick Tips */}
            <Card className="bg-gradient-to-br from-primary/5 to-secondary/5 border-0">
              <CardContent className="p-6">
                <h3 className="font-bold text-lg mb-4 flex items-center gap-2">
                  <Sparkles className="h-5 w-5 text-amber-500" />
                  Foydali Maslahatlar
                </h3>
                <ul className="space-y-3">
                  {[
                    'Muammoni aniq tasvirlab bering',
                    'Joylashuvni to\'g\'ri belgilang',
                    'Rasimlar qo\'shing (agar mavjud bo\'lsa)',
                    'Boshqa muammolarga komment qoldiring'
                  ].map((tip, index) => (
                    <li key={index} className="flex items-start gap-2">
                      <div className="w-6 h-6 rounded-full bg-gradient-to-r from-primary to-secondary flex items-center justify-center flex-shrink-0 mt-0.5">
                        <span className="text-white text-xs font-bold">{index + 1}</span>
                      </div>
                      <span className="text-sm text-gray-700">{tip}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}