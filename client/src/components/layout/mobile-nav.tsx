import { Link, useLocation } from "wouter";
import { LayoutDashboard, CheckSquare, Award, User, Users } from "lucide-react";
import { cn } from "@/lib/utils";

export function MobileNav() {
  const [location] = useLocation();

  const navItems = [
    { icon: LayoutDashboard, label: "Home", href: "/dashboard" },
    { icon: CheckSquare, label: "Tasks", href: "/tasks" },
    { icon: Users, label: "Manage", href: "/management" },
    { icon: Award, label: "Rewards", href: "/rewards" },
    { icon: User, label: "Profile", href: "/profile" },
  ];

  return (
    <div className="fixed bottom-0 left-0 right-0 z-50 p-4 md:hidden">
      <div className="glass-card mx-auto flex max-w-md items-center justify-around rounded-full border-white/10 bg-black/60 px-4 py-3 shadow-2xl backdrop-blur-xl">
        {navItems.map((item) => {
          const isActive = location === item.href;
          return (
            <Link key={item.href} href={item.href}>
              <div className={cn(
                "flex flex-col items-center gap-1 transition-colors px-2",
                isActive ? "text-primary" : "text-muted-foreground hover:text-white"
              )}>
                <item.icon className={cn("h-5 w-5", isActive && "drop-shadow-[0_0_8px_rgba(99,91,255,0.5)]")} />
                <span className="text-[9px] font-medium">{item.label}</span>
              </div>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
