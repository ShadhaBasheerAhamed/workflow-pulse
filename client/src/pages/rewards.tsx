import { DashboardLayout } from "@/components/layout/dashboard-layout";
import { GlassCard } from "@/components/ui/glass-card";
import { Button } from "@/components/ui/button";
import { useStore } from "@/lib/store";
import { motion } from "framer-motion";
import { Trophy, Star, Target, Crown, Gift, Zap } from "lucide-react";
import { Progress } from "@/components/ui/progress";

export default function RewardsPage() {
  const { currentUser } = useStore();

  if (!currentUser) return null;

  const nextLevelPoints = 2000;
  const progress = (currentUser.points / nextLevelPoints) * 100;

  const badges = [
    { id: 1, name: "Early Bird", icon: Zap, color: "text-yellow-400", bg: "bg-yellow-400/20", unlocked: true },
    { id: 2, name: "Task Master", icon: Target, color: "text-primary", bg: "bg-primary/20", unlocked: true },
    { id: 3, name: "Streak King", icon: Crown, color: "text-accent", bg: "bg-accent/20", unlocked: true },
    { id: 4, name: "Top Performer", icon: Star, color: "text-secondary", bg: "bg-secondary/20", unlocked: false },
  ];

  const shopItems = [
    { id: 1, name: "Amazon Gift Card ($10)", cost: 1500, image: "https://images.unsplash.com/photo-1625772451936-385882d57309?w=300&q=80" },
    { id: 2, name: "Coffee Voucher", cost: 500, image: "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=300&q=80" },
    { id: 3, name: "Extra WFH Day", cost: 3000, image: "https://images.unsplash.com/photo-1593642632823-8f78536788c6?w=300&q=80" },
  ];

  return (
    <DashboardLayout>
      <header className="mb-8">
        <motion.h1 
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="text-3xl font-display font-bold text-white"
        >
          Rewards & Achievements
        </motion.h1>
        <p className="text-muted-foreground">Redeem your hard-earned points.</p>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Main Progress */}
        <GlassCard className="lg:col-span-2 p-8 relative overflow-hidden">
          <div className="absolute top-0 right-0 p-8 opacity-10">
            <Trophy className="h-64 w-64 text-yellow-400" />
          </div>
          
          <div className="relative z-10">
            <div className="flex items-center gap-4 mb-6">
              <div className="h-16 w-16 rounded-full bg-yellow-400/20 flex items-center justify-center border border-yellow-400/50">
                <Trophy className="h-8 w-8 text-yellow-400" />
              </div>
              <div>
                <h2 className="text-2xl font-bold text-white">Level 5</h2>
                <p className="text-yellow-400 font-medium">Gold Member</p>
              </div>
            </div>

            <div className="space-y-2 mb-6">
              <div className="flex justify-between text-sm">
                <span className="text-white">Progress to Level 6</span>
                <span className="text-muted-foreground">{currentUser.points} / {nextLevelPoints} pts</span>
              </div>
              <Progress value={progress} className="h-3 bg-white/10" />
            </div>

            <div className="grid grid-cols-3 gap-4">
               <div className="bg-white/5 rounded-lg p-4 text-center border border-white/5">
                 <p className="text-2xl font-bold text-white">{currentUser.points}</p>
                 <p className="text-xs text-muted-foreground">Available Points</p>
               </div>
               <div className="bg-white/5 rounded-lg p-4 text-center border border-white/5">
                 <p className="text-2xl font-bold text-white">{currentUser.streak}</p>
                 <p className="text-xs text-muted-foreground">Day Streak</p>
               </div>
               <div className="bg-white/5 rounded-lg p-4 text-center border border-white/5">
                 <p className="text-2xl font-bold text-white">12</p>
                 <p className="text-xs text-muted-foreground">Badges Earned</p>
               </div>
            </div>
          </div>
        </GlassCard>

        {/* Badges */}
        <GlassCard className="p-6">
          <h3 className="text-lg font-bold text-white mb-4">Recent Badges</h3>
          <div className="grid grid-cols-2 gap-4">
            {badges.map(badge => (
              <div key={badge.id} className={`p-4 rounded-xl flex flex-col items-center justify-center text-center gap-2 border transition-all ${badge.unlocked ? 'border-white/10 bg-white/5' : 'border-white/5 bg-black/20 opacity-50 grayscale'}`}>
                <div className={`h-10 w-10 rounded-full flex items-center justify-center ${badge.bg} ${badge.color}`}>
                  <badge.icon className="h-5 w-5" />
                </div>
                <span className="text-xs font-medium text-white">{badge.name}</span>
              </div>
            ))}
          </div>
        </GlassCard>
      </div>

      {/* Rewards Shop */}
      <h3 className="text-xl font-bold text-white mt-12 mb-6">Redeem Points</h3>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {shopItems.map(item => (
          <GlassCard key={item.id} className="p-0 overflow-hidden group hover:border-primary/50 transition-all">
            <div className="h-40 w-full overflow-hidden">
              <img src={item.image} alt={item.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
            </div>
            <div className="p-5">
              <h4 className="font-bold text-white mb-1">{item.name}</h4>
              <div className="flex items-center justify-between mt-4">
                <span className="text-secondary font-bold flex items-center gap-1">
                  <Zap className="h-4 w-4" /> {item.cost} pts
                </span>
                <Button 
                  size="sm" 
                  disabled={currentUser.points < item.cost}
                  className={currentUser.points >= item.cost ? "bg-primary hover:bg-primary/90 text-white" : "bg-white/10 text-muted-foreground"}
                >
                  Redeem
                </Button>
              </div>
            </div>
          </GlassCard>
        ))}
      </div>
    </DashboardLayout>
  );
}
