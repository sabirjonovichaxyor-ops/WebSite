import { useState, FormEvent, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../../components/ui/card';
import { Button } from '../../components/ui/button';
import { Input } from '../../components/ui/input';
import { Label } from '../../components/ui/label';
import { useAuth } from '../../context/AuthContext';
import { 
  AlertCircle, 
  CheckCircle, 
  Eye, 
  EyeOff, 
  User, 
  Mail, 
  Lock, 
  Shield, 
  Sparkles,
  Rocket,
  Users,
  Globe,
  ChevronRight,
  Star,
  BadgeCheck,
  Clock
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { cn } from '../../lib/utils';
import { useTranslation } from 'react-i18next';

export default function RegisterPage() {
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [passwordStrength, setPasswordStrength] = useState(0);
  const [activeField, setActiveField] = useState<string | null>(null);
  const [steps, setSteps] = useState(0);
  const { signUp } = useAuth();
  const navigate = useNavigate();
  const { t } = useTranslation(['register', 'registerIndikator']);



  // Password strength checker
  useEffect(() => {
    let strength = 0;
    if (password.length >= 8) strength += 25;
    if (/[A-Z]/.test(password)) strength += 25;
    if (/[0-9]/.test(password)) strength += 25;
    if (/[^A-Za-z0-9]/.test(password)) strength += 25;
    setPasswordStrength(strength);
  }, [password]);

  // Simulate progress steps
  useEffect(() => {
    if (loading) {
      const interval = setInterval(() => {
        setSteps(prev => prev < 4 ? prev + 1 : 4);
      }, 500);
      return () => clearInterval(interval);
    }
  }, [loading]);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError('');
    setSuccess(false);

    if (password !== confirmPassword) {
      setError(t("form.errors.password_mismatch", { defaultValue: "Parollar mos emas" }));
      return;
    }

    if (password.length < 8) {
      setError(t("form.errors.password_length", { defaultValue: "Parol kamida 8 ta belgidan iborat bo'lishi kerak" }));
      return;
    }

    if (passwordStrength < 30) {
      setError(t("form.errors.password_weak", { defaultValue: "Parol juda zaif. Iltimos, kuchliroq parol tanlang" }));
      return;
    }

    setLoading(true);
    setSteps(0);

    const { error } = await signUp(email, password, fullName);

    if (error) {
      setError(error.message);
      setLoading(false);
      setSteps(0);
    } else {
      setSuccess(true);
      setTimeout(() => {
        navigate('/dashboard');
      }, 2500);
    }
  };

  const getStrengthColor = () => {
    if (passwordStrength < 25) return 'bg-red-500';
    if (passwordStrength < 50) return 'bg-orange-500';
    if (passwordStrength < 75) return 'bg-yellow-500';
    return 'bg-green-500';
  };

  const getStrengthText = () => {
    if (passwordStrength < 25)
      return t("form.password_requirements.weak");

    if (passwordStrength < 50)
      return t("form.password_requirements.medium");

    if (passwordStrength < 75)
      return t("form.password_requirements.good");

    return t("form.password_requirements.strong");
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
      <div className="absolute inset-0 bg-gradient-to-br from-pink-500/5 via-orange-500/5 to-purple-500/5"></div>
      <div className="absolute top-0 right-0 w-96 h-96 bg-gradient-to-br from-pink-500/10 to-transparent rounded-full -translate-y-48 translate-x-48"></div>
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-gradient-to-tr from-blue-500/10 to-transparent rounded-full translate-y-48 -translate-x-48"></div>

      <div className="max-w-6xl w-full grid lg:grid-cols-2 gap-12 z-10">
        {/* Left side - Features */}
        <div className="hidden lg:block space-y-8">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="space-y-6"
          >
            <div className="flex items-center gap-3">
              <div className="w-14 h-14 rounded-2xl bg-gradient-to-r from-pink-500 to-rose-500 flex items-center justify-center">
                <Users className="h-7 w-7 text-white" />
              </div>
              <div>
                <h1 className="text-4xl font-bold bg-gradient-to-r from-pink-600 to-purple-600 bg-clip-text text-transparent">
                  {t('brand.title', 'ProblemSolutions')}
                </h1>
                <p className="text-lg text-muted-foreground">{t('brand.subtitle', 'Jamiyat muammolarini hal qilish')}</p>
              </div>
            </div>

            <div className="space-y-4">
              <h2 className="text-3xl font-bold">
                <span className="block">{t("hero.title_line1", "Kelajakni birgalikda")}</span>
                <span className="bg-gradient-to-r from-orange-500 to-amber-500 bg-clip-text text-transparent">
                  {t("hero.title_line2", "quramiz")}
                </span>
              </h2>
              <p className="text-lg text-muted-foreground leading-relaxed">
                {t("hero.description", "Hamkorlikda muammolarni aniqlash, muhokama qilish va hal qilish uchun zamonaviy platformaga qo'shiling.")}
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
              className="p-6 bg-gradient-to-br from-white to-gray-50 dark:from-gray-900 dark:to-gray-800 rounded-2xl border-2 border-gray-100 dark:border-gray-700 shadow-xl"
            >
              <div className="flex items-center gap-4 mb-4">
                <div className="flex -space-x-3">
                  {[1, 2, 3].map((i) => (
                    <div 
                      key={i} 
                      className="w-10 h-10 rounded-full bg-gradient-to-r from-pink-500 to-purple-500 border-2 border-white"
                    ></div>
                  ))}
                </div>
                <div>
                  <div className="flex items-center gap-1">
                    {[1, 2, 3, 4, 5].map((i) => (
                      <Star key={i} className="h-4 w-4 fill-amber-500 text-amber-500" />
                    ))}
                  </div>
                  <p className="text-sm text-muted-foreground">{t("testimonials.recommended", "5,800+ ishtirokchi tavsiya qiladi")}</p>
                </div>
              </div>
              <p className="text-gray-600 dark:text-gray-300 italic">
                {t("testimonials.quote", "“ProblemHub yordamida mahallamizdagi muammoni bir haftada hal qildik. Hamkorlikda ishlash ajoyib!”")}
              </p>
              <div className="flex items-center justify-between mt-4">
                <span className="font-semibold text-gray-800 dark:text-white">{t("testimonials.author", "Aziza Alimova")}</span>
                <BadgeCheck className="h-5 w-5 text-blue-500" />
              </div>
            </motion.div>
          </motion.div>
        </div>

        {/* Right side - Registration Form */}
        <motion.div
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
          className="flex items-center justify-center"
        >
          <Card className="w-full max-w-lg border-2 border-gray-200/50 dark:border-gray-700/50 shadow-2xl overflow-hidden backdrop-blur-sm bg-white/90 dark:bg-gray-900/90">
            <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-pink-500 via-orange-500 to-purple-500"></div>
            
            <CardHeader className="pt-8 pb-6">
              <div className="flex items-center justify-between mb-4">
                <CardTitle className="text-3xl font-bold">{t("form.title", "Ro'yxatdan o'tish",)}</CardTitle>
                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                >
                  <Sparkles className="h-6 w-6 text-amber-500" />
                </motion.div>
              </div>
              <CardDescription className="text-base">
                <span className="flex items-center gap-2">
                  <Clock className="h-4 w-4" />
                  {t("form.takes_time", "3 daqiqa vaqt oladi")}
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
                      <h3 className="text-2xl font-bold mb-2">{t("success.title", "Tabriklaymiz!",)}</h3>
                      <p className="text-muted-foreground">
                        {t("success.description", "Hisobingiz muvaffaqiyatli yaratildi. Jamiyat muammolarini hal qilishga hissa qo'shing.")}
                      </p>
                    </div>
                    
                    {/* Loading animation for redirect */}
                    <div className="space-y-4">
                      <div className="flex justify-center space-x-2">
                        {[0, 1, 2, 3].map((i) => (
                          <motion.div
                            key={i}
                            className="w-2 h-2 bg-gradient-to-r from-pink-500 to-purple-500 rounded-full"
                            animate={{ scale: [1, 1.5, 1] }}
                            transition={{ duration: 0.6, repeat: Infinity, delay: i * 0.1 }}
                          />
                        ))}
                      </div>
                      <p className="text-sm text-muted-foreground">{t("success.redirecting", "Siz asosiy sahifaga yo'naltirilmoqdasiz...")}</p>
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
                    {/* Progress steps for loading state */}
                    {loading && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        className="space-y-4"
                      >
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-2">
                            {[
                              t("registerIndikator:steps.sequence_of_steps.1"),
                              t("registerIndikator:steps.sequence_of_steps.2"),
                              t("registerIndikator:steps.sequence_of_steps.3"),
                              t("registerIndikator:steps.sequence_of_steps.4")
                            ].map((step, index) => (
                              <div key={step} className="flex items-center gap-2">
                                <div className={cn(
                                  "w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium",
                                  index < steps 
                                    ? "bg-gradient-to-r from-green-500 to-emerald-500 text-white"
                                    : "bg-gray-100 dark:bg-gray-800 text-gray-500"
                                )}>
                                  {index < steps ? <CheckCircle className="h-4 w-4" /> : index + 1}
                                </div>
                                <span className={cn(
                                  "text-sm hidden sm:block",
                                  index < steps ? "text-green-600 font-medium" : "text-muted-foreground"
                                )}>
                                  {step}
                                </span>
                                {index < 3 && (
                                  <div className={cn(
                                    "w-8 h-0.5",
                                    index < steps 
                                      ? "bg-gradient-to-r from-green-500 to-emerald-500"
                                      : "bg-gray-200 dark:bg-gray-700"
                                  )} />
                                )}
                              </div>
                            ))}
                          </div>
                        </div>
                      </motion.div>
                    )}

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
                            <p className="text-sm text-red-700 dark:text-red-300">{error}</p>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>

                    {/* Form Fields */}
                    <div className="grid md:grid-cols-2 gap-6">
                      {/* Full Name */}
                      <div className="space-y-3">
                        <Label htmlFor="fullName" className="flex items-center gap-2">
                          <User className="h-4 w-4" />
                          {t("form.full_name", "To'liq ism")}
                        </Label>
                        <motion.div
                          whileFocus={{ scale: 1.01 }}
                          className="relative"
                        >
                          <Input
                            id="fullName"
                            type="text"
                            placeholder={t("form.full_name_placeholder", "Ismingiz va familiyangiz")}
                            value={fullName}
                            onChange={(e) => setFullName(e.target.value)}
                            onFocus={() => setActiveField('fullName')}
                            onBlur={() => setActiveField(null)}
                            required
                            className={cn(
                             "h-12 pl-11 transition-all duration-300",
                              activeField === 'fullName' && "border-2 border-primary shadow-lg shadow-primary/20"
                            )}
                            disabled={loading}
                          />
                          <User className={cn(
                            "absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 transition-colors duration-300",
                            activeField === 'fullName' ? "text-primary" : "text-gray-400"
                          )} />
                        </motion.div>
                      </div>

                      {/* Email */}
                      <div className="space-y-3">
                        <Label htmlFor="email" className="flex items-center gap-2">
                          <Mail className="h-4 w-4" />
                          {t("form.email", "Email")}
                        </Label>
                        <motion.div
                          whileFocus={{ scale: 1.01 }}
                          className="relative"
                        >
                          <Input
                            id="email"
                            type="email"
                            placeholder={t("form.email_placeholder", "email@example.com")}
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            onFocus={() => setActiveField('email')}
                            onBlur={() => setActiveField(null)}
                            required
                            className={cn(
                              "h-12 pl-11 transition-all duration-300",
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
                    </div>

                    {/* Password */}
                    <div className="space-y-3">
                      <Label htmlFor="password" className="flex items-center gap-2">
                        <Lock className="h-4 w-4" />
                        {t("form.password", "Parol")}
                      </Label>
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
                            "h-12 pl-11 pr-11 transition-all duration-300",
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
                        >
                          {showPassword ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
                        </button>
                      </motion.div>

                      {/* Password strength meter */}
                      {password && (
                        <motion.div
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: 'auto' }}
                          className="space-y-2"
                        >
                          <div className="flex justify-between items-center">
                            <span className="text-xs text-muted-foreground">{t("form.password_requirements.label", "Parol kuchliligi:")}</span>
                            <span className={cn(
                              "text-xs font-medium",
                              passwordStrength < 25 ? "text-red-500" :
                              passwordStrength < 50 ? "text-orange-500" :
                              passwordStrength < 75 ? "text-yellow-500" : "text-green-500"
                            )}>
                              {getStrengthText()}
                            </span>
                          </div>
                          <div className="h-2 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden">
                            <motion.div
                              className={cn("h-full rounded-full", getStrengthColor())}
                              initial={{ width: 0 }}
                              animate={{ width: `${passwordStrength}%` }}
                              transition={{ duration: 0.5 }}
                            />
                          </div>
                          <div className="grid grid-cols-4 gap-2 mt-3">
                            {[
                              t("registerIndikator:password_requirements.r1"),
                              t("registerIndikator:password_requirements.r2"),
                              t("registerIndikator:password_requirements.r3"),
                              t("registerIndikator:password_requirements.r4")
                            ].map((req, index) => (
                              <div key={index} className="flex items-center gap-1">
                                <div
                                  className={cn(
                                    "w-2 h-2 rounded-full",
                                    passwordStrength >= (index + 1) * 25
                                      ? getStrengthColor()
                                      : "bg-gray-300"
                                  )}
                                />
                                <span className="text-xs text-muted-foreground">{req}</span>
                              </div>
                            ))}
                          </div>
                        </motion.div>
                      )}
                    </div>

                    {/* Confirm Password */}
                    <div className="space-y-3">
                      <Label htmlFor="confirmPassword" className="flex items-center gap-2">
                        <Shield className="h-4 w-4" />
                        {t("form.confirm_password", "Parolni tasdiqlash")}
                      </Label>
                      <motion.div
                        whileFocus={{ scale: 1.01 }}
                        className="relative"
                      >
                        <Input
                          id="confirmPassword"
                          type={showConfirmPassword ? "text" : "password"}
                          placeholder="••••••••"
                          value={confirmPassword}
                          onChange={(e) => setConfirmPassword(e.target.value)}
                          onFocus={() => setActiveField('confirmPassword')}
                          onBlur={() => setActiveField(null)}
                          required
                          className={cn(
                            "h-12 pl-11 pr-11 transition-all duration-300",
                            activeField === 'confirmPassword' && "border-2 border-primary shadow-lg shadow-primary/20"
                          )}
                          disabled={loading}
                        />
                        <Shield className={cn(
                          "absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 transition-colors duration-300",
                          activeField === 'confirmPassword' ? "text-primary" : "text-gray-400"
                        )} />
                        <button
                          type="button"
                          onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                          className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600"
                        >
                          {showConfirmPassword ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
                        </button>
                      </motion.div>
                      
                      {/* Password match indicator */}
                      {password && confirmPassword && (
                        <motion.div
                          initial={{ opacity: 0, scale: 0.9 }}
                          animate={{ opacity: 1, scale: 1 }}
                          className="flex items-center gap-2"
                        >
                          {password === confirmPassword ? (
                            <>
                              <CheckCircle className="h-4 w-4 text-green-500" />
                              <span className="text-xs text-green-600 font-medium">{t("password_match.match", "Parollar mos keladi")}</span>
                            </>
                          ) : (
                            <>
                              <AlertCircle className="h-4 w-4 text-red-500" />
                              <span className="text-xs text-red-600 font-medium">{t("password_match.no_match", "Parollar mos kelmaydi")}</span>
                            </>
                          )}
                        </motion.div>
                      )}
                    </div>

                    {/* Terms and Conditions */}
                    <div className="flex items-start gap-3 p-4 bg-gradient-to-r from-blue-50 to-indigo-50 dark:from-blue-900/20 dark:to-indigo-900/20 rounded-xl">
                      <div className="w-10 h-10 rounded-lg bg-gradient-to-r from-blue-500 to-indigo-500 flex items-center justify-center flex-shrink-0">
                        <Shield className="h-5 w-5 text-white" />
                      </div>
                      <div>
                        <p className="text-sm text-gray-600 dark:text-gray-300">
                          {t("form.by_registering", "Ro'yhatdan o'tish orqali siz")}{' '}
                          <Link to="/terms" className="text-primary hover:underline font-medium">
                            {t("form.terms_of_use", "Foydalanish shartlari")}
                          </Link>{' '}
                          {t("form.or", "va")}{' '}
                          <Link to="/privacy" className="text-primary hover:underline font-medium">
                            {t("form.privacy_policy", "Maxfiylik siyosati")}
                          </Link>{' '}
                          {t("form.agree", "ga rozilik bildirasiz.")}
                        </p>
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
                        <div className="absolute inset-0 bg-gradient-to-r from-pink-500 via-orange-500 to-purple-500 group-hover:from-pink-600 group-hover:via-orange-600 group-hover:to-purple-600 transition-all duration-300" />
                        <div className="absolute inset-0 bg-gradient-to-r from-pink-600 via-orange-600 to-purple-600 opacity-0 group-hover:opacity-100 transition-all duration-300" />
                        <span className="relative z-10 flex items-center justify-center gap-3">
                          {loading ? (
                            <>
                              <motion.div
                                animate={{ rotate: 360 }}
                                transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                                className="h-5 w-5 rounded-full border-2 border-white border-t-transparent"
                              />
                              {t("form.registering", "Ro'yxatdan o'tilmoqda...")}
                            </>
                          ) : (
                            <>
                              {t("form.register_button", "Ro'yxatdan o'tish")}
                              <ChevronRight className="h-5 w-5 group-hover:translate-x-1 transition-transform" />
                            </>
                          )}
                        </span>
                      </Button>
                    </motion.div>

                    {/* Login Link */}
                    <div className="text-center pt-4 border-t border-gray-200 dark:border-gray-700">
                      <p className="text-sm text-muted-foreground">
                        {t("form.have_an_account", "Allaqachon hisobingiz bormi?")}{' '}
                        <Link 
                          to="/login" 
                          className="text-primary hover:underline font-semibold inline-flex items-center gap-1 group"
                        >
                          {t("form.login_link", "Kirish")}
                          <ChevronRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
                        </Link>
                      </p>
                    </div>

                    {/* Social Login (Optional) */}
                    <div className="relative">
                      <div className="absolute inset-0 flex items-center">
                        <div className="w-full border-t border-gray-200 dark:border-gray-700"></div>
                      </div>
                      <div className="relative flex justify-center text-sm">
                        <span className="px-4 bg-white dark:bg-gray-900 text-muted-foreground">
                          {t("form.or_continue_with", "yoki bilan davom eting")}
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
                        >
                          <span className="flex items-center gap-2">
                            <span className={`bg-gradient-to-r ${social.color} bg-clip-text text-transparent font-bold`}>
                              {social.icon}
                            </span>
                            {social.name}
                          </span>
                        </Button>
                      ))}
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