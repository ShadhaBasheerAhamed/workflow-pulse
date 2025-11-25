import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Bell, CheckCircle, Info, AlertTriangle, XCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useStore } from "@/lib/store";
import { cn } from "@/lib/utils";
import { formatDistanceToNow } from "date-fns";

export function NotificationPopover() {
  const { notifications, markAllRead } = useStore();
  const unreadCount = notifications.filter(n => !n.read).length;

  return (
    <Popover>
      <PopoverTrigger asChild>
        <Button size="icon" variant="ghost" className="relative rounded-full hover:bg-white/10">
          <Bell className="h-6 w-6 text-white" />
          {unreadCount > 0 && (
            <span className="absolute top-1 right-1 h-2.5 w-2.5 rounded-full bg-secondary border border-[#0a0a10] animate-pulse" />
          )}
        </Button>
      </PopoverTrigger>
      <PopoverContent className="w-80 p-0 bg-[#0a0a10] border-white/10 text-white" align="end">
        <div className="flex items-center justify-between p-4 border-b border-white/10">
          <h4 className="font-semibold">Notifications</h4>
          {unreadCount > 0 && (
            <button onClick={markAllRead} className="text-xs text-primary hover:text-primary/80">
              Mark all read
            </button>
          )}
        </div>
        <ScrollArea className="h-[300px]">
          {notifications.length === 0 ? (
            <div className="p-8 text-center text-muted-foreground">
              <Bell className="h-8 w-8 mx-auto mb-2 opacity-20" />
              <p className="text-sm">No notifications yet</p>
            </div>
          ) : (
            <div className="flex flex-col">
              {notifications.map((n) => (
                <div 
                  key={n.id} 
                  className={cn(
                    "p-4 border-b border-white/5 flex gap-3 hover:bg-white/5 transition-colors",
                    !n.read && "bg-white/5"
                  )}
                >
                  <div className={cn(
                    "h-8 w-8 rounded-full flex items-center justify-center shrink-0",
                    n.type === 'success' ? "bg-green-500/20 text-green-500" :
                    n.type === 'warning' ? "bg-yellow-500/20 text-yellow-500" :
                    n.type === 'error' ? "bg-red-500/20 text-red-500" :
                    "bg-blue-500/20 text-blue-500"
                  )}>
                    {n.type === 'success' ? <CheckCircle className="h-4 w-4" /> :
                     n.type === 'warning' ? <AlertTriangle className="h-4 w-4" /> :
                     n.type === 'error' ? <XCircle className="h-4 w-4" /> :
                     <Info className="h-4 w-4" />}
                  </div>
                  <div>
                    <h5 className="text-sm font-medium text-white">{n.title}</h5>
                    <p className="text-xs text-muted-foreground mb-1">{n.message}</p>
                    <span className="text-[10px] text-muted-foreground/50">
                      {formatDistanceToNow(n.timestamp, { addSuffix: true })}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </ScrollArea>
      </PopoverContent>
    </Popover>
  );
}
