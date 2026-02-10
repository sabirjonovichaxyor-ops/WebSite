import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Card, CardContent } from '../../components/ui/card';
import { Button } from '../../components/ui/button';
import { supabase } from '../../lib/supabase';
import { MessageSquare, ThumbsUp, MapPin, Calendar, Plus } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';

interface Issue {
  id: string;
  title: string;
  description: string;
  category: string;
  status: string;
  priority: string;
  location: string;
  votes_count: number;
  comments_count: number;
  created_at: string;
  profiles: {
    full_name: string;
  };
}

export default function IssuesListPage() {
  const [issues, setIssues] = useState<Issue[]>([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState<string>('all');
  const { user } = useAuth();

  useEffect(() => {
    fetchIssues();
  }, [filter]);

  const fetchIssues = async () => {
    setLoading(true);
    let query = supabase
      .from('issues')
      .select('*, profiles(full_name)')
      .order('created_at', { ascending: false });

    if (filter !== 'all') {
      query = query.eq('status', filter);
    }

    const { data, error } = await query;

    if (!error && data) {
      setIssues(data);
    }
    setLoading(false);
  };

  const getCategoryLabel = (category: string) => {
    const labels: Record<string, string> = {
      street_lighting: 'Ko\'cha yoritish',
      road: 'Yo\'l',
      water: 'Suv',
      waste: 'Chiqindi',
      public_transport: 'Jamoat transporti',
      parks: 'Bog\'lar',
      safety: 'Xavfsizlik',
      other: 'Boshqa'
    };
    return labels[category] || category;
  };

  const getStatusLabel = (status: string) => {
    const labels: Record<string, string> = {
      new: 'Yangi',
      in_progress: 'Jarayonda',
      resolved: 'Hal qilindi',
      rejected: 'Rad etildi'
    };
    return labels[status] || status;
  };

  const getStatusColor = (status: string) => {
    const colors: Record<string, string> = {
      new: 'bg-blue-100 text-blue-800',
      in_progress: 'bg-yellow-100 text-yellow-800',
      resolved: 'bg-green-100 text-green-800',
      rejected: 'bg-red-100 text-red-800'
    };
    return colors[status] || 'bg-gray-100 text-gray-800';
  };

  return (
    <div className="min-h-screen pt-24 pb-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl sm:text-4xl font-bold">Muammolar</h1>
            <p className="text-muted-foreground mt-2">Jamiyat muammolari ro'yxati</p>
          </div>
          {user && (
            <Link to="/issues/new">
              <Button className="gradient-primary text-white">
                <Plus className="h-4 w-4 mr-2" />
                Muammo yaratish
              </Button>
            </Link>
          )}
        </div>

        <div className="flex gap-2 mb-6 overflow-x-auto pb-2">
          <Button
            variant={filter === 'all' ? 'default' : 'outline'}
            size="sm"
            onClick={() => setFilter('all')}
          >
            Hammasi
          </Button>
          <Button
            variant={filter === 'new' ? 'default' : 'outline'}
            size="sm"
            onClick={() => setFilter('new')}
          >
            Yangi
          </Button>
          <Button
            variant={filter === 'in_progress' ? 'default' : 'outline'}
            size="sm"
            onClick={() => setFilter('in_progress')}
          >
            Jarayonda
          </Button>
          <Button
            variant={filter === 'resolved' ? 'default' : 'outline'}
            size="sm"
            onClick={() => setFilter('resolved')}
          >
            Hal qilindi
          </Button>
        </div>

        {loading ? (
          <div className="text-center py-12">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto"></div>
          </div>
        ) : issues.length === 0 ? (
          <Card>
            <CardContent className="p-12 text-center">
              <p className="text-muted-foreground">Hozircha muammolar yo'q</p>
            </CardContent>
          </Card>
        ) : (
          <div className="grid gap-6">
            {issues.map((issue) => (
              <Link key={issue.id} to={`/issues/${issue.id}`}>
                <Card className="problem-card hover:shadow-lg transition-all">
                  <CardContent className="p-6">
                    <div className="flex items-start justify-between gap-4">
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-2">
                          <span className={`px-2 py-1 rounded text-xs font-medium ${getStatusColor(issue.status)}`}>
                            {getStatusLabel(issue.status)}
                          </span>
                          <span className="px-2 py-1 rounded text-xs font-medium bg-purple-100 text-purple-800">
                            {getCategoryLabel(issue.category)}
                          </span>
                        </div>
                        <h3 className="text-xl font-bold mb-2">{issue.title}</h3>
                        <p className="text-muted-foreground text-sm mb-4 line-clamp-2">
                          {issue.description}
                        </p>
                        <div className="flex flex-wrap items-center gap-4 text-sm text-muted-foreground">
                          <span className="flex items-center gap-1">
                            <MapPin className="h-4 w-4" />
                            {issue.location}
                          </span>
                          <span className="flex items-center gap-1">
                            <Calendar className="h-4 w-4" />
                            {new Date(issue.created_at).toLocaleDateString('uz-UZ')}
                          </span>
                          <span className="flex items-center gap-1">
                            <ThumbsUp className="h-4 w-4" />
                            {issue.votes_count}
                          </span>
                          <span className="flex items-center gap-1">
                            <MessageSquare className="h-4 w-4" />
                            {issue.comments_count}
                          </span>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </Link>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
