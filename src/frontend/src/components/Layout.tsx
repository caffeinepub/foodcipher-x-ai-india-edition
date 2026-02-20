import { Outlet, useNavigate } from '@tanstack/react-router';
import { Menu, Moon, Sun, Accessibility, MessageCircle } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';
import { useTheme } from '../contexts/ThemeContext';
import { useAccessibility } from '../contexts/AccessibilityContext';
import { Button } from './ui/button';
import { Sheet, SheetContent, SheetTrigger } from './ui/sheet';
import LanguageSelector from './LanguageSelector';

export default function Layout() {
  const { t } = useLanguage();
  const { isDark, toggleTheme } = useTheme();
  const { isAccessibilityMode, toggleAccessibility } = useAccessibility();
  const navigate = useNavigate();

  const navItems = [
    { label: t('home'), path: '/' },
    { label: t('education'), path: '/education' },
    { label: t('layout.askAI'), path: '/chatbot', icon: MessageCircle },
    { label: t('heatMap'), path: '/heat-map' },
    { label: t('helplines'), path: '/helplines' },
    { label: t('healthProfile'), path: '/health-profile' },
  ];

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="container flex h-16 items-center justify-between">
          <div className="flex items-center gap-4">
            <Sheet>
              <SheetTrigger asChild>
                <Button variant="ghost" size="icon" className="md:hidden">
                  <Menu className="h-5 w-5" />
                </Button>
              </SheetTrigger>
              <SheetContent side="left">
                <nav className="flex flex-col gap-4 mt-8">
                  {navItems.map((item) => (
                    <Button
                      key={item.path}
                      variant="ghost"
                      className="justify-start gap-2"
                      onClick={() => navigate({ to: item.path })}
                    >
                      {item.icon && <item.icon className="h-4 w-4" />}
                      {item.label}
                    </Button>
                  ))}
                </nav>
              </SheetContent>
            </Sheet>

            <button onClick={() => navigate({ to: '/' })} className="flex items-center gap-2">
              <img src="/assets/generated/logo.dim_256x256.png" alt="Logo" className="h-10 w-10" />
              <span className="font-bold text-lg hidden sm:inline-block text-primary">
                {t('appName')}
              </span>
            </button>
          </div>

          <nav className="hidden md:flex items-center gap-2">
            {navItems.map((item) => (
              <Button
                key={item.path}
                variant="ghost"
                onClick={() => navigate({ to: item.path })}
                className="gap-2"
              >
                {item.icon && <item.icon className="h-4 w-4" />}
                {item.label}
              </Button>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <LanguageSelector />
            <Button variant="ghost" size="icon" onClick={toggleTheme} title={t('darkMode')}>
              {isDark ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
            </Button>
            <Button
              variant="ghost"
              size="icon"
              onClick={toggleAccessibility}
              title={t('accessibilityMode')}
              className={isAccessibilityMode ? 'bg-accent' : ''}
            >
              <Accessibility className="h-5 w-5" />
            </Button>
          </div>
        </div>
      </header>

      <main className="flex-1">
        <Outlet />
      </main>

      <footer className="border-t py-6 bg-muted/30">
        <div className="container text-center text-sm text-muted-foreground">
          <p>
            © {new Date().getFullYear()} {t('appName')} - India Edition
          </p>
          <p className="mt-2">
            {t('builtWithLove')}{' '}
            <a
              href={`https://caffeine.ai/?utm_source=Caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(
                window.location.hostname
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              className="text-primary hover:underline"
            >
              caffeine.ai
            </a>
          </p>
        </div>
      </footer>
    </div>
  );
}
