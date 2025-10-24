import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ArrowLeft, Calendar, Clock } from "lucide-react";
import { supabase } from "@/lib/supabase";
import { useToast } from "@/components/ui/use-toast";

interface Task {
  id: string;
  name: string;
  status: string;
  priority: string;
  due_date: string | null;
  time_estimate: number | null;
  notes: string | null;
  project: {
    id: string;
    name: string;
    client: {
      name: string;
    };
  };
}

interface TimeLog {
  id: string;
  date: string;
  hours_spent: number;
  description: string | null;
  billed: boolean;
}

export default function TaskDetail() {
  const { id } = useParams<{ id: string }>();
  const { toast } = useToast();
  const [task, setTask] = useState<Task | null>(null);
  const [timeLogs, setTimeLogs] = useState<TimeLog[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (id) {
      fetchTaskDetails();
      fetchTimeLogs();
    }
  }, [id]);

  const fetchTaskDetails = async () => {
    try {
      const { data, error } = await supabase
        .from("tasks")
        .select(
          `
          *,
          projects (
            id,
            name,
            clients (
              name
            )
          )
        `,
        )
        .eq("id", id)
        .single();

      if (error) throw error;

      setTask({
        ...data,
        project: {
          id: data.projects.id,
          name: data.projects.name,
          client: data.projects.clients,
        },
      });
    } catch (error: any) {
      toast({
        title: "Error",
        description: error.message || "Failed to load task details",
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  };

  const fetchTimeLogs = async () => {
    try {
      const { data, error } = await supabase
        .from("time_logs")
        .select("*")
        .eq("task_id", id)
        .order("date", { ascending: false });

      if (error) throw error;

      setTimeLogs(data || []);
    } catch (error: any) {
      toast({
        title: "Error",
        description: error.message || "Failed to load time logs",
        variant: "destructive",
      });
    }
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case "Urgent":
        return "bg-red-100 text-red-800";
      case "High":
        return "bg-orange-100 text-orange-800";
      case "Medium":
        return "bg-yellow-100 text-yellow-800";
      case "Low":
        return "bg-green-100 text-green-800";
      default:
        return "bg-gray-100 text-gray-800";
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "Done":
        return "bg-green-100 text-green-800";
      case "In Progress":
        return "bg-blue-100 text-blue-800";
      case "In Review":
        return "bg-purple-100 text-purple-800";
      case "To Do":
        return "bg-gray-100 text-gray-800";
      case "Backlog":
        return "bg-gray-100 text-gray-800";
      default:
        return "bg-gray-100 text-gray-800";
    }
  };

  const totalHours = timeLogs.reduce((sum, log) => sum + log.hours_spent, 0);

  if (loading) {
    return (
      <div className="min-h-screen bg-background p-6 flex items-center justify-center">
        <p className="text-muted-foreground">Loading...</p>
      </div>
    );
  }

  if (!task) {
    return (
      <div className="min-h-screen bg-background p-6">
        <div className="max-w-7xl mx-auto">
          <Link to="/">
            <Button variant="ghost" className="gap-2 mb-4">
              <ArrowLeft className="h-4 w-4" />
              Back to Dashboard
            </Button>
          </Link>
          <p className="text-muted-foreground">Task not found</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background p-6">
      <div className="max-w-7xl mx-auto space-y-6">
        <Link to="/">
          <Button variant="ghost" className="gap-2">
            <ArrowLeft className="h-4 w-4" />
            Back to Dashboard
          </Button>
        </Link>

        <div className="flex items-start justify-between">
          <div>
            <h1 className="text-3xl font-bold">{task.name}</h1>
            <div className="flex items-center gap-2 mt-2">
              <Link to={`/project/${task.project.id}`}>
                <p className="text-muted-foreground hover:underline cursor-pointer">
                  {task.project.name}
                </p>
              </Link>
              <span className="text-muted-foreground">•</span>
              <p className="text-muted-foreground">
                {task.project.client.name}
              </p>
            </div>
          </div>
          <div className="flex gap-2">
            <Badge className={`${getPriorityColor(task.priority)}`}>
              {task.priority}
            </Badge>
            <Badge className={`${getStatusColor(task.status)}`}>
              {task.status}
            </Badge>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <Card>
            <CardHeader className="pb-3">
              <div className="flex items-center gap-2">
                <Calendar className="h-4 w-4 text-muted-foreground" />
                <CardTitle className="text-sm font-medium">Due Date</CardTitle>
              </div>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">
                {task.due_date
                  ? new Date(task.due_date).toLocaleDateString()
                  : "N/A"}
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-3">
              <div className="flex items-center gap-2">
                <Clock className="h-4 w-4 text-muted-foreground" />
                <CardTitle className="text-sm font-medium">
                  Time Estimate
                </CardTitle>
              </div>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">
                {task.time_estimate ? `${task.time_estimate}h` : "N/A"}
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-3">
              <div className="flex items-center gap-2">
                <Clock className="h-4 w-4 text-muted-foreground" />
                <CardTitle className="text-sm font-medium">
                  Time Logged
                </CardTitle>
              </div>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{totalHours}h</div>
            </CardContent>
          </Card>
        </div>

        {task.notes && (
          <Card>
            <CardHeader>
              <CardTitle>Notes</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground">{task.notes}</p>
            </CardContent>
          </Card>
        )}

        <Card>
          <CardHeader>
            <CardTitle>Time Logs ({timeLogs.length})</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {timeLogs.length > 0 ? (
                timeLogs.map((log) => (
                  <div
                    key={log.id}
                    className="flex items-center justify-between p-3 rounded-lg border bg-card"
                  >
                    <div className="flex-1">
                      <div className="flex items-center gap-2">
                        <p className="font-medium text-sm">
                          {new Date(log.date).toLocaleDateString()}
                        </p>
                        {log.billed && (
                          <Badge variant="secondary" className="text-xs">
                            Billed
                          </Badge>
                        )}
                      </div>
                      {log.description && (
                        <p className="text-xs text-muted-foreground mt-1">
                          {log.description}
                        </p>
                      )}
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
                  No time logged yet
                </p>
              )}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
