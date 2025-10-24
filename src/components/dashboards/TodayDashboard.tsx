import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Calendar, Clock, DollarSign, CheckCircle2 } from "lucide-react";

export default function TodayDashboard() {
  // Mock data - will be replaced with real Supabase queries
  const todayStats = {
    hoursLogged: 4.5,
    tasksCompleted: 3,
    tasksDue: 5,
    unbilledHours: 12.5,
  };

  const todayTasks = [
    { id: 1, name: "Fix homepage responsive issues", project: "Acme Corp Website", priority: "High", dueToday: true },
    { id: 2, name: "Review design mockups", project: "StartupXYZ App", priority: "Medium", dueToday: true },
    { id: 3, name: "Database optimization", project: "E-commerce Platform", priority: "Urgent", dueToday: true },
  ];

  const recentTimeLogs = [
    { id: 1, task: "API Integration", hours: 2.5, project: "Acme Corp Website" },
    { id: 2, task: "Bug fixes", hours: 1.5, project: "StartupXYZ App" },
    { id: 3, task: "Client meeting", hours: 0.5, project: "E-commerce Platform" },
  ];

  const upcomingDeadlines = [
    { id: 1, project: "Acme Corp Website", deadline: "Tomorrow", status: "Active" },
    { id: 2, project: "StartupXYZ App", deadline: "In 3 days", status: "Active" },
  ];

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case "Urgent": return "bg-red-500";
      case "High": return "bg-orange-500";
      case "Medium": return "bg-yellow-500";
      case "Low": return "bg-green-500";
      default: return "bg-gray-500";
    }
  };

  return (
    <div className="min-h-screen bg-background p-6">
      <div className="max-w-7xl mx-auto space-y-6">
        {/* Header */}
        <div>
          <h1 className="text-3xl font-bold">Good Morning! 👋</h1>
          <p className="text-muted-foreground mt-1">Here's what's happening today</p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <Card>
            <CardHeader className="pb-3">
              <div className="flex items-center justify-between">
                <CardTitle className="text-sm font-medium">Hours Logged Today</CardTitle>
                <Clock className="h-4 w-4 text-muted-foreground" />
              </div>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{todayStats.hoursLogged}h</div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-3">
              <div className="flex items-center justify-between">
                <CardTitle className="text-sm font-medium">Tasks Completed</CardTitle>
                <CheckCircle2 className="h-4 w-4 text-muted-foreground" />
              </div>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{todayStats.tasksCompleted}</div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-3">
              <div className="flex items-center justify-between">
                <CardTitle className="text-sm font-medium">Tasks Due Today</CardTitle>
                <Calendar className="h-4 w-4 text-muted-foreground" />
              </div>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{todayStats.tasksDue}</div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-3">
              <div className="flex items-center justify-between">
                <CardTitle className="text-sm font-medium">Unbilled Hours</CardTitle>
                <DollarSign className="h-4 w-4 text-muted-foreground" />
              </div>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{todayStats.unbilledHours}h</div>
            </CardContent>
          </Card>
        </div>

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Today's Tasks */}
          <Card>
            <CardHeader>
              <CardTitle>Today's Tasks</CardTitle>
              <CardDescription>Tasks due today that need your attention</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {todayTasks.map((task) => (
                  <div key={task.id} className="flex items-start gap-3 p-3 rounded-lg border bg-card hover:bg-accent/50 transition-colors">
                    <div className={`w-1 h-full rounded-full ${getPriorityColor(task.priority)}`} />
                    <div className="flex-1 min-w-0">
                      <p className="font-medium text-sm">{task.name}</p>
                      <p className="text-xs text-muted-foreground mt-1">{task.project}</p>
                    </div>
                    <Badge variant="outline" className="text-xs">{task.priority}</Badge>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Recent Time Logs */}
          <Card>
            <CardHeader>
              <CardTitle>Recent Time Logs</CardTitle>
              <CardDescription>Your latest logged work sessions</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {recentTimeLogs.map((log) => (
                  <div key={log.id} className="flex items-center justify-between p-3 rounded-lg border bg-card">
                    <div className="flex-1 min-w-0">
                      <p className="font-medium text-sm">{log.task}</p>
                      <p className="text-xs text-muted-foreground mt-1">{log.project}</p>
                    </div>
                    <div className="text-right">
                      <p className="font-semibold text-sm">{log.hours}h</p>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Upcoming Deadlines */}
        <Card>
          <CardHeader>
            <CardTitle>Upcoming Deadlines</CardTitle>
            <CardDescription>Projects with approaching deadlines</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {upcomingDeadlines.map((item) => (
                <div key={item.id} className="p-4 rounded-lg border bg-card">
                  <div className="flex items-center justify-between mb-2">
                    <Badge variant="secondary">{item.status}</Badge>
                    <span className="text-xs text-muted-foreground">{item.deadline}</span>
                  </div>
                  <p className="font-medium">{item.project}</p>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}