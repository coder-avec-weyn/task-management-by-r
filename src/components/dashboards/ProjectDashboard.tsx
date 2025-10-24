import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { DollarSign, Clock } from "lucide-react";
import { supabase } from "@/lib/supabase";
import { useToast } from "@/components/ui/use-toast";

interface Project {
  id: string;
  name: string;
  status: string;
  budget: number | null;
  client: {
    name: string;
  };
  totalHours: number;
}

export default function ProjectDashboard() {
  const { toast } = useToast();
  const [projectsByStatus, setProjectsByStatus] = useState<
    Record<string, Project[]>
  >({
    Prospect: [],
    Active: [],
    "On Hold": [],
    Completed: [],
    Archived: [],
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchProjects();
  }, []);

  const fetchProjects = async () => {
    try {
      const { data: projectsData, error: projectsError } = await supabase
        .from("projects")
        .select(
          `
          id,
          name,
          status,
          budget,
          clients (
            name
          )
        `,
        )
        .order("created_at", { ascending: false });

      if (projectsError) throw projectsError;

      // Fetch time logs for each project
      const projectsWithHours = await Promise.all(
        (projectsData || []).map(async (project: any) => {
          const { data: tasks } = await supabase
            .from("tasks")
            .select("id")
            .eq("project_id", project.id);

          const taskIds = tasks?.map((t) => t.id) || [];

          let totalHours = 0;
          if (taskIds.length > 0) {
            const { data: timeLogs } = await supabase
              .from("time_logs")
              .select("hours_spent")
              .in("task_id", taskIds);

            totalHours =
              timeLogs?.reduce((sum, log) => sum + log.hours_spent, 0) || 0;
          }

          return {
            id: project.id,
            name: project.name,
            status: project.status,
            budget: project.budget,
            client: {
              name: project.clients?.name || "Unknown Client",
            },
            totalHours,
          };
        }),
      );

      // Group projects by status
      const grouped: Record<string, Project[]> = {
        Prospect: [],
        Active: [],
        "On Hold": [],
        Completed: [],
        Archived: [],
      };

      projectsWithHours.forEach((project) => {
        if (grouped[project.status]) {
          grouped[project.status].push(project);
        }
      });

      setProjectsByStatus(grouped);
    } catch (error: any) {
      toast({
        title: "Error",
        description: error.message || "Failed to load projects",
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  };

  const statusColors: Record<string, string> = {
    Prospect: "bg-purple-100 text-purple-800 border-purple-200",
    Active: "bg-blue-100 text-blue-800 border-blue-200",
    "On Hold": "bg-yellow-100 text-yellow-800 border-yellow-200",
    Completed: "bg-green-100 text-green-800 border-green-200",
    Archived: "bg-gray-100 text-gray-800 border-gray-200",
  };

  return (
    <div className="min-h-screen bg-background p-6">
      <div className="max-w-7xl mx-auto space-y-6">
        {/* Header */}
        <div>
          <h1 className="text-3xl font-bold">Projects</h1>
          <p className="text-muted-foreground mt-1">
            Kanban view of all your projects
          </p>
        </div>

        {/* Kanban Board */}
        <div className="flex gap-4 overflow-x-auto pb-4">
          {Object.entries(projectsByStatus).map(([status, projects]) => (
            <div key={status} className="flex-shrink-0 w-80">
              <Card className="h-full">
                <CardHeader className="pb-3">
                  <div className="flex items-center justify-between">
                    <CardTitle className="text-base">{status}</CardTitle>
                    <Badge variant="secondary" className="text-xs">
                      {projects.length}
                    </Badge>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {loading ? (
                      <div className="text-center py-8 text-sm text-muted-foreground">
                        Loading...
                      </div>
                    ) : projects.length > 0 ? (
                      projects.map((project) => (
                        <Link key={project.id} to={`/project/${project.id}`}>
                          <Card
                            className={`border-2 ${statusColors[status]} hover:shadow-md transition-shadow cursor-pointer`}
                          >
                            <CardContent className="p-4">
                              <h3 className="font-semibold text-sm mb-2">
                                {project.name}
                              </h3>
                              <p className="text-xs text-muted-foreground mb-3">
                                {project.client.name}
                              </p>

                              <div className="space-y-2">
                                <div className="flex items-center justify-between text-xs">
                                  <div className="flex items-center gap-1 text-muted-foreground">
                                    <DollarSign className="h-3 w-3" />
                                    <span>Budget</span>
                                  </div>
                                  <span className="font-medium">
                                    {project.budget
                                      ? `${project.budget.toLocaleString()}`
                                      : "N/A"}
                                  </span>
                                </div>

                                <div className="flex items-center justify-between text-xs">
                                  <div className="flex items-center gap-1 text-muted-foreground">
                                    <Clock className="h-3 w-3" />
                                    <span>Hours</span>
                                  </div>
                                  <span className="font-medium">
                                    {project.totalHours}h
                                  </span>
                                </div>
                              </div>
                            </CardContent>
                          </Card>
                        </Link>
                      ))
                    ) : (
                      <div className="text-center py-8 text-sm text-muted-foreground">
                        No projects
                      </div>
                    )}
                  </div>
                </CardContent>
              </Card>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
