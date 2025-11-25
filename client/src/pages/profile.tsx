import { DashboardLayout } from "@/components/layout/dashboard-layout";
import { GlassCard } from "@/components/ui/glass-card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useStore } from "@/lib/store";
import { motion } from "framer-motion";
import { User, Mail, Phone, Building, MapPin, Camera, Save } from "lucide-react";
import { useForm } from "react-hook-form";
import { useState } from "react";
import { useToast } from "@/hooks/use-toast";

export default function ProfilePage() {
  const { currentUser, updateProfile } = useStore();
  const { toast } = useToast();
  const [isEditing, setIsEditing] = useState(false);

  const { register, handleSubmit } = useForm({
    defaultValues: {
      name: currentUser?.name || "",
      email: currentUser?.email || "",
      department: currentUser?.department || "",
      role: currentUser?.role || "",
      bio: "Passionate about building great software.",
      phone: "+1 (555) 123-4567",
      location: "San Francisco, CA"
    }
  });

  const onSubmit = (data: any) => {
    updateProfile(data);
    setIsEditing(false);
    toast({
      title: "Profile Updated",
      description: "Your profile information has been saved successfully.",
    });
  };

  if (!currentUser) return null;

  return (
    <DashboardLayout>
      <header className="mb-8">
        <motion.h1 
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="text-3xl font-display font-bold text-white"
        >
          My Profile
        </motion.h1>
        <p className="text-muted-foreground">Manage your personal information</p>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Profile Card */}
        <GlassCard className="lg:col-span-1 flex flex-col items-center p-8 text-center h-fit">
          <div className="relative mb-4 group cursor-pointer">
            <div className="w-32 h-32 rounded-full border-4 border-primary/20 overflow-hidden">
              <img 
                src={currentUser.avatar || "https://i.pravatar.cc/150?u=default"} 
                alt="Profile" 
                className="w-full h-full object-cover"
              />
            </div>
            <div className="absolute inset-0 bg-black/50 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
              <Camera className="text-white h-8 w-8" />
            </div>
          </div>
          
          <h2 className="text-2xl font-bold text-white mb-1">{currentUser.name}</h2>
          <p className="text-primary font-medium mb-4">{currentUser.role}</p>
          
          <div className="flex gap-2 mb-6">
            <div className="px-3 py-1 rounded-full bg-white/5 border border-white/10 text-xs text-white">
              {currentUser.department}
            </div>
            <div className="px-3 py-1 rounded-full bg-white/5 border border-white/10 text-xs text-white">
              Level 5
            </div>
          </div>

          <div className="w-full grid grid-cols-2 gap-4 border-t border-white/10 pt-6">
            <div>
              <p className="text-2xl font-bold text-secondary">{currentUser.points}</p>
              <p className="text-xs text-muted-foreground uppercase tracking-wider">Points</p>
            </div>
            <div>
              <p className="text-2xl font-bold text-accent">{currentUser.streak}</p>
              <p className="text-xs text-muted-foreground uppercase tracking-wider">Streak</p>
            </div>
          </div>
        </GlassCard>

        {/* Edit Form */}
        <GlassCard className="lg:col-span-2 p-8">
          <div className="flex justify-between items-center mb-6">
            <h3 className="text-xl font-bold text-white">Personal Details</h3>
            <Button 
              variant={isEditing ? "destructive" : "secondary"} 
              onClick={() => setIsEditing(!isEditing)}
              size="sm"
            >
              {isEditing ? "Cancel Editing" : "Edit Profile"}
            </Button>
          </div>

          <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <Label>Full Name</Label>
                <div className="relative">
                  <User className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                  <Input {...register("name")} disabled={!isEditing} className="pl-9 bg-white/5 border-white/10" />
                </div>
              </div>
              
              <div className="space-y-2">
                <Label>Email Address</Label>
                <div className="relative">
                  <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                  <Input {...register("email")} disabled={!isEditing} className="pl-9 bg-white/5 border-white/10" />
                </div>
              </div>

              <div className="space-y-2">
                <Label>Phone Number</Label>
                <div className="relative">
                  <Phone className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                  <Input {...register("phone")} disabled={!isEditing} className="pl-9 bg-white/5 border-white/10" />
                </div>
              </div>

              <div className="space-y-2">
                <Label>Location</Label>
                <div className="relative">
                  <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                  <Input {...register("location")} disabled={!isEditing} className="pl-9 bg-white/5 border-white/10" />
                </div>
              </div>
              
               <div className="space-y-2">
                <Label>Department</Label>
                <div className="relative">
                  <Building className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                  <Input {...register("department")} disabled className="pl-9 bg-white/5 border-white/10 opacity-50" />
                </div>
              </div>
            </div>

            <div className="space-y-2">
              <Label>Bio</Label>
              <textarea 
                {...register("bio")} 
                disabled={!isEditing}
                className="w-full rounded-md bg-white/5 border border-white/10 p-3 text-sm text-white focus:outline-none focus:ring-2 focus:ring-primary/50 min-h-[100px]"
              />
            </div>

            {isEditing && (
              <div className="flex justify-end pt-4">
                <Button type="submit" className="bg-primary hover:bg-primary/90 text-white gap-2">
                  <Save className="h-4 w-4" /> Save Changes
                </Button>
              </div>
            )}
          </form>
        </GlassCard>
      </div>
    </DashboardLayout>
  );
}
