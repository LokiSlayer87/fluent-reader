import { Link, useLocation } from "react-router-dom";
import { BookOpen, Library, GraduationCap, Home, Sun, Moon } from "lucide-react";
import { useTheme } from "@/hooks/use-theme";

const NAV_ITEMS = [
  { path: "/", icon: Home, label: "Home" },
  { path: "/library", icon: Library, label: "Library" },
  { path: "/vocabulary", icon: GraduationCap, label: "Vocabulary" },
];

export default function AppNav() {
  const { pathname } = useLocation();
  const { theme, toggleTheme } = useTheme();

  if (pathname.startsWith("/read/")) return null;

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-50 border-t border-border bg-background/95 backdrop-blur-md md:top-0 md:bottom-auto">
      <div className="mx-auto flex max-w-5xl items-center justify-between px-4 md:px-8">
        {/* Logo - desktop only */}
        <Link to="/" className="hidden items-center gap-2 py-4 md:flex">
          <BookOpen className="h-6 w-6 text-primary" />
          <span className="text-lg font-semibold text-foreground">LinguaFlow</span>
        </Link>

        {/* Nav items */}
        <div className="flex flex-1 items-center justify-around md:flex-none md:gap-1">
          {NAV_ITEMS.map(({ path, icon: Icon, label }) => {
            const isActive = pathname === path;
            return (
              <Link
                key={path}
                to={path}
                className={`flex flex-col items-center gap-1 px-4 py-3 text-xs font-medium transition-colors md:flex-row md:gap-2 md:rounded-lg md:px-4 md:py-2 md:text-sm ${
                  isActive
                    ? "text-primary"
                    : "text-muted-foreground hover:text-foreground"
                }`}
              >
                <Icon className="h-5 w-5" />
                <span>{label}</span>
              </Link>
            );
          })}
        </div>

        {/* Theme toggle */}
        <button
          onClick={toggleTheme}
          className="rounded-lg p-2 text-muted-foreground transition-colors hover:text-foreground"
          aria-label="Toggle dark mode"
        >
          {theme === "dark" ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
        </button>
      </div>
    </nav>
  );
}
