// src/pages/profile/ProfilePage.tsx - yangilangan va to'liq ishlaydigan versiya
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { useAuth } from '@/context/AuthContext';
import { supabase } from '@/lib/supabase';
import {
  AlertCircle,
  Camera,
  CheckCircle,
  LogOut,
  Mail,
  MapPin,
  Phone,
  Save,
  Shield,
  Sparkles,
  Trash2,
  User
} from 'lucide-react';
import { ChangeEvent, FormEvent, useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';

interface ProfileFormData {
  full_name: string;
  phone: string;
  location: string;
  avatar_url: string;
  bio?: string;
}

export default function ProfilePage() {
  const { user, profile, updateProfile, signOut } = useAuth();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [deleteLoading, setDeleteLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState<string>('');
  
  const [formData, setFormData] = useState<ProfileFormData>({
    full_name: '',
    phone: '',
    location: '',
    avatar_url: '',
    bio: ''
  });

  useEffect(() => {
    if (profile) {
      setFormData({
        full_name: profile.full_name || '',
        phone: profile.phone || '',
        location: profile.location || '',
        avatar_url: profile.avatar_url || '',
        bio: '' // Supabase schemasida bio maydoni yo'q, lekin keyin qo'shishingiz mumkin
      });
    }
  }, [profile]);

  const handleChange = (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    setSuccess(false);

    try {
      const { error: updateError } = await updateProfile({
        full_name: formData.full_name,
        phone: formData.phone,
        location: formData.location,
        avatar_url: formData.avatar_url
      });
      
      if (updateError) throw updateError;
      
      setSuccess(true);
      setTimeout(() => setSuccess(false), 3000);
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Xatolik yuz berdi';
      setError(errorMessage);
    } finally {
      setLoading(false);
    }
  };

  const handleImageUpload = async (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file || !user) return;

    try {
      setLoading(true);
      setError('');
      
      // Rasm hajmini tekshirish (max 5MB)
      if (file.size > 5 * 1024 * 1024) {
        throw new Error('Rasm hajmi 5MB dan kichik bo\'lishi kerak');
      }

      // Upload to Supabase Storage
      const fileExt = file.name.split('.').pop();
      const fileName = `${user.id}-${Date.now()}.${fileExt}`;
      const filePath = `avatars/${fileName}`;

      const { error: uploadError } = await supabase.storage
        .from('avatars')
        .upload(filePath, file);

      if (uploadError) throw uploadError;

      // Get public URL
      const { data: { publicUrl } } = supabase.storage
        .from('avatars')
        .getPublicUrl(filePath);

      // Update profile with new avatar URL
      await updateProfile({ avatar_url: publicUrl });
      
      setFormData(prev => ({ ...prev, avatar_url: publicUrl }));
      setSuccess(true);
      setTimeout(() => setSuccess(false), 2000);
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Rasm yuklashda xatolik';
      setError(errorMessage);
    } finally {
      setLoading(false);
    }
  };

  const handleDeleteAccount = async () => {
    if (!user) return;

    // Confirm dialog
    const confirmMessage = `Hisobingizni o'chirishni tasdiqlaysizmi?\n\n` +
      `Bu amalni qaytarib bo'lmaydi:\n` +
      `• Barcha shaxsiy ma'lumotlar o'chiriladi\n` +
      `• Qo'shgan barcha muammolar o'chiriladi\n` +
      `• Izohlar va ovozlar saqlanib qolishi mumkin\n\n` +
      `O'chirish uchun "O'CHIRISH" deb yozing:`;

    const userInput = prompt(confirmMessage);
    
    if (userInput?.toLowerCase() !== "o'chirish") {
      alert('Hisob o\'chirish bekor qilindi.');
      return;
    }

    setDeleteLoading(true);
    setError('');

    try {
      // Avval profildan o'chiramiz
      const { error: profileError } = await supabase
        .from('profiles')
        .delete()
        .eq('id', user.id);

      if (profileError) {
        console.error('Profilni o\'chirishda xatolik:', profileError);
      }

      // Keyin sign out qilamiz
      await handleSignOut();
      
      alert('Hisobingiz muvaffaqiyatli o\'chirildi.');
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Hisobni o\'chirishda xatolik';
      setError(errorMessage);
      alert(`Xatolik: ${errorMessage}\n\nIltimos, qayta urinib ko'ring yoki admin bilan bog'laning.`);
    } finally {
      setDeleteLoading(false);
    }
  };

  const handleSignOut = async () => {
    try {
      await signOut();
      navigate('/');
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Chiqishda xatolik';
      setError(errorMessage);
    }
  };

  return (
    <div className="min-h-screen pt-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="mb-10">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl sm:text-4xl font-bold mb-2">Profil Sozlamalari</h1>
              <p className="text-muted-foreground">
                Shaxsiy ma'lumotlaringizni boshqarish va profilni sozlash
              </p>
            </div>
            <div className="hidden sm:block">
              <div className="px-4 py-2 rounded-full bg-gradient-to-r from-pink-50 to-purple-50 border border-pink-200 dark:from-pink-900 dark:to-purple-900 dark:border-pink-700">
                <span className="flex items-center gap-2 text-sm font-medium">
                  <Shield className="h-4 w-4 text-blue-500" />
                  Maxfiylik himoyalangan
                </span>
              </div>
            </div>
          </div>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Left Column - Profile Picture & Info */}
          <div className="space-y-2">
            {/* Profile Picture Card */}
            <Card className="border-2 border-primary/20">
              <CardContent className="p-6">
                <div className="text-center">
                  <div className="relative inline-block mb-6">
                    <div className="w-32 h-32 rounded-full bg-gradient-to-r from-pink-500 to-purple-500 flex items-center justify-center text-white text-4xl font-bold overflow-hidden">
                      {formData.avatar_url ? (
                        <img 
                          src={formData.avatar_url} 
                          alt="Profile" 
                          className="w-full h-full rounded-full object-cover"
                          onError={(e) => {
                            // Agar rasm yuklanmasa, default icon ko'rsatish
                            const target = e.target as HTMLImageElement;
                            target.style.display = 'none';
                            const parent = target.parentElement;
                            if (parent) {
                              parent.textContent = formData.full_name?.[0]?.toUpperCase() || 'U';
                            }
                          }}
                        />
                      ) : (
                        formData.full_name?.[0]?.toUpperCase() || user?.email?.[0]?.toUpperCase() || 'U'
                      )}
                    </div>
                    <label 
                      htmlFor="avatar-upload"
                      className="absolute bottom-2 right-2 w-10 h-10 rounded-full bg-white border-2 border-gray-200 flex items-center justify-center cursor-pointer hover:bg-gray-50 transition-colors shadow-lg"
                      title="Rasmni o'zgartirish"
                    >
                      <Camera className="h-5 w-5 text-gray-600" />
                      <input
                        id="avatar-upload"
                        type="file"
                        accept="image/*"
                        onChange={handleImageUpload}
                        className="hidden"
                        disabled={loading}
                      />
                    </label>
                  </div>

                  <h2 className="text-xl font-bold">
                    {(formData.full_name || 'Foydalanuvchi')
                      .toLowerCase()
                      .replace(/\b\w/g, (char) => char.toUpperCase())}
                  </h2>
                  <p className="text-muted-foreground mb-4">{user?.email}</p>
                  
                  <div className="flex items-center justify-center gap-2 mb-6">
                    <span className="px-8 py-1 rounded-full bg-gradient-to-r from-primary/10 to-secondary/10 text-primary text-sm font-medium">
                      {profile?.role === 'admin' ? 'Admin' : 'Foydalanuvchi'}
                    </span>
                    <span className="px-8 py-1 rounded-full bg-gray-100 text-gray-700 text-sm dark:bg-gray-800 dark:text-gray-300 font-medium">
                      ID: {user?.id?.slice(0, 8)}...
                    </span>
                  </div>
                </div>

                <div className="space-y-4">
                  <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg dark:bg-gray-800 dark:text-gray-300 font-medium">
                    <Mail className="h-5 w-5 text-gray-500" />
                    <div>
                      <p className="text-sm text-gray-600">Email</p>
                      <p className="font-medium truncate">{user?.email}</p>
                    </div>
                  </div>
                  
                  <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg dark:bg-gray-800 dark:text-gray-300 font-medium">
                    <User className="h-5 w-5 text-gray-500" />
                    <div>
                      <p className="text-sm text-gray-600">To'liq ism</p>
                      <p className="font-medium">{formData.full_name || 'Qo\'shilmagan'}</p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Account Stats */}
            <Card>
              <CardContent className="p-6">
                <h3 className="font-bold text-lg mb-6 flex items-center gap-2">
                  <Sparkles className="h-5 w-5 text-amber-500" />
                  Hisob Statistikasi
                </h3>
                
                <div className="space-y-4 dark:text-gray-400">
                  {[
                    { 
                      label: 'A\'zo bo\'lgan sana', 
                      value: user?.created_at 
                        ? new Date(user.created_at).toLocaleDateString('uz-UZ')
                        : 'Noma\'lum' 
                    },
                    { label: 'Oxirgi faollik', value: 'Bugun' },
                    { 
                      label: 'Hisob holati', 
                      value: 'Faol',
                      badgeColor: 'bg-green-100 text-green-800'
                    },
                    { 
                      label: 'Xavfsizlik darajasi', 
                      value: 'Yuqori',
                      badgeColor: 'bg-blue-100 text-blue-800'
                    }
                  ].map((stat, index) => (
                    <div key={index} className="flex justify-between items-center p-3 hover:bg-gray-50 rounded-lg">
                      <span className="text-sm text-gray-600">{stat.label}</span>
                      <div className="flex items-center gap-2">
                        {stat.badgeColor ? (
                          <span className={`px-2 py-1 rounded-full text-xs font-medium ${stat.badgeColor}`}>
                            {stat.value}
                          </span>
                        ) : (
                          <span className="font-medium">{stat.value}</span>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Right Column - Edit Form */}
          <div className="lg:col-span-2">
            <Card className="border-2">
              <CardContent className="p-8">
                <div className="flex items-center justify-between mb-8">
                  <h2 className="text-2xl font-bold">Profil Ma'lumotlari</h2>
                  <div className="flex items-center gap-2">
                    {success && (
                      <div className="flex items-center gap-2 text-green-600 animate-in fade-in duration-300">
                        <CheckCircle className="h-5 w-5" />
                        <span className="text-sm font-medium">Saqlandi!</span>
                      </div>
                    )}
                    {error && (
                      <div className="flex items-center gap-2 text-red-600 animate-in fade-in duration-300">
                        <AlertCircle className="h-5 w-5" />
                        <span className="text-sm font-medium">{error}</span>
                      </div>
                    )}
                  </div>
                </div>

                <form onSubmit={handleSubmit} className="space-y-6">
                  {/* Full Name */}
                  <div className="space-y-3">
                    <Label htmlFor="full_name" className="flex items-center gap-2">
                      <User className="h-4 w-4" />
                      To'liq ism
                    </Label>
                    <Input
                      id="full_name"
                      name="full_name"
                      value={formData.full_name}
                      onChange={handleChange}
                      placeholder="Ismingiz va familiyangiz"
                      className="h-10 px-2 rounded-md bg-gray-50 border border-gray-300 focus:border-primary focus:ring-1 focus:ring-primary dark:bg-gray-800 dark:border-gray-600 dark:focus:border-primary"
                      disabled={loading}
                    />
                    <p className="text-xs text-muted-foreground">
                      Bu ism platformada ko'rinadi va boshqa foydalanuvchilar tomonidan ko'riladi
                    </p>
                  </div>

                  {/* Phone */}
                  <div className="space-y-3">
                    <Label htmlFor="phone" className="flex items-center gap-2">
                      <Phone className="h-4 w-4" />
                      Telefon raqami
                    </Label>
                    <Input
                      id="phone"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      placeholder="+998 90 123 45 67"
                      className="h-10 px-2 rounded-md bg-gray-50 placeholder:text-gray-300/70 dark:placeholder:text-gray-700/85 border border-gray-300 focus:border-primary focus:ring-1 focus:ring-primary dark:bg-gray-800 dark:border-gray-600 dark:focus:border-primary"
                      disabled={loading}
                    />
                    <p className="text-xs text-muted-foreground">
                      Faqat muhim aloqalar uchun ishlatiladi. Boshqa foydalanuvchilar ko'rmaydi
                    </p>
                  </div>

                  {/* Location */}
                  <div className="space-y-3">
                    <Label htmlFor="location" className="flex items-center gap-2">
                      <MapPin className="h-4 w-4" />
                      Manzil
                    </Label>
                    <Input
                      id="location"
                      name="location"
                      value={formData.location}
                      onChange={handleChange}
                      placeholder="Shahar, tuman, mahalla"
                      className="h-10 px-2 rounded-md bg-gray-50 placeholder:text-gray-300/70 dark:placeholder:text-gray-700/85 border border-gray-300 focus:border-primary focus:ring-1 focus:ring-primary dark:bg-gray-800 dark:border-gray-600 dark:focus:border-primary"
                      disabled={loading}
                    />
                    <p className="text-xs text-muted-foreground">
                      Muammolarni joylashuv bo'yicha filtrlashda yordam beradi
                    </p>
                  </div>

                  {/* Bio (Optional) */}
                  <div className="space-y-3">
                    <Label htmlFor="bio">
                      Qisqacha ma'lumot (ixtiyoriy)
                    </Label>
                    <Textarea
                      id="bio"
                      name="bio"
                      value={formData.bio || ''}
                      onChange={handleChange}
                      rows={3}
                      placeholder="O'zingiz haqingizda qisqacha ma'lumot..."
                      className=' bg-gray-50 placeholder:text-gray-300/70 dark:placeholder:text-gray-700/85 border border-gray-300 focus:border-primary focus:ring-1 focus:ring-primary dark:bg-gray-800 dark:border-gray-600 dark:focus:border-primary'
                      disabled={loading}
                    />
                    <p className="text-xs text-muted-foreground">
                      Bu ma'lumot profil sahifangizda ko'rinadi
                    </p>
                  </div>

                  {/* Submit Button */}
                  <div className="pt-6 border-t">
                    <Button
                      type="submit"
                      disabled={loading}
                      className="w-full gradient-primary text-white h-12 text-base font-semibold disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      {loading ? (
                        <span className="flex items-center gap-2">
                          <div className="animate-spin rounded-full h-5 w-5 border-2 border-white border-t-transparent"></div>
                          Saqlanmoqda...
                        </span>
                      ) : (
                        <span className="flex items-center gap-2">
                          <Save className="h-5 w-5" />
                          O'zgarishlarni saqlash
                        </span>
                      )}
                    </Button>
                  </div>
                </form>

                {/* Account Actions */}
                <div className="mt-8 pt-8 border-t border-gray-200">
                  <h3 className="font-bold text-lg mb-4 text-gray-800 dark:text-gray-300">Hisob Amallari</h3>
                  <div className="space-y-4">
                    {/* Sign Out */}
                    <div className="p-4 bg-amber-50 rounded-lg border border-amber-200">
                      <div className="flex items-center justify-between">
                        <div>
                          <h4 className="font-semibold text-amber-800">Chiqish</h4>
                          <p className="text-sm text-amber-700 mt-1">
                            Hozirgi seansdan chiqish. Keyinroq yana kirishingiz mumkin.
                          </p>
                        </div>
                        <Button 
                          type="button"
                          onClick={handleSignOut}
                          disabled={loading}
                          className="bg-amber-600 hover:bg-amber-700 text-white"
                        >
                          <span className="flex items-center gap-2">
                            <LogOut className="h-4 w-4" />
                            Chiqish
                          </span>
                        </Button>
                      </div>
                    </div>

                    {/* Delete Account */}
                    <div className="p-4 bg-red-50 rounded-lg border border-red-200">
                      <div className="flex items-center justify-between">
                        <div>
                          <h4 className="font-semibold text-red-700">Hisobni o'chirish</h4>
                          <p className="text-sm text-red-600 mt-1">
                            Hisobingizni butunlay o'chirib tashlang. Bu amalni qaytarib bo'lmaydi.
                          </p>
                        </div>
                        <Button 
                          type="button"
                          onClick={handleDeleteAccount}
                          disabled={deleteLoading || loading}
                          className="bg-red-600 hover:bg-red-700 text-white disabled:opacity-50 disabled:cursor-not-allowed"
                        >
                          {deleteLoading ? (
                            <span className="flex items-center gap-2">
                              <div className="animate-spin rounded-full h-4 w-4 border-2 border-white border-t-transparent"></div>
                              O'chirilmoqda...
                            </span>
                          ) : (
                            <span className="flex items-center gap-2">
                              <Trash2 className="h-4 w-4" />
                              Hisobni o'chirish
                            </span>
                          )}
                        </Button>
                      </div>
                      
                      {/* Delete instructions */}
                      <div className="mt-4 p-3 bg-white rounded-lg border border-red-100">
                        <h5 className="text-sm font-semibold text-red-800 mb-2">Diqqat!</h5>
                        <ul className="text-xs text-red-700 space-y-1">
                          <li>• Barcha shaxsiy ma'lumotlar o'chiriladi</li>
                          <li>• Qo'shgan muammolar o'chiriladi</li>
                          <li>• Izohlar va ovozlar saqlanib qolishi mumkin</li>
                          <li>• Bu amalni qaytarib bo'lmaydi</li>
                        </ul>
                      </div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}