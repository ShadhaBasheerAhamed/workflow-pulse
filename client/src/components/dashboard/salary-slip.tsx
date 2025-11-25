import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Download } from "lucide-react";

export function SalarySlipDialog() {
  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button variant="outline" size="sm" className="w-full mt-2 border-white/10 hover:bg-white/5 text-white">
           View Details
        </Button>
      </DialogTrigger>
      <DialogContent className="bg-[#0a0a10] border-white/10 text-white max-w-md">
        <DialogHeader>
          <DialogTitle className="text-xl font-display">Salary Slip - November 2025</DialogTitle>
        </DialogHeader>
        <div className="space-y-6 py-4">
          <div className="flex justify-between items-center border-b border-white/10 pb-4">
            <div>
              <p className="text-sm text-muted-foreground">Employee</p>
              <p className="font-bold">Sarah Employee</p>
            </div>
            <div className="text-right">
              <p className="text-sm text-muted-foreground">Department</p>
              <p className="font-bold">Sales</p>
            </div>
          </div>

          <div className="space-y-3">
            <div className="flex justify-between">
              <span className="text-muted-foreground">Base Salary</span>
              <span>$2,500.00</span>
            </div>
            <div className="flex justify-between text-secondary">
              <span>Incentives (1250 pts)</span>
              <span>+ $625.00</span>
            </div>
            <div className="flex justify-between text-secondary">
              <span>Attendance Bonus</span>
              <span>+ $150.00</span>
            </div>
            <div className="flex justify-between text-destructive">
              <span>Tax Deductions</span>
              <span>- $35.00</span>
            </div>
          </div>

          <div className="border-t border-white/10 pt-4 flex justify-between items-center">
            <span className="text-lg font-bold">Net Payable</span>
            <span className="text-2xl font-bold text-primary">$3,240.00</span>
          </div>

          <Button className="w-full gap-2" variant="secondary">
            <Download className="h-4 w-4" /> Download PDF
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
