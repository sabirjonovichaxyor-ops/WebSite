import { AnimatePresence, motion } from 'framer-motion';
import {
  AlertCircle,
  ArrowRight,
  CheckCircle,
  Eye,
  EyeOff,
  Globe,
  Key,
  Lock,
  LogIn,
  Mail,
  Rocket,
  Shield,
  Sparkles,
  Users
} from 'lucide-react';
import { FormEvent, useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Link, useNavigate } from 'react-router-dom';
import { Button } from '../../components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../../components/ui/card';
import { Input } from '../../components/ui/input';
import { Label } from '../../components/ui/label';
import { useAuth } from '../../context/AuthContext';
import { supabase } from '../../lib/supabase';
import { cn } from '../../lib/utils';

export default function LoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [activeField, setActiveField] = useState<string | null>(null);
  const [rememberMe, setRememberMe] = useState(false);
  const [success, setSuccess] = useState(false);
  const { signIn } = useAuth();
  const navigate = useNavigate();
  const { t } = useTranslation('login');

  // Auto-fill for demo purposes (remove in production)
  useEffect(() => {
    const demoEmail = import.meta.env.VITE_DEMO_EMAIL;
    const demoPassword = import.meta.env.VITE_DEMO_PASSWORD;
    
    if (demoEmail && demoPassword) {
      setEmail(demoEmail);
      setPassword(demoPassword);
    }
  }, []);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    const { error } = await signIn(email, password);

    if (error) {
      setError(error.message);
      setLoading(false);
    } else {
      setSuccess(true);
      setTimeout(() => {
        navigate('/dashboard'); 
      }, 1500);
    }
  };

  const handleDemoLogin = () => {
    setEmail('demo@problemhub.com');
    setPassword('demopassword123');
  };
  
const handleSocialLogin = async (provider: 'google' | 'github' | 'facebook') => {
  try {
    const { error } = await supabase.auth.signInWithOAuth({
      provider,
      options: {
        redirectTo: `${window.location.origin}/auth/callback` 
      }
    });
    if (error) throw error;
  } catch (error: unknown) {
    if (error instanceof Error) {
      setError(error.message);
    } else {
      setError("Noma'lum xatolik yuz berdi");
    }
  }
};

