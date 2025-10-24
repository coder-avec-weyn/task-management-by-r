import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Calendar, Clock, DollarSign, CheckCircle2 } from "lucide-react";
import { supabase } from "@/lib/supabase";
import { useToast } from "@/components/ui/use-toast";

interface Task {
  id: string;
  name: string;
  priority: string;
  status: string;
  due_date: string | null;
  project: {
    id: string;
    name: string;
  };
}

interface TimeLog {
  id: string;
  hours_spent: number;
  date: string;
  description: string | null;
  task: {
    name: string;
    project: {
      name: string;
    };
  };
}

interface Project {
  id: string;
  name: string;
  status: string;
  deadline: string | null;
}

export default function TodayDashboard() {
  const { toast } = useToast();
  const [todayTasks, setTodayTasks] = useState<Task[]>([]);
  const [recentTimeLogs, setRecentTimeLogs] = useState<TimeLog[]>([]);
  const [upcomingDeadlines, setUpcomingDeadlines] = useState<Project[]>([]);
  const [stats, setStats] = useState({
    hoursLogged: 0,
    tasksCompleted: 0,
    tasksDue: 0,
    unbilledHours: 0,
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchTodayData();
  }, []);

  const fetchTodayData = async () => {
    try {
      const today = new Date().toISOString().split("T")[0];

      // Fetch tasks due today
      const { data: tasksData, error: tasksError } = await supabase
        .from("tasks")
        .select(
          `
          id,
          name,
          priority,
          status,
          due_date,
          projects (
            id,
            name
          )
        `,
        )
        .eq("due_date", today)
        .order("priority");

      if (tasksError) throw tasksError;

      const formattedTasks =
        tasksData?.map((t: any) => ({
          id: t.id,
          name: t.name,
          priority: t.priority,
          status: t.status,
          due_date: t.due_date,
          project: {
            id: t.projects.id,
            name: t.projects.name,
          },
        })) || [];

      setTodayTasks(formattedTasks);

      // Fetch recent time logs
      const { data: timeLogsData, error: timeLogsError } = await supabase
        .from("time_logs")
        .select(
          `
          id,
          hours_spent,
          date,
          description,
          tasks (
            name,
            projects (
              name
            )
          )
        `,
        )
        .order("date", { ascending: false })
        .limit(5);

      if (timeLogsError) throw timeLogsError;

      const formattedTimeLogs =
        timeLogsData?.map((log: any) => ({
          id: log.id,
          hours_spent: log.hours_spent,
          date: log.date,
          description: log.description,
          task: {
            name: log.tasks.name,
            project: {
              name: log.tasks.projects.name,
            },
          },
        })) || [];

      setRecentTimeLogs(formattedTimeLogs);

      // Fetch upcoming deadlines
      const { data: projectsData, error: projectsError } = await supabase
        .from("projects")
        .select("id, name, status, deadline")
        .not("deadline", "is", null)
        .gte("deadline", today)
        .order("deadline")
        .limit(5);

      if (projectsError) throw projectsError;

      setUpcomingDeadlines(projectsData || []);

      // Calculate stats
      const { data: todayLogs } = await supabase
        .from("time_logs")
        .select("hours_spent")
        .eq("date", today);

      const hoursToday =
        todayLogs?.reduce((sum, log) => sum + log.hours_spent, 0) || 0;

      const { data: completedTasks } = await supabase
        .from("tasks")
        .select("id")
        .eq("status", "Done")
        .eq("due_date", today);

      const { data: unbilledLogs } = await supabase
        .from("time_logs")
        .select("hours_spent")
        .eq("billed", false);

      const unbilledHours =
        unbilledLogs?.reduce((sum, log) => sum + log.hours_spent, 0) || 0;

      setStats({
        hoursLogged: hoursToday,
        tasksCompleted: completedTasks?.length || 0,
        tasksDue: formattedTasks.length,
        unbilledHours: unbilledHours,
      });
    } catch (error: any) {
      toast({
        title: "Error",
        description: error.message || "Failed to load today's data",
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  };

  const getRelativeDeadline = (deadline: string) => {
    const today = new Date();
    const deadlineDate = new Date(deadline);
    const diffTime = deadlineDate.getTime() - today.getTime();
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

    if (diffDays === 0) return "Today";
    if (diffDays === 1) return "Tomorrow";
    return `In ${diffDays} days`;
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case "Urgent":
        return "bg-red-500";
      case "High":
        return "bg-orange-500";
      case "Medium":
        return "bg-yellow-500";
      case "Low":
        return "bg-green-500";
      default:
        return "bg-gray-500";
    }
  };

  return (
    <div className="min-h-screen bg-background p-6">
      <div className="max-w-7xl mx-auto space-y-6">
        {/* Header */}
        <div>
          <h1 className="text-3xl font-bold">Good Morning! 👋</h1>
          <p className="text-muted-foreground mt-1">
            Here's what's happening today
          </p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <Card>
            <CardHeader className="pb-3">
              <div className="flex items-center justify-between">
                <CardTitle className="text-sm font-medium">
                  Hours Logged Today
                </CardTitle>
                <Clock className="h-4 w-4 text-muted-foreground" />
              </div>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stats.hoursLogged}h</div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-3">
              <div className="flex items-center justify-between">
                <CardTitle className="text-sm font-medium">
                  Tasks Completed
                </CardTitle>
                <CheckCircle2 className="h-4 w-4 text-muted-foreground" />
              </div>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stats.tasksCompleted}</div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-3">
              <div className="flex items-center justify-between">
                <CardTitle className="text-sm font-medium">
                  Tasks Due Today
                </CardTitle>
                <Calendar className="h-4 w-4 text-muted-foreground" />
              </div>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stats.tasksDue}</div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-3">
              <div className="flex items-center justify-between">
                <CardTitle className="text-sm font-medium">
                  Unbilled Hours
                </CardTitle>
                <DollarSign className="h-4 w-4 text-muted-foreground" />
              </div>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stats.unbilledHours}h</div>
            </CardContent>
          </Card>
        </div>

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Today's Tasks */}
          <Card>
            <CardHeader>
              <CardTitle>Today's Tasks</CardTitle>
              <CardDescription>
                Tasks due today that need your attention
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {loading ? (
                  <p className="text-center py-8 text-sm text-muted-foreground">
                    Loading...
                  </p>
                ) : todayTasks.length > 0 ? (
                  todayTasks.map((task) => (
                    <Link key={task.id} to={`/task/${task.id}`}>
                      <div className="flex items-start gap-3 p-3 rounded-lg border bg-card hover:bg-accent/50 transition-colors cursor-pointer">
                        <div
                          className={`w-1 h-full rounded-full ${getPriorityColor(task.priority)}`}
                        />
                        <div className="flex-1 min-w-0">
                          <p className="font-medium text-sm">{task.name}</p>
                          <p className="text-xs text-muted-foreground mt-1">
                            {task.project.name}
                          </p>
                        </div>
                        <Badge variant="outline" className="text-xs">
                          {task.priority}
                        </Badge>
                      </div>
                    </Link>
                  ))
                ) : (
                  <p className="text-center py-8 text-sm text-muted-foreground">
                    No tasks due today
                  </p>
                )}
              </div>
            </CardContent>
          </Card>

          {/* Recent Time Logs */}
          <Card>
            <CardHeader>
              <CardTitle>Recent Time Logs</CardTitle>
              <CardDescription>
                Your latest logged work sessions
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {loading ? (
                  <p className="text-center py-8 text-sm text-muted-foreground">
                    Loading...
                  </p>
                ) : recentTimeLogs.length > 0 ? (
                  recentTimeLogs.map((log) => (
                    <div
                      key={log.id}
                      className="flex items-center justify-between p-3 rounded-lg border bg-card"
                    >
                      <div className="flex-1 min-w-0">
                        <p className="font-medium text-sm">{log.task.name}</p>
                        <p className="text-xs text-muted-foreground mt-1">
                          {log.task.project.name}
                        </p>
                      </div>
                      <div className="text-right">
                        <p className="font-semibold text-sm">
                          {log.hours_spent}h
                        </p>
                      </div>
                    </div>
                  ))
                ) : (
                  <p className="text-center py-8 text-sm text-muted-foreground">
                    No time logs yet
                  </p>
                )}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Upcoming Deadlines */}
        <Card>
          <CardHeader>
            <CardTitle>Upcoming Deadlines</CardTitle>
            <CardDescription>
              Projects with approaching deadlines
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {loading ? (
                <p className="text-center py-8 text-sm text-muted-foreground col-span-full">
                  Loading...
                </p>
              ) : upcomingDeadlines.length > 0 ? (
                upcomingDeadlines.map((item) => (
                  <Link key={item.id} to={`/project/${item.id}`}>
                    <div className="p-4 rounded-lg border bg-card hover:bg-accent/50 transition-colors cursor-pointer">
                      <div className="flex items-center justify-between mb-2">
                        <Badge variant="secondary">{item.status}</Badge>
                        <span className="text-xs text-muted-foreground">
                          {item.deadline
                            ? getRelativeDeadline(item.deadline)
                            : "N/A"}
                        </span>
                      </div>
                      <p className="font-medium">{item.name}</p>
                    </div>
                  </Link>
                ))
              ) : (
                <p className="text-center py-8 text-sm text-muted-foreground col-span-full">
                  No upcoming deadlines
                </p>
              )}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
