// src/pages/auth/ForgotPasswordPage.tsx - yangilangan
import { useState, FormEvent } from 'react';
import { Link } from 'react-router-dom';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../../components/ui/card';
import { Button } from '../../components/ui/button';
import { Input } from '../../components/ui/input';
import { Label } from '../../components/ui/label';
import { Mail, ArrowLeft, CheckCircle, AlertCircle } from 'lucide-react';
import { supabase } from '../../lib/supabase';

export default function ForgotPasswordPage() {
  const [email, setEmail] = useState('');
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState<string>('');

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    setSuccess(false);

    try {
      const { error: resetError } = await supabase.auth.resetPasswordForEmail(email, {
        redirectTo: `${window.location.origin}/reset-password`,
      });

      if (resetError) throw resetError;

      setSuccess(true);
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Xatolik yuz berdi';
      setError(errorMessage);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center px-4 py-24 bg-gradient-to-br from-blue-50/50 via-purple-50/50 to-pink-50/50">
      <Card className="w-full max-w-md border-2 shadow-xl">
        <CardHeader className="text-center">
          <div className="w-16 h-16 rounded-full bg-gradient-to-r from-blue-500 to-purple-500 flex items-center justify-center mx-auto mb-4">
            <Mail className="h-8 w-8 text-white" />
          </div>
          <CardTitle className="text-2xl font-bold">Parolni tiklash</CardTitle>
          <CardDescription className="text-center">
            Email manzilingizni kiriting, biz sizga parolni tiklash havolasini yuboramiz.
          </CardDescription>
        </CardHeader>
        <CardContent>
          {success ? (
            <div className="text-center space-y-6">
              <div className="w-20 h-20 rounded-full bg-gradient-to-r from-green-500 to-emerald-500 flex items-center justify-center mx-auto">
                <CheckCircle className="h-10 w-10 text-white" />
              </div>
              <div>
                <h3 className="text-xl font-semibold mb-2">Email yuborildi!</h3>
                <p className="text-muted-foreground">
                  <span className="font-medium text-primary">{email}</span> manziliga 
                  parolni tiklash havolasi yuborildi.
                  Iltimos, email'ingizni tekshiring.
                </p>
              </div>
              <div className="space-y-3">
                <Link to="/login">
                  <Button className="w-full gradient-primary text-white">
                    Kirish sahifasiga qaytish
                  </Button>
                </Link>
                <p className="text-sm text-muted-foreground">
                  Agar email kelmagan bo'lsa, spam papkasini tekshiring yoki qayta urinib ko'ring.
                </p>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-6">
              {error && (
                <div className="bg-gradient-to-r from-red-50 to-orange-50 border-2 border-red-200 rounded-xl p-4">
                  <div className="flex items-start gap-3">
                    <AlertCircle className="h-5 w-5 text-red-600 mt-0.5 flex-shrink-0" />
                    <div>
                      <p className="text-sm font-medium text-red-700">Xatolik</p>
                      <p className="text-sm text-red-600 mt-1">{error}</p>
                    </div>
                  </div>
                </div>
              )}

              <div className="space-y-3">
                <Label htmlFor="email" className="flex items-center gap-2">
                  <Mail className="h-4 w-4" />
                  Email manzilingiz
                </Label>
                <div className="relative">
                  <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
                  <Input
                    id="email"
                    type="email"
                    placeholder="email@example.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                    className="pl-11 h-12"
                    disabled={loading}
                  />
                </div>
                <p className="text-xs text-muted-foreground">
                  Sizga parolni tiklash havolasi yuboriladi
                </p>
              </div>

              <Button 
                type="submit" 
                className="w-full gradient-primary text-white h-12"
                disabled={loading}
              >
                {loading ? (
                  <span className="flex items-center justify-center gap-2">
                    <div className="animate-spin rounded-full h-5 w-5 border-2 border-white border-t-transparent"></div>
                    Yuborilmoqda...
                  </span>
                ) : (
                  'Tiklash havolasini yuborish'
                )}
              </Button>

              <div className="text-center pt-4 border-t">
                <Link 
                  to="/login" 
                  className="inline-flex items-center gap-2 text-sm text-primary hover:underline font-medium"
                >
                  <ArrowLeft className="h-4 w-4" />
                  Kirish sahifasiga qaytish
                </Link>
              </div>

              {/* Security Notice */}
              <div className="p-4 bg-gradient-to-r from-blue-50 to-indigo-50 rounded-xl border border-blue-100">
                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 rounded-lg bg-gradient-to-r from-blue-500 to-indigo-500 flex items-center justify-center flex-shrink-0">
                    <CheckCircle className="h-5 w-5 text-white" />
                  </div>
                  <div>
                    <p className="text-sm font-medium text-blue-800 mb-1">
                      Xavfsizlik kafolati
                    </p>
                    <p className="text-xs text-blue-700">
                      Parolni tiklash havolasi faqat 1 soat davomida amal qiladi.
                      Havolani hech kim bilan bo'lishmang.
                    </p>
                  </div>
                </div>
              </div>
            </form>
          )}
        </CardContent>
      </Card>
    </div>
  );
}