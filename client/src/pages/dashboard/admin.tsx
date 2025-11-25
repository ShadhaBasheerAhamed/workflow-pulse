import { DashboardLayout } from "@/components/layout/dashboard-layout";
import { GlassCard } from "@/components/ui/glass-card";
import { useStore } from "@/lib/store";
import { motion } from "framer-motion";
import { Users, CheckCircle, Activity, Trophy, Bell, Plus } from "lucide-react";
import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer, AreaChart, Area } from 'recharts';

const data = [
  { name: 'Mon', points: 4000 },
  { name: 'Tue', points: 3000 },
  { name: 'Wed', points: 2000 },
  { name: 'Thu', points: 2780 },
  { name: 'Fri', points: 1890 },
  { name: 'Sat', points: 2390 },
  { name: 'Sun', points: 3490 },
];

const liveFeed = [
  { id: 1, text: "Rohit completed Support Task", points: "+5 pts", time: "2m ago", type: "task" },
  { id: 2, text: "Priya marked PRESENT", points: "", time: "5m ago", type: "attendance" },
  { id: 3, text: "Aisha added extra task", points: "", time: "12m ago", type: "admin" },
  { id: 4, text: "Rahul hit a 7-day streak!", points: "🔥", time: "15m ago", type: "gamification" },
];

export default function AdminDashboard() {
  const { currentUser } = useStore();

  return (
    <DashboardLayout>
      <header className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-3xl font-display font-bold text-white">Admin Overview</h1>
          <p className="text-muted-foreground">Real-time system monitoring</p>
        </div>
        <div className="flex gap-3">
          <GlassCard className="p-2 rounded-full hover:bg-white/10 cursor-pointer">
             <Plus className="h-6 w-6 text-primary" />
          </GlassCard>
          <GlassCard className="p-2 rounded-full hover:bg-white/10">
             <Bell className="h-6 w-6 text-white" />
          </GlassCard>
        </div>
      </header>

      {/* Top Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
        {[
          { label: "Total Employees", value: "124", icon: Users, color: "text-primary" },
          { label: "Present Today", value: "98", icon: CheckCircle, color: "text-secondary" },
          { label: "Total Points", value: "45.2k", icon: Activity, color: "text-accent" },
          { label: "Top Dept", value: "Sales", icon: Trophy, color: "text-yellow-400" },
        ].map((stat, idx) => (
          <GlassCard key={idx} className="p-4 flex flex-col justify-between h-32 relative overflow-hidden group hover:-translate-y-1 transition-transform">
             <div className={`absolute top-[-10px] right-[-10px] p-4 rounded-full bg-white/5 group-hover:scale-110 transition-transform ${stat.color}`}>
               <stat.icon className="h-8 w-8 opacity-50" />
             </div>
             <p className="text-sm text-muted-foreground z-10">{stat.label}</p>
             <p className="text-3xl font-bold text-white z-10">{stat.value}</p>
          </GlassCard>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Main Chart */}
        <GlassCard className="lg:col-span-2 p-6 min-h-[400px]">
          <h3 className="text-lg font-semibold text-white mb-6">Points Trend (Weekly)</h3>
          <div className="h-[300px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={data}>
                <defs>
                  <linearGradient id="colorPoints" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#635BFF" stopOpacity={0.8}/>
                    <stop offset="95%" stopColor="#635BFF" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <XAxis dataKey="name" stroke="#6b7280" tickLine={false} axisLine={false} />
                <YAxis stroke="#6b7280" tickLine={false} axisLine={false} />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#1f2937', border: 'none', borderRadius: '8px' }}
                  itemStyle={{ color: '#fff' }}
                />
                <Area type="monotone" dataKey="points" stroke="#635BFF" fillOpacity={1} fill="url(#colorPoints)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </GlassCard>

        {/* Live Feed */}
        <GlassCard className="lg:col-span-1 p-0 overflow-hidden flex flex-col h-[400px]">
          <div className="p-4 border-b border-white/10 flex justify-between items-center">
             <h3 className="text-lg font-semibold text-white">Live Activity</h3>
             <span className="relative flex h-3 w-3">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-secondary opacity-75"></span>
                <span className="relative inline-flex rounded-full h-3 w-3 bg-secondary"></span>
              </span>
          </div>
          <div className="flex-1 overflow-y-auto p-4 space-y-4">
            {liveFeed.map((item) => (
              <motion.div 
                key={item.id}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                className="flex gap-3 items-start pb-3 border-b border-white/5 last:border-0"
              >
                <div className="h-2 w-2 mt-2 rounded-full bg-primary shrink-0" />
                <div>
                  <p className="text-sm text-white">
                    {item.text} <span className="text-secondary font-bold">{item.points}</span>
                  </p>
                  <p className="text-xs text-muted-foreground">{item.time}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </GlassCard>
      </div>
    </DashboardLayout>
  );
}
