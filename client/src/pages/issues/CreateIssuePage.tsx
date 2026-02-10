import { AlertCircle } from 'lucide-react';
import { FormEvent, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from '../../components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '../../components/ui/card';
import { Input } from '../../components/ui/input';
import { Label } from '../../components/ui/label';
import { Textarea } from '../../components/ui/textarea';
import { useAuth } from '../../context/AuthContext';
import { supabase } from '../../lib/supabase';

export default function CreateIssuePage() {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [category, setCategory] = useState('other');
  const [location, setLocation] = useState('');
  const [priority, setPriority] = useState('medium');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const { user } = useAuth();
  const navigate = useNavigate();

  const categories = [
    { value: 'street_lighting', label: "Ko'cha yoritish" },
    { value: 'road', label: "Yo'l" },
    { value: 'water', label: 'Suv' },
    { value: 'waste', label: 'Chiqindi' },
    { value: 'public_transport', label: 'Jamoat transporti' },
    { value: 'parks', label: "Bog'lar" },
    { value: 'safety', label: 'Xavfsizlik' },
    { value: 'other', label: 'Boshqa' }
  ];

  const priorities = [
    { value: 'low', label: 'Past' },
    { value: 'medium', label: "O'rtacha" },
    { value: 'high', label: 'Yuqori' },
    { value: 'urgent', label: 'Shoshilinch' }
  ];

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!user) return;

    setError('');
    setLoading(true);

    const { data, error: insertError } = await supabase
      .from('issues')
      .insert({
        user_id: user.id,
        title,
        description,
        category,
        location,
        priority,
        status: 'new'
      })
      .select()
      .single();

    if (insertError) {
      setError(insertError.message);
      setLoading(false);
    } else if (data) {
      navigate(`/issues/${data.id}`);
    }
  };

  if (!user) {
    return (
      <div className="min-h-screen pt-24 pb-12 px-4">
        <div className="max-w-2xl mx-auto text-center">
          <Card>
            <CardContent className="p-12">
              <AlertCircle className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
              <h2 className="text-2xl font-bold mb-2">Avtorizatsiya kerak</h2>
              <p className="text-muted-foreground mb-6">
                Muammo yaratish uchun tizimga kirishingiz kerak
              </p>
              <Button onClick={() => navigate('/login')} className="gradient-primary text-white">
                Tizimga kirish
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen pt-24 pb-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-3xl mx-auto">
        <Card>
          <CardHeader>
            <CardTitle className="text-2xl">Yangi muammo yaratish</CardTitle>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-6">
              {error && (
                <div className="bg-destructive/10 border border-destructive/20 text-destructive px-4 py-3 rounded-lg flex items-center gap-2">
                  <AlertCircle className="h-4 w-4" />
                  <p className="text-sm">{error}</p>
                </div>
              )}

              <div className="space-y-2">
                <Label htmlFor="title">Sarlavha</Label>
                <Input
                  id="title"
                  placeholder="Muammoning qisqacha sarlavhasi"
                  className='w-full px-4 py-1 rounded-md bg-gray-50 placeholder:text-gray-300/70 dark:placeholder:text-gray-700/85 border border-gray-300 focus:border-primary focus:ring-1 focus:ring-primary dark:bg-gray-800 dark:border-gray-600 dark:focus:border-primary'
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  required
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="description">Tavsif</Label>
                <Textarea
                  id="description"
                  placeholder="Muammoning batafsil tavsifi"
                  className='bg-gray-50/50 placeholder:text-gray-300/70 dark:placeholder:text-gray-700/85 border-gray-300 focus:border-primary focus:ring-1 focus:ring-primary dark:bg-gray-800 dark:border-gray-600 dark:focus:border-primary'
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  rows={6}
                  required
                />
              </div>

              <div className="grid md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="category">Kategoriya</Label>
                  <select
                    id="category"
                    value={category}
                    onChange={(e) => setCategory(e.target.value)}
                    className="flex h-10 w-full rounded-lg border border-input bg-background px-3 py-2 text-sm"
                    required
                  >
                    {categories.map((cat) => (
                      <option key={cat.value} value={cat.value}>
                        {cat.label}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="priority">Muhimlik darajasi</Label>
                  <select
                    id="priority"
                    value={priority}
                    onChange={(e) => setPriority(e.target.value)}
                    className="flex h-10 w-full rounded-lg border border-input bg-background px-3 py-2 text-sm"
                    required
                  >
                    {priorities.map((pri) => (
                      <option key={pri.value} value={pri.value}>
                        {pri.label}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="location">Manzil</Label>
                <Input
                  id="location"
                  placeholder="Muammo joylashgan manzil"
                  className='w-full px-4 py-1 rounded-md bg-gray-50 placeholder:text-gray-300/70 dark:placeholder:text-gray-700/85 border border-gray-300 focus:border-primary focus:ring-1 focus:ring-primary dark:bg-gray-800 dark:border-gray-600 dark:focus:border-primary'
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                  required
                />
              </div>

              <div className="flex gap-4">
                <Button
                  type="submit"
                  className="gradient-primary text-white"
                  disabled={loading}
                >
                  {loading ? 'Yuklanmoqda...' : 'Yaratish'}
                </Button>
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => navigate('/issues')}
                >
                  Bekor qilish
                </Button>
              </div>
            </form>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
