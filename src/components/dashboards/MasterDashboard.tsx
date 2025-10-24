import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { 
  Plus, 
  Clock, 
  CheckCircle2, 
  AlertCircle,
  DollarSign,
  FileText,
  FolderPlus,
  ListTodo,
  Timer
} from "lucide-react";
import { useState } from "react";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import NewProjectForm from "@/components/forms/NewProjectForm";
import NewTaskForm from "@/components/forms/NewTaskForm";
import LogTimeForm from "@/components/forms/LogTimeForm";

export default function MasterDashboard() {
  const [showProjectDialog, setShowProjectDialog] = useState(false);
  const [showTaskDialog, setShowTaskDialog] = useState(false);
  const [showTimeLogDialog, setShowTimeLogDialog] = useState(false);

  // Mock data - will be replaced with real Supabase queries
  const todayTasks = [
    { id: 1, name: "Fix homepage responsive issues", project: "Acme Corp Website", priority: "High", status: "In Progress" },
    { id: 2, name: "Review design mockups", project: "StartupXYZ App", priority: "Medium", status: "To Do" },
    { id: 3, name: "Database optimization", project: "E-commerce Platform", priority: "Urgent", status: "To Do" },
    { id: 4, name: "Client meeting prep", project: "FinTech Co", priority: "High", status: "To Do" },
  ];

  const activeProjects = [
    { id: 1, name: "Website Redesign", client: "Acme Corp", status: "Active", progress: 75 },
    { id: 2, name: "Dashboard Development", client: "StartupXYZ", status: "Active", progress: 60 },
    { id: 3, name: "API Integration", client: "FinTech Co", status: "Active", progress: 40 },
    { id: 4, name: "Mobile App MVP", client: "Tech Startup", status: "Prospect", progress: 10 },
  ];

  const invoiceHealth = {
    sent: [
      { id: "INV-2024-001", client: "Acme Corp", amount: 5000, dueDate: "2024-03-15", daysUntilDue: 5 },
      { id: "INV-2024-003", client: "StartupXYZ", amount: 7500, dueDate: "2024-03-20", daysUntilDue: 10 },
    ],
    overdue: [
      { id: "INV-2024-005", client: "Acme Corp", amount: 3500, dueDate: "2024-02-28", daysOverdue: 12 },
    ],
  };

  const quickStats = {
    tasksToday: 4,
    activeProjects: 3,
    hoursLogged: 4.5,
    unbilledAmount: 15750,
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case "Urgent": return "bg-red-500";
      case "High": return "bg-orange-500";
      case "Medium": return "bg-yellow-500";
      case "Low": return "bg-green-500";
      default: return "bg-gray-500";
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "Active": return "bg-blue-100 text-blue-800";
      case "Prospect": return "bg-purple-100 text-purple-800";
      case "On Hold": return "bg-yellow-100 text-yellow-800";
      case "Completed": return "bg-green-100 text-green-800";
      default: return "bg-gray-100 text-gray-800";
    }
  };

  return (
    <div className="min-h-screen bg-background p-6">
      <div className="max-w-7xl mx-auto space-y-6">
        {/* Header with Quick Actions */}
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold">Dashboard</h1>
            <p className="text-muted-foreground mt-1">Welcome back! Here's your overview</p>
          </div>
          
          {/* Quick Actions Menu */}
          <div className="flex flex-wrap gap-2">
            <Button className="gap-2" onClick={() => setShowTimeLogDialog(true)}>
              <Timer className="h-4 w-4" />
              Log Time
            </Button>
            <Button variant="outline" className="gap-2" onClick={() => setShowTaskDialog(true)}>
              <ListTodo className="h-4 w-4" />
              New Task
            </Button>
            <Button variant="outline" className="gap-2" onClick={() => setShowProjectDialog(true)}>
              <FolderPlus className="h-4 w-4" />
              New Project
            </Button>
            <Button variant="outline" className="gap-2">
              <FileText className="h-4 w-4" />
              New Invoice
            </Button>
          </div>
        </div>

        {/* Quick Stats */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <Card>
            <CardHeader className="pb-3">
              <div className="flex items-center justify-between">
                <CardTitle className="text-sm font-medium">Tasks Today</CardTitle>
                <CheckCircle2 className="h-4 w-4 text-muted-foreground" />
              </div>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{quickStats.tasksToday}</div>
              <p className="text-xs text-muted-foreground mt-1">Due today</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-3">
              <div className="flex items-center justify-between">
                <CardTitle className="text-sm font-medium">Active Projects</CardTitle>
                <FolderPlus className="h-4 w-4 text-muted-foreground" />
              </div>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{quickStats.activeProjects}</div>
              <p className="text-xs text-muted-foreground mt-1">In progress</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-3">
              <div className="flex items-center justify-between">
                <CardTitle className="text-sm font-medium">Hours Today</CardTitle>
                <Clock className="h-4 w-4 text-muted-foreground" />
              </div>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{quickStats.hoursLogged}h</div>
              <p className="text-xs text-muted-foreground mt-1">Logged today</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-3">
              <div className="flex items-center justify-between">
                <CardTitle className="text-sm font-medium">Unbilled</CardTitle>
                <DollarSign className="h-4 w-4 text-muted-foreground" />
              </div>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">${quickStats.unbilledAmount.toLocaleString()}</div>
              <p className="text-xs text-muted-foreground mt-1">Ready to invoice</p>
            </CardContent>
          </Card>
        </div>

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Today's Tasks - Takes 2 columns */}
          <div className="lg:col-span-2">
            <Card>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle>Today's Tasks</CardTitle>
                    <CardDescription>Tasks that need your attention today</CardDescription>
                  </div>
                  <Button variant="ghost" size="sm" className="gap-2">
                    <Plus className="h-4 w-4" />
                    Add Task
                  </Button>
                </div>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {todayTasks.map((task) => (
                    <div key={task.id} className="flex items-start gap-3 p-3 rounded-lg border bg-card hover:bg-accent/50 transition-colors cursor-pointer">
                      <div className={`w-1 h-full rounded-full ${getPriorityColor(task.priority)}`} />
                      <div className="flex-1 min-w-0">
                        <p className="font-medium text-sm">{task.name}</p>
                        <p className="text-xs text-muted-foreground mt-1">{task.project}</p>
                      </div>
                      <div className="flex items-center gap-2">
                        <Badge variant="outline" className="text-xs">{task.priority}</Badge>
                        <Badge variant="secondary" className="text-xs">{task.status}</Badge>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Invoice Health Widget */}
          <div>
            <Card>
              <CardHeader>
                <CardTitle>Invoice Health</CardTitle>
                <CardDescription>Payment status overview</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {/* Overdue Invoices */}
                  {invoiceHealth.overdue.length > 0 && (
                    <div>
                      <div className="flex items-center gap-2 mb-2">
                        <AlertCircle className="h-4 w-4 text-red-500" />
                        <h4 className="text-sm font-semibold text-red-600">Overdue</h4>
                      </div>
                      <div className="space-y-2">
                        {invoiceHealth.overdue.map((invoice) => (
                          <div key={invoice.id} className="p-3 rounded-lg border border-red-200 bg-red-50">
                            <div className="flex items-center justify-between mb-1">
                              <span className="text-xs font-medium">{invoice.id}</span>
                              <Badge className="bg-red-100 text-red-800 text-xs">
                                {invoice.daysOverdue}d overdue
                              </Badge>
                            </div>
                            <p className="text-xs text-muted-foreground">{invoice.client}</p>
                            <p className="text-sm font-bold mt-1">${invoice.amount.toLocaleString()}</p>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Sent Invoices */}
                  <div>
                    <div className="flex items-center gap-2 mb-2">
                      <FileText className="h-4 w-4 text-blue-500" />
                      <h4 className="text-sm font-semibold">Sent</h4>
                    </div>
                    <div className="space-y-2">
                      {invoiceHealth.sent.map((invoice) => (
                        <div key={invoice.id} className="p-3 rounded-lg border bg-card">
                          <div className="flex items-center justify-between mb-1">
                            <span className="text-xs font-medium">{invoice.id}</span>
                            <Badge variant="secondary" className="text-xs">
                              {invoice.daysUntilDue}d left
                            </Badge>
                          </div>
                          <p className="text-xs text-muted-foreground">{invoice.client}</p>
                          <p className="text-sm font-bold mt-1">${invoice.amount.toLocaleString()}</p>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Total Outstanding */}
                  <div className="pt-3 border-t">
                    <div className="flex items-center justify-between">
                      <span className="text-sm font-medium">Total Outstanding</span>
                      <span className="text-lg font-bold">
                        ${[...invoiceHealth.sent, ...invoiceHealth.overdue]
                          .reduce((sum, inv) => sum + inv.amount, 0)
                          .toLocaleString()}
                      </span>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Active Projects Summary */}
        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <div>
                <CardTitle>Active Projects</CardTitle>
                <CardDescription>Current projects in progress</CardDescription>
              </div>
              <Button variant="ghost" size="sm">View All</Button>
            </div>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              {activeProjects.map((project) => (
                <div key={project.id} className="p-4 rounded-lg border bg-card hover:shadow-md transition-shadow cursor-pointer">
                  <div className="flex items-center justify-between mb-2">
                    <Badge className={`text-xs ${getStatusColor(project.status)}`}>
                      {project.status}
                    </Badge>
                    <span className="text-xs font-semibold text-muted-foreground">{project.progress}%</span>
                  </div>
                  <h3 className="font-semibold text-sm mb-1">{project.name}</h3>
                  <p className="text-xs text-muted-foreground">{project.client}</p>
                  
                  {/* Progress Bar */}
                  <div className="mt-3 w-full bg-muted rounded-full h-1.5">
                    <div 
                      className="bg-primary h-1.5 rounded-full transition-all" 
                      style={{ width: `${project.progress}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Dialogs */}
      <Dialog open={showProjectDialog} onOpenChange={setShowProjectDialog}>
        <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>Create New Project</DialogTitle>
            <DialogDescription>
              Add a new project to your workspace
            </DialogDescription>
          </DialogHeader>
          <NewProjectForm
            onSuccess={() => setShowProjectDialog(false)}
            onCancel={() => setShowProjectDialog(false)}
          />
        </DialogContent>
      </Dialog>

      <Dialog open={showTaskDialog} onOpenChange={setShowTaskDialog}>
        <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>Create New Task</DialogTitle>
            <DialogDescription>
              Add a new task to a project
            </DialogDescription>
          </DialogHeader>
          <NewTaskForm
            onSuccess={() => setShowTaskDialog(false)}
            onCancel={() => setShowTaskDialog(false)}
          />
        </DialogContent>
      </Dialog>

      <Dialog open={showTimeLogDialog} onOpenChange={setShowTimeLogDialog}>
        <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>Log Time</DialogTitle>
            <DialogDescription>
              Record time spent on a task
            </DialogDescription>
          </DialogHeader>
          <LogTimeForm
            onSuccess={() => setShowTimeLogDialog(false)}
            onCancel={() => setShowTimeLogDialog(false)}
          />
        </DialogContent>
      </Dialog>
    </div>
  );
}