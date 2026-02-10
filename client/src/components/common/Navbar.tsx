import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Menu, X, Moon, Sun, Bell, User } from 'lucide-react';
import { useState } from 'react';
import { useTheme } from '@/context/ThemeContext';
import { useAuth } from '@/context/AuthContext';
import { useTranslation } from 'react-i18next';

export const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const { theme, toggleTheme } = useTheme();
  const { user, profile } = useAuth();

  const { i18n, t } = useTranslation("navbar"); // namespace
  const currentLanguage = i18n.language;

  function changeLanguage(lang: string) {
    i18n.changeLanguage(lang);
  }
  
  return (
    <nav className="navbar-glass fixed top-0 left-0 right-0 z-50 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">

          {/* Logo */}
          <Link to="/" className="flex items-center space-x-2">
            <div className="w-10 h-10 rounded-xl gradient-primary flex items-center justify-center shadow-lg shadow-primary/30">
              <span className="text-white font-bold text-xl">P</span>
            </div>
            <span className="text-2xl font-bold text-gradient">
              ProblemSolutions
            </span>
          </Link>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-8">
            <Link to="/" className="text-foreground hover:text-primary font-medium">
              {t("home")}
            </Link>

            <Link to="/issues" className="text-foreground hover:text-primary font-medium">
              {t("issues")}
            </Link>

            {user && (
              <Link to="/issues/new" className="text-foreground hover:text-primary font-medium">
                {t("createIssue")}
              </Link>
            )}

            {/* Language Switcher */}
            <div className="hidden md:flex items-center space-x-8">
              <div className="flex gap-2 bg-white/80 backdrop-blur-sm rounded-full p-1 shadow-lg">
                {['uz', 'ru', 'en'].map((lang) => (
                  <button
                    key={lang}
                    onClick={() => changeLanguage(lang)}
                    className={`px-3 py-1 rounded-full text-sm font-medium transition-all ${
                      currentLanguage === lang
                        ? 'bg-gradient-to-r from-pink-500 to-rose-500 text-white'
                        : 'text-gray-700 hover:bg-gray-100'
                    }`}
                  >
                    {lang.toUpperCase()}
                  </button>
                ))}
              </div>
            </div>

            {/* Theme Switch */}
            <Button variant="ghost" size="icon" onClick={toggleTheme}>
              {theme === 'light' ? (
                <Moon className="h-5 w-5 text-primary" />
              ) : (
                <Sun className="h-5 w-5 text-primary" />
              )}
            </Button>

            {/* Auth Controls */}
            {user ? (
              <>
                <Link to="/notifications">
                  <Button variant="ghost" size="icon">
                    <Bell className="h-5 w-5" />
                  </Button>
                </Link>
                <Link to="/profile">
                  <Button variant="ghost" size="icon">
                    <User className="h-5 w-5" />
                  </Button>
                </Link>
                {profile?.role === 'admin' && (
                  <Link to="/admin">
                    <Button variant="outline">{t("admin")}</Button>
                  </Link>
                )}
              </>
            ) : (
              <>
                <Link to="/login">
                  <Button variant="outline" className="hover:border-primary">
                    {t("login")}
                  </Button>
                </Link>
                <Link to="/register">
                  <Button className="gradient-primary text-white border-0 shadow-lg shadow-primary/30">
                    {t("register")}
                  </Button>
                </Link>
              </>
            )}
          </div>

          {/* Mobile Buttons */}
          <div className="md:hidden flex items-center space-x-2">
            <Button variant="ghost" size="icon" onClick={toggleTheme}>
              {theme === 'light' ? <Moon className="h-5 w-5" /> : <Sun className="h-5 w-5" />}
            </Button>
            <Button variant="ghost" size="icon" onClick={() => setIsOpen(!isOpen)}>
              {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </Button>
          </div>

        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden border-t border-border">
          <div className="px-4 pt-4 pb-6 space-y-4">

            <Link to="/" onClick={() => setIsOpen(false)} className="block font-medium">
              {t("home")}
            </Link>

            <Link to="/issues" onClick={() => setIsOpen(false)} className="block font-medium">
              {t("issues")}
            </Link>

            {user ? (
              <>
                <Link to="/issues/new" onClick={() => setIsOpen(false)}>
                  <Button className="w-full">{t("createIssue")}</Button>
                </Link>

                <Link to="/profile" onClick={() => setIsOpen(false)}>
                  <Button variant="outline" className="w-full">{t("profile")}</Button>
                </Link>
              </>
            ) : (
              <>
                <Link to="/login" onClick={() => setIsOpen(false)}>
                  <Button variant="outline" className="w-full">{t("login")}</Button>
                </Link>

                <Link to="/register" onClick={() => setIsOpen(false)}>
                  <Button className="w-full gradient-primary text-white border-0">
                    {t("register")}
                  </Button>
                </Link>
              </>
            )}

          </div>
        </div>
      )}
    </nav>
  );
};
export default Navbar;