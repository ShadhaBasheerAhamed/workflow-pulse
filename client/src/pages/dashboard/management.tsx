import { DashboardLayout } from "@/components/layout/dashboard-layout";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { EmployeeManagement } from "@/components/management/employee-management";
import { ProjectManagement } from "@/components/management/project-management";
import { motion } from "framer-motion";

export default function ManagementDashboard() {
  return (
    <DashboardLayout>
      <header className="mb-8">
        <motion.h1 
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="text-3xl font-display font-bold text-white"
        >
          Management Console
        </motion.h1>
        <p className="text-muted-foreground">Oversee teams, projects, and tasks.</p>
      </header>

      <Tabs defaultValue="projects" className="w-full">
        <TabsList className="bg-white/5 border border-white/10 w-full md:w-auto mb-6">
          <TabsTrigger value="projects" className="data-[state=active]:bg-primary data-[state=active]:text-white">Projects & Tasks</TabsTrigger>
          <TabsTrigger value="employees" className="data-[state=active]:bg-primary data-[state=active]:text-white">Team Management</TabsTrigger>
        </TabsList>
        
        <TabsContent value="projects" className="mt-0">
          <ProjectManagement />
        </TabsContent>
        
        <TabsContent value="employees" className="mt-0">
          <EmployeeManagement />
        </TabsContent>
      </Tabs>
    </DashboardLayout>
  );
}
