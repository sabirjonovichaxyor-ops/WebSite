import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { supabase } from '@/lib/supabase';
import { useAuth } from '@/context/AuthContext';
import { Users, AlertCircle, CheckCircle, Clock } from 'lucide-react';

export default function AdminDashboard() {
  const [stats, setStats] = useState({
    totalIssues: 0,
    newIssues: 0,
    inProgress: 0,
    resolved: 0,
    totalUsers: 0,
  });
  const [loading, setLoading] = useState(true);
  const { profile } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    if (profile && profile.role !== 'admin' && profile.role !== 'moderator') {
      navigate('/');
      return;
    }
    fetchStats();
  }, [profile, navigate]);

  const fetchStats = async () => {
    const [issuesResult, newResult, inProgressResult, resolvedResult, usersResult] = await Promise.all([
      supabase.from('issues').select('id', { count: 'exact', head: true }),
      supabase.from('issues').select('id', { count: 'exact', head: true }).eq('status', 'new'),
      supabase.from('issues').select('id', { count: 'exact', head: true }).eq('status', 'in_progress'),
      supabase.from('issues').select('id', { count: 'exact', head: true }).eq('status', 'resolved'),
      supabase.from('profiles').select('id', { count: 'exact', head: true }),
    ]);

    setStats({
      totalIssues: issuesResult.count || 0,
      newIssues: newResult.count || 0,
      inProgress: inProgressResult.count || 0,
      resolved: resolvedResult.count || 0,
      totalUsers: usersResult.count || 0,
    });
    setLoading(false);
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen pt-24 pb-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="mb-8">
          <h1 className="text-3xl sm:text-4xl font-bold">Admin Dashboard</h1>
          <p className="text-muted-foreground mt-2">Tizim statistikasi va boshqaruv</p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Jami Muammolar</CardTitle>
              <AlertCircle className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stats.totalIssues}</div>
              <p className="text-xs text-muted-foreground">Barcha vaqt davomida</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Yangi</CardTitle>
              <Clock className="h-4 w-4 text-blue-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stats.newIssues}</div>
              <p className="text-xs text-muted-foreground">Ko'rib chiqilmagan</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Jarayonda</CardTitle>
              <Clock className="h-4 w-4 text-yellow-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stats.inProgress}</div>
              <p className="text-xs text-muted-foreground">Hal qilinmoqda</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Hal qilindi</CardTitle>
              <CheckCircle className="h-4 w-4 text-green-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stats.resolved}</div>
              <p className="text-xs text-muted-foreground">Yakunlangan</p>
            </CardContent>
          </Card>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Users className="h-5 w-5" />
                Foydalanuvchilar
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold mb-2">{stats.totalUsers}</div>
              <p className="text-sm text-muted-foreground">
                Ro'yxatdan o'tgan foydalanuvchilar soni
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Tezkor harakatlar</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
              <button
                onClick={() => navigate('/issues')}
                className="w-full text-left px-4 py-2 rounded-lg hover:bg-accent transition-colors"
              >
                Barcha muammolarni ko'rish
              </button>
              <button
                onClick={() => navigate('/issues?status=new')}
                className="w-full text-left px-4 py-2 rounded-lg hover:bg-accent transition-colors"
              >
                Yangi muammolarni ko'rib chiqish
              </button>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
