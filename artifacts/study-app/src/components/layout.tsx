import { Link, useLocation } from "wouter";
import { Plane, LayoutDashboard, Target, Activity, Settings, User, BookOpen } from "lucide-react";
import { useHealthCheck } from "@workspace/api-client-react";

export function AppLayout({ children }: { children: React.ReactNode }) {
  const [location] = useLocation();

  const navItems = [
    { href: "/", label: "Dashboard", icon: LayoutDashboard },
    { href: "/progress", label: "Progress", icon: Activity },
  ];

  const mobileNavItems = [
    { href: "/", label: "Home", icon: LayoutDashboard },
    { href: "#", label: "Study", icon: BookOpen },
    { href: "/progress", label: "Progress", icon: Activity },
    { href: "#", label: "Profile", icon: User },
  ];

  return (
    <div className="min-h-[100dvh] bg-background text-foreground flex flex-col md:flex-row font-sans selection:bg-primary/20 selection:text-primary">
      {/* Desktop Sidebar */}
      <aside className="hidden md:flex w-64 border-r border-border bg-card flex-col shrink-0">
        <div className="p-8 pb-4 flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center text-primary shrink-0">
            <Plane className="w-6 h-6" />
          </div>
          <div className="font-bold text-xl tracking-tight text-foreground">Skymax Study</div>
        </div>

        <nav className="p-4 space-y-2 flex-1 mt-4">
          {navItems.map((item) => {
            const isActive = location === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 ${
                  isActive
                    ? "bg-primary/10 text-primary font-medium"
                    : "text-muted-foreground hover:bg-secondary/50 hover:text-foreground"
                }`}
              >
                <item.icon className="w-5 h-5" />
                <span>{item.label}</span>
              </Link>
            );
          })}
        </nav>

        <div className="p-4">
          <div className="flex items-center gap-3 px-4 py-3 rounded-xl bg-secondary/30">
            <div className="w-10 h-10 rounded-full bg-background flex items-center justify-center border border-border shadow-sm">
              <User className="w-5 h-5 text-muted-foreground" />
            </div>
            <div className="text-sm">
              <div className="font-medium text-foreground">Cadet Pilot</div>
              <div className="text-xs text-muted-foreground">Skymax Aviation</div>
            </div>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col min-w-0 h-[100dvh] overflow-hidden pb-16 md:pb-0">
        {children}
      </main>

      {/* Mobile Bottom Nav */}
      <nav className="md:hidden fixed bottom-0 left-0 right-0 bg-card border-t border-border flex items-center justify-around p-2 pb-safe shadow-[0_-4px_6px_-1px_rgba(0,0,0,0.05)] z-50">
        {mobileNavItems.map((item) => {
          const isActive = location === item.href;
          return (
            <Link
              key={item.label}
              href={item.href}
              className={`flex flex-col items-center gap-1 p-2 rounded-lg transition-colors ${
                isActive ? "text-primary" : "text-muted-foreground hover:text-foreground"
              }`}
            >
              <div className={`p-1.5 rounded-full ${isActive ? "bg-primary/10" : ""}`}>
                <item.icon className="w-5 h-5" />
              </div>
              <span className="text-[10px] font-medium">{item.label}</span>
            </Link>
          );
        })}
      </nav>
    </div>
  );
}