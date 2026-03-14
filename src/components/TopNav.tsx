import { SidebarTrigger } from "@/components/ui/sidebar";
import { Bell, User } from "lucide-react";
import { Button } from "@/components/ui/button";

const TopNav = () => {
  return (
    <header className="h-16 border-b border-border/50 bg-card/80 backdrop-blur-md flex items-center justify-between px-6 sticky top-0 z-10">
      <div className="flex items-center gap-3">
        <SidebarTrigger className="text-muted-foreground" />
        <h1 className="text-lg font-semibold text-foreground tracking-tight hidden sm:block">
          Dashboard
        </h1>
      </div>
      <div className="flex items-center gap-2">
        <Button variant="ghost" size="icon" className="text-muted-foreground">
          <Bell className="h-[18px] w-[18px]" strokeWidth={1.5} />
        </Button>
        <div className="w-9 h-9 rounded-xl bg-secondary flex items-center justify-center">
          <User className="h-[18px] w-[18px] text-muted-foreground" strokeWidth={1.5} />
        </div>
      </div>
    </header>
  );
};

export default TopNav;
