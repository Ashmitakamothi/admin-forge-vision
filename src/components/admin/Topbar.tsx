import { Search, Bell, Plus, ChevronDown } from "lucide-react";
import { Button } from "@/components/ui/button";

export function Topbar() {
  return (
    <header className="sticky top-0 z-30 flex h-16 items-center gap-4 border-b border-border bg-card px-6">
      <div className="relative flex-1 max-w-xl">
        <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
        <input
          type="search"
          placeholder="Search users, courses, payments…"
          className="h-9 w-full rounded-full border border-transparent bg-secondary pl-9 pr-4 text-sm text-foreground placeholder:text-muted-foreground focus:border-border focus:bg-card focus:outline-none focus:ring-2 focus:ring-gold/30"
        />
      </div>

      <div className="ml-auto flex items-center gap-2">
        <Button variant="gold" size="sm" className="hidden md:inline-flex">
          <Plus className="h-4 w-4" /> Create Course
        </Button>

        <button className="relative inline-flex h-9 w-9 items-center justify-center rounded-md text-muted-foreground hover:bg-accent hover:text-foreground">
          <Bell className="h-4 w-4" />
          <span className="absolute top-1.5 right-1.5 h-2 w-2 rounded-full bg-gold ring-2 ring-card" />
        </button>

        <div className="ml-1 flex items-center gap-2 rounded-md px-1.5 py-1 hover:bg-accent cursor-pointer">
          <div className="flex h-8 w-8 items-center justify-center rounded-full bg-gradient-to-br from-foreground to-muted-foreground text-xs font-semibold text-background">
            AS
          </div>
          <div className="hidden md:block text-left">
            <div className="text-xs font-semibold leading-tight">Aarav Shah</div>
            <div className="text-[10px] text-muted-foreground leading-tight">Super Admin</div>
          </div>
          <ChevronDown className="h-3.5 w-3.5 text-muted-foreground hidden md:block" />
        </div>
      </div>
    </header>
  );
}
