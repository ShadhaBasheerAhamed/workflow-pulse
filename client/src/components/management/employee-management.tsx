import { useStore, Employee } from "@/lib/store";
import { useState } from "react";
import { GlassCard } from "@/components/ui/glass-card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Label } from "@/components/ui/label";
import { Plus, Search, Filter, Trash2, Edit2, UserCircle } from "lucide-react";
import { cn } from "@/lib/utils";
import { useForm } from "react-hook-form";

export function EmployeeManagement() {
  const { employees, addEmployee, updateEmployee, deleteEmployee } = useStore();
  const [filterTeam, setFilterTeam] = useState<string>("all");
  const [search, setSearch] = useState("");
  const [isAddOpen, setIsAddOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);

  const filteredEmployees = employees.filter(emp => {
    const matchesTeam = filterTeam === "all" || emp.team === filterTeam;
    const matchesSearch = emp.name.toLowerCase().includes(search.toLowerCase()) || 
                          emp.role.toLowerCase().includes(search.toLowerCase());
    return matchesTeam && matchesSearch;
  });

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row gap-4 justify-between items-start md:items-center">
        <h2 className="text-xl font-display font-bold text-white">Team Members</h2>
        <div className="flex flex-wrap gap-2 w-full md:w-auto">
          <div className="relative flex-1 md:w-64">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input 
              placeholder="Search employees..." 
              className="pl-9 bg-white/5 border-white/10 text-white"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
          <Select value={filterTeam} onValueChange={setFilterTeam}>
            <SelectTrigger className="w-[160px] bg-white/5 border-white/10 text-white">
              <div className="flex items-center gap-2">
                <Filter className="h-4 w-4" />
                <SelectValue placeholder="Filter Team" />
              </div>
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Teams</SelectItem>
              <SelectItem value="Development">Development</SelectItem>
              <SelectItem value="Editing">Editing</SelectItem>
              <SelectItem value="Marketing">Marketing</SelectItem>
              <SelectItem value="PostMaking">Post Creation</SelectItem>
            </SelectContent>
          </Select>
          
          <Dialog open={isAddOpen} onOpenChange={setIsAddOpen}>
            <DialogTrigger asChild>
              <Button className="bg-primary hover:bg-primary/90 text-white gap-2">
                <Plus className="h-4 w-4" /> Add Member
              </Button>
            </DialogTrigger>
            <EmployeeForm onClose={() => setIsAddOpen(false)} />
          </Dialog>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {filteredEmployees.map(employee => (
          <GlassCard key={employee.id} className="p-4 group hover:bg-white/10 transition-all">
            <div className="flex justify-between items-start mb-4">
              <div className="flex items-center gap-3">
                <div className="h-12 w-12 rounded-full bg-gradient-to-br from-primary/20 to-secondary/20 flex items-center justify-center overflow-hidden border border-white/10">
                  {employee.avatar ? (
                    <img src={employee.avatar} alt={employee.name} className="h-full w-full object-cover" />
                  ) : (
                    <UserCircle className="h-8 w-8 text-white/50" />
                  )}
                </div>
                <div>
                  <h3 className="font-bold text-white">{employee.name}</h3>
                  <p className="text-xs text-muted-foreground">{employee.role}</p>
                </div>
              </div>
              <div className="flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                <Button size="icon" variant="ghost" className="h-8 w-8 text-muted-foreground hover:text-white" onClick={() => setEditingId(employee.id)}>
                  <Edit2 className="h-4 w-4" />
                </Button>
                <Button size="icon" variant="ghost" className="h-8 w-8 text-destructive hover:text-destructive" onClick={() => deleteEmployee(employee.id)}>
                  <Trash2 className="h-4 w-4" />
                </Button>
              </div>
            </div>
            
            <div className="space-y-2 text-sm">
              <div className="flex justify-between py-1 border-b border-white/5">
                <span className="text-muted-foreground">Team</span>
                <span className={cn(
                  "px-2 py-0.5 rounded-full text-[10px] font-medium border",
                  employee.team === 'Development' ? "bg-blue-500/10 text-blue-400 border-blue-500/20" :
                  employee.team === 'Marketing' ? "bg-purple-500/10 text-purple-400 border-purple-500/20" :
                  employee.team === 'Editing' ? "bg-orange-500/10 text-orange-400 border-orange-500/20" :
                  "bg-green-500/10 text-green-400 border-green-500/20"
                )}>{employee.team}</span>
              </div>
              <div className="flex justify-between py-1 border-b border-white/5">
                <span className="text-muted-foreground">Status</span>
                <span className={cn(
                  "flex items-center gap-1.5",
                  employee.status === 'active' ? "text-secondary" : "text-muted-foreground"
                )}>
                  <span className={cn("h-1.5 w-1.5 rounded-full", employee.status === 'active' ? "bg-secondary" : "bg-muted-foreground")} />
                  {employee.status === 'active' ? 'Active' : 'Inactive'}
                </span>
              </div>
              <div className="flex justify-between py-1">
                 <span className="text-muted-foreground">Contact</span>
                 <span className="text-white truncate max-w-[150px]">{employee.email}</span>
              </div>
            </div>

            {/* Edit Modal */}
            <Dialog open={editingId === employee.id} onOpenChange={(open) => !open && setEditingId(null)}>
              <EmployeeForm 
                defaultValues={employee} 
                onClose={() => setEditingId(null)} 
                isEdit 
              />
            </Dialog>
          </GlassCard>
        ))}
      </div>
    </div>
  );
}