const features = [
  {
    icon: <Users className="h-5 w-5" />,
    text: t("features.members", "5,800+ faol hamkasblar"),
    color: "text-blue-500"
  },
  {
    icon: <Rocket className="h-5 w-5" />,
    text: t("features.solved", "1,250+ hal qilingan muammo"),
    color: "text-purple-500"
  },
  {
    icon: <Shield className="h-5 w-5" />,
    text: t("features.security", "Bank darajasida xavfsizlik"),
    color: "text-green-500"
  },
  {
    icon: <Globe className="h-5 w-5" />,
    text: t("features.realtime", "Real vaqtda yangilanishlar"),
    color: "text-amber-500"
  }
];


  return (
    <div className="min-h-screen flex items-center justify-center px-4 py-24 relative overflow-hidden">
      {/* Background effects */}
      <div className="absolute inset-0 bg-gradient-to-br from-blue-500/5 via-purple-500/5 to-pink-500/5"></div>
      <div className="absolute top-0 right-0 w-96 h-96 bg-gradient-to-br from-blue-500/10 to-transparent rounded-full -translate-y-48 translate-x-48"></div>
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-gradient-to-tr from-purple-500/10 to-transparent rounded-full translate-y-48 -translate-x-48"></div>

      <div className="max-w-6xl w-full grid lg:grid-cols-2 gap-12 z-10">
        {/* Left side - Features */}
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
          className="hidden lg:block space-y-8"
        >
          <div className="space-y-6">
            <div className="flex items-center gap-3">
              <div className="w-14 h-14 rounded-2xl bg-gradient-to-r from-blue-500 to-purple-500 flex items-center justify-center">
                <Key className="h-7 w-7 text-white" />
              </div>
              <div>
                <h1 className="text-4xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                  {t("brand", "ProblemSolutions")}
                </h1>
                <p className="text-lg text-muted-foreground">{t("brand_description", "Jamiyat muammolarini hal qilish")}</p>
              </div>
            </div>

            <div className="space-y-4">
              <h2 className="text-3xl font-bold">
                <span className="block">{t("headline_line1", "Jamiyat bilan")}</span>
                <span className="bg-gradient-to-r from-blue-500 to-cyan-500 bg-clip-text text-transparent">
                  {t("headline_line2", "muammolarni hal qiling")}
                </span>
              </h2>
              <p className="text-lg text-muted-foreground leading-relaxed">
               {t("headline_description", "Muammolarni birgalikda aniqlash, muhokama qilish va hal qilish uchun jamoamizga qo'shiling.")}
              </p>
            </div>

            {/* Features list */}
            <div className="grid grid-cols-2 gap-4">
              {features.map((feature, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="p-4 bg-white/50 backdrop-blur-sm rounded-xl border border-gray-200 dark:bg-gray-900/50 dark:border-gray-700"
                >
                  <div className="flex items-center gap-3">
                    <div className={`p-2 rounded-lg ${feature.color.replace('text', 'bg')}/10`}>
                      <div className={feature.color}>
                        {feature.icon}
                      </div>
                    </div>
                    <span className="font-medium text-gray-700 dark:text-gray-300">
                      {feature.text}
                    </span>
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Testimonials */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="p-6 bg-gradient-to-br from-white to-blue-50 dark:from-gray-900 dark:to-blue-900/20 rounded-2xl border-2 border-blue-100 dark:border-blue-800/30 shadow-xl"
            >
              <div className="flex items-center gap-4 mb-4">
                <div className="flex -space-x-3">
                  {[1, 2, 3].map((i) => (
                    <div 
                      key={i} 
                      className="w-10 h-10 rounded-full bg-gradient-to-r from-blue-500 to-purple-500 border-2 border-white"
                    ></div>
                  ))}
                </div>
                <div>
                  <div className="flex items-center gap-1">
                    {[1, 2, 3, 4, 5].map((i) => (
                      <Sparkles key={i} className="h-4 w-4 fill-amber-500 text-amber-500" />
                    ))}
                  </div>
                  <p className="text-sm text-muted-foreground">
                    {t("testimonial_rating", "Platforma reytingi 4.9/5")}
                  </p>
                </div>
              </div>
              <p className="text-gray-600 dark:text-gray-300 italic">
              {t("testimonial_text", "Platforma yordamida mahallamizdagi muammoni bir haftada hal qildik. Hamkorlikda ishlash juda qulay va samarali!")}
              </p>
              <div className="flex items-center justify-between mt-4">
                <span className="font-semibold text-gray-800 dark:text-white">{t("testimonial_author", "Javlon Ismoilov")}</span>
                <CheckCircle className="h-5 w-5 text-green-500" />
              </div>
            </motion.div>
          </div>
        </motion.div>

        {/* Right side - Login Form */}
        <motion.div
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
          className="flex items-center justify-center"
        >
          <Card className="w-full max-w-lg border-2 border-gray-200/50 dark:border-gray-700/50 shadow-2xl overflow-hidden backdrop-blur-sm bg-white/90 dark:bg-gray-900/90">
            <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500"></div>
            
            <CardHeader className="pt-8 pb-6">
              <div className="flex items-center justify-between mb-4">
                <CardTitle className="text-3xl font-bold">{t("title")}</CardTitle>
                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                >
                  <Sparkles className="h-6 w-6 text-amber-500" />
                </motion.div>
              </div>
              <CardDescription className="text-base">
                <span className="flex items-center gap-2">
                  <Shield className="h-4 w-4" />
                  {t("secure_login", "Xavfsiz kirish tizimi")}
                </span>
              </CardDescription>
            </CardHeader>

            <CardContent className="pb-8">
              <AnimatePresence mode="wait">
                {success ? (
                  <motion.div
                    key="success"
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.9 }}
                    className="text-center space-y-6"
                  >
                    <div className="w-24 h-24 rounded-full bg-gradient-to-r from-green-500 to-emerald-500 flex items-center justify-center mx-auto">
                      <CheckCircle className="h-12 w-12 text-white" />
                    </div>
                    <div>
                      <h3 className="text-2xl font-bold mb-2">{t("success_title", "Xush kelibsiz!")}</h3>
                      <p className="text-muted-foreground">
                        {t("success_text", "Muvaffaqiyatli kirdingiz. Jamiyat muammolarini hal qilishga hissa qo'shing.")}
                      </p>
                    </div>
                    
                    {/* Loading animation for redirect */}
                    <div className="space-y-4">
                      <div className="flex justify-center space-x-2">
                        {[0, 1, 2, 3].map((i) => (
                          <motion.div
                            key={i}
                            className="w-2 h-2 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full"
                            animate={{ scale: [1, 1.5, 1] }}
                            transition={{ duration: 0.6, repeat: Infinity, delay: i * 0.1 }}
                          />
                        ))}
                      </div>
                      <p className="text-sm text-muted-foreground">{t("redirecting", "Dashboardga yo'naltirilmoqdasiz...")}</p>
                    </div>
                  </motion.div>
                ) : (
                  <motion.form
                    key="form"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    onSubmit={handleSubmit}
                    className="space-y-6"
                  >
                    {/* Demo Login Button */}
                    <div className="text-center">
                      <Button
                        type="button"
                        onClick={handleDemoLogin}
                        variant="outline"
                        className="w-full border-2 border-dashed hover:border-solid"
                      >
                        <span className="flex items-center justify-center gap-2">
                          <Rocket className="h-4 w-4" />
                          {t("demo_login", "Demo hisob bilan kirish")}
                        </span>
                      </Button>
                      <p className="text-xs text-muted-foreground mt-2">
                        {t("demo_info", "Test qilish uchun demo hisob")}
                      </p>
                    </div>

                    <div className="relative">
                      <div className="absolute inset-0 flex items-center">
                        <div className="w-full border-t border-gray-200 dark:border-gray-700"></div>
                      </div>
                      <div className="relative flex justify-center text-sm">
                        <span className="px-4 bg-white dark:bg-gray-900 text-muted-foreground">
                          {t("or_email", "Yoki email orqali")}
                        </span>
                      </div>
                    </div>

                    {/* Error/Success Messages */}
                    <AnimatePresence>
                      {error && (
                        <motion.div
                          initial={{ opacity: 0, y: -10 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: -10 }}
                          className="bg-gradient-to-r from-red-50 to-orange-50 dark:from-red-900/20 dark:to-orange-900/20 border-2 border-red-200 dark:border-red-800 rounded-xl p-4"
                        >
                          <div className="flex items-start gap-3">
                            <AlertCircle className="h-5 w-5 text-red-600 dark:text-red-400 mt-0.5 flex-shrink-0" />
                            <div className="space-y-1">
                              <p className="text-sm font-medium text-red-700 dark:text-red-300">{t("error_title")}</p>
                              <p className="text-sm text-red-600 dark:text-red-400">{error}</p>
                            </div>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>

                    {/* Email Field */}
                    <div className="space-y-3">
                      <Label htmlFor="email" className="flex items-center gap-2">
                        <Mail className="h-4 w-4" />
                        {t("email", "Email manzil")}
                      </Label>
                      <motion.div
                        whileFocus={{ scale: 1.01 }}
                        className="relative"
                      >
                        <Input
                          id="email"
                          type="email"
                          placeholder="email@example.com"
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          onFocus={() => setActiveField('email')}
                          onBlur={() => setActiveField(null)}
                          required
                          className={cn(
                            "w-full h-10 pl-11 transition-all duration-300 placeholder:text-gray-300/70 dark:placeholder:text-gray-700/85",
                            activeField === 'email' && "border-2 border-primary shadow-lg shadow-primary/20"
                          )}
                          disabled={loading}
                        />
                        <Mail className={cn(
                          "absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 transition-colors duration-300",
                          activeField === 'email' ? "text-primary" : "text-gray-400"
                        )} />
                      </motion.div>
                    </div>

                    {/* Password Field */}
                    <div className="space-y-3">
                      <div className="flex items-center justify-between">
                        <Label htmlFor="password" className="flex items-center gap-2">
                          <Lock className="h-4 w-4" />
                          {t("password", "Parol")}
                        </Label>
                        <Link 
                          to="/forgot-password" 
                          className="text-sm text-primary hover:underline font-medium"
                        >
                          {t("forgot_password", "Parolni unutdingizmi?")}
                        </Link>
                      </div>
                      <motion.div
                        whileFocus={{ scale: 1.01 }}
                        className="relative"
                      >
                        <Input
                          id="password"
                          type={showPassword ? "text" : "password"}
                          placeholder="••••••••"
                          value={password}
                          onChange={(e) => setPassword(e.target.value)}
                          onFocus={() => setActiveField('password')}
                          onBlur={() => setActiveField(null)}
                          required
                          className={cn(
                            "w-full h-10 pl-11 transition-all duration-300 placeholder:text-gray-300/70 dark:placeholder:text-gray-700/85",
                            activeField === 'password' && "border-2 border-primary shadow-lg shadow-primary/20"
                          )}
                          disabled={loading}
                        />
                        <Lock className={cn(
                          "absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 transition-colors duration-300",
                          activeField === 'password' ? "text-primary" : "text-gray-400"
                        )} />
                        <button
                          type="button"
                          onClick={() => setShowPassword(!showPassword)}
                          className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600"
                          disabled={loading}
                        >
                          {showPassword ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
                        </button>
                      </motion.div>
                    </div>

                    {/* Remember Me & Forgot Password */}
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-2">
                        <input
                          type="checkbox"
                          id="remember"
                          checked={rememberMe}
                          onChange={(e) => setRememberMe(e.target.checked)}
                          className="h-4 w-4 rounded border-gray-300 text-primary focus:ring-primary"
                          disabled={loading}
                        />
                        <Label 
                          htmlFor="remember" 
                          className="text-sm text-gray-700 dark:text-gray-300 cursor-pointer"
                        >
                          {t("remember_me", "Eslab qolish")}
                        </Label>
                      </div>
                    </div>

                    {/* Submit Button */}
                    <motion.div
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                    >
                      <Button
                        type="submit"
                        className={cn(
                          "w-full h-12 text-base font-semibold relative overflow-hidden group",
                          loading && "cursor-wait"
                        )}
                        disabled={loading}
                      >
                        <div className="absolute inset-0 bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 group-hover:from-blue-600 group-hover:via-purple-600 group-hover:to-pink-600 transition-all duration-300" />
                        <div className="absolute inset-0 bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 opacity-0 group-hover:opacity-100 transition-all duration-300" />
                        <span className="relative z-10 flex items-center justify-center gap-3">
                          {loading ? (
                            <>
                              <motion.div
                                animate={{ rotate: 360 }}
                                transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                                className="h-5 w-5 rounded-full border-2 border-white border-t-transparent"
                              />
                              {t("logging_in", "Kirish amalga oshirilmoqda...")}
                            </>
                          ) : (
                            <>
                              <LogIn className="h-5 w-5" />
                              {t("login_button", "Tizimga kirish")}
                              <ArrowRight className="h-5 w-5 group-hover:translate-x-1 transition-transform" />
                            </>
                          )}
                        </span>
                      </Button>
                    </motion.div>

                    {/* Register Link */}
                    <div className="text-center pt-4 border-t border-gray-200 dark:border-gray-700">
                      <p className="text-sm text-muted-foreground">
                        {t("no_account", "Hisobingiz yo'qmi?")}{' '}
                        <Link 
                          to="/register" 
                          className="text-primary hover:underline font-semibold inline-flex items-center gap-1 group"
                        >
                          {t("register", "Ro'yxatdan o'tish")}
                          <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
                        </Link>
                      </p>
                    </div>

                    {/* Social Login */}
                    <div className="relative">
                      <div className="absolute inset-0 flex items-center">
                        <div className="w-full border-t border-gray-200 dark:border-gray-700"></div>
                      </div>
                      <div className="relative flex justify-center text-sm">
                        <span className="px-4 bg-white dark:bg-gray-900 text-muted-foreground">
                          {t("social_login", "Ijtimoiy tarmoqlar orqali kirish")}
                        </span>
                      </div>
                    </div>
                    
                    <div className="grid grid-cols-3 gap-3">
                      {[
                        { name: 'Google', color: 'from-red-500 to-orange-500', icon: 'G' },
                        { name: 'Facebook', color: 'from-blue-600 to-blue-700', icon: 'f' },
                        { name: 'GitHub', color: 'from-gray-800 to-gray-900', icon: 'G' },
                      ].map((social) => (
                        <Button
                          key={social.name}
                          type="button"
                          variant="outline"
                          className="group hover:scale-105 transition-all duration-300"
                          onClick={() => handleSocialLogin(social.name as 'google' | 'facebook' | 'github')}
                        >
                          <span className="flex items-center gap-2">
                            <span className={`bg-gradient-to-r ${social.color} bg-clip-text text-transparent font-bold`}>
                              {social.icon}
                            </span>
                            {social.name.charAt(0).toUpperCase() + social.name.slice(1)}
                          </span>
                        </Button>
                      ))}
                    </div>

                    {/* Security Notice */}
                    <div className="p-4 bg-gradient-to-r from-blue-50 to-indigo-50 dark:from-blue-900/20 dark:to-indigo-900/20 rounded-xl">
                      <div className="flex items-start gap-3">
                        <Shield className="h-5 w-5 text-blue-600 dark:text-blue-400 mt-0.5 flex-shrink-0" />
                        <div>
                          <p className="text-sm font-medium text-blue-800 dark:text-blue-300 mb-1">
                            {t("security_notice_title", "Xavfsizlik eslatmasi")}
                          </p>
                          <p className="text-xs text-blue-700 dark:text-blue-400">
                         {t("security_notice_text", "Hisob ma'lumotlaringiz hech qachon uchinchi shaxslar bilan bo'lishilmaydi. Faqat siz va tizim administratorlari ko'ra oladi.")}
                          </p>
                        </div>
                      </div>
                    </div>
                  </motion.form>
                )}
              </AnimatePresence>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </div>
  );
}