function EmployeeForm({ onClose, defaultValues, isEdit = false }: { onClose: () => void, defaultValues?: any, isEdit?: boolean }) {
  const { addEmployee, updateEmployee } = useStore();
  const { register, handleSubmit, formState: { errors } } = useForm({
    defaultValues: defaultValues || {
      name: '',
      role: '',
      team: 'Development',
      email: '',
      phone: '',
      status: 'active'
    }
  });

  const onSubmit = (data: any) => {
    if (isEdit && defaultValues?.id) {
      updateEmployee(defaultValues.id, data);
    } else {
      addEmployee({ ...data, avatar: `https://i.pravatar.cc/150?u=${Math.random()}` });
    }
    onClose();
  };

  return (
    <DialogContent className="bg-[#0a0a10] border-white/10 text-white">
      <DialogHeader>
        <DialogTitle>{isEdit ? 'Edit Employee' : 'Add New Employee'}</DialogTitle>
      </DialogHeader>
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4 mt-4">
        <div className="grid grid-cols-2 gap-4">
          <div className="space-y-2">
            <Label>Full Name</Label>
            <Input {...register("name", { required: true })} className="bg-white/5 border-white/10" />
          </div>
          <div className="space-y-2">
            <Label>Role Title</Label>
            <Input {...register("role", { required: true })} className="bg-white/5 border-white/10" />
          </div>
        </div>
        
        <div className="grid grid-cols-2 gap-4">
           <div className="space-y-2">
            <Label>Team</Label>
            <select {...register("team")} className="w-full h-10 rounded-md bg-white/5 border border-white/10 text-sm px-3 focus:outline-none focus:ring-2 focus:ring-primary/50">
              <option value="Development">Development</option>
              <option value="Editing">Editing</option>
              <option value="Marketing">Marketing</option>
              <option value="PostMaking">Post Creation</option>
            </select>
          </div>
          <div className="space-y-2">
            <Label>Status</Label>
            <select {...register("status")} className="w-full h-10 rounded-md bg-white/5 border border-white/10 text-sm px-3 focus:outline-none focus:ring-2 focus:ring-primary/50">
              <option value="active">Active</option>
              <option value="inactive">Inactive</option>
            </select>
          </div>
        </div>

        <div className="space-y-2">
          <Label>Email Address</Label>
          <Input type="email" {...register("email", { required: true })} className="bg-white/5 border-white/10" />
        </div>

        <div className="space-y-2">
          <Label>Phone Number</Label>
          <Input {...register("phone")} className="bg-white/5 border-white/10" />
        </div>

        <div className="flex justify-end gap-2 mt-6">
          <Button type="button" variant="ghost" onClick={onClose} className="hover:bg-white/10 hover:text-white">Cancel</Button>
          <Button type="submit" className="bg-primary text-white hover:bg-primary/90">{isEdit ? 'Save Changes' : 'Add Employee'}</Button>
        </div>
      </form>
    </DialogContent>
  );
}
