import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { DollarSign, Clock } from "lucide-react";

export default function ProjectDashboard() {
  // Mock data - will be replaced with real Supabase queries
  const projectsByStatus = {
    Prospect: [
      { id: 1, name: "New E-commerce Site", client: "Fashion Boutique", budget: 15000, hours: 0 },
      { id: 2, name: "Mobile App MVP", client: "Tech Startup", budget: 25000, hours: 0 },
    ],
    Active: [
      { id: 3, name: "Website Redesign", client: "Acme Corp", budget: 12000, hours: 45.5 },
      { id: 4, name: "Dashboard Development", client: "StartupXYZ", budget: 18000, hours: 32.0 },
      { id: 5, name: "API Integration", client: "FinTech Co", budget: 8000, hours: 15.5 },
    ],
    "On Hold": [
      { id: 6, name: "Blog Platform", client: "Content Agency", budget: 6000, hours: 12.0 },
    ],
    Completed: [
      { id: 7, name: "Landing Page", client: "Marketing Firm", budget: 3000, hours: 18.0 },
      { id: 8, name: "CRM System", client: "Sales Corp", budget: 22000, hours: 120.0 },
    ],
    Archived: [
      { id: 9, name: "Old Portfolio Site", client: "Designer Co", budget: 2000, hours: 10.0 },
    ],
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
          <p className="text-muted-foreground mt-1">Kanban view of all your projects</p>
        </div>

        {/* Kanban Board */}
        <div className="flex gap-4 overflow-x-auto pb-4">
          {Object.entries(projectsByStatus).map(([status, projects]) => (
            <div key={status} className="flex-shrink-0 w-80">
              <Card className="h-full">
                <CardHeader className="pb-3">
                  <div className="flex items-center justify-between">
                    <CardTitle className="text-base">{status}</CardTitle>
                    <Badge variant="secondary" className="text-xs">{projects.length}</Badge>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {projects.map((project) => (
                      <Card key={project.id} className={`border-2 ${statusColors[status]} hover:shadow-md transition-shadow cursor-pointer`}>
                        <CardContent className="p-4">
                          <h3 className="font-semibold text-sm mb-2">{project.name}</h3>
                          <p className="text-xs text-muted-foreground mb-3">{project.client}</p>
                          
                          <div className="space-y-2">
                            <div className="flex items-center justify-between text-xs">
                              <div className="flex items-center gap-1 text-muted-foreground">
                                <DollarSign className="h-3 w-3" />
                                <span>Budget</span>
                              </div>
                              <span className="font-medium">${project.budget.toLocaleString()}</span>
                            </div>
                            
                            <div className="flex items-center justify-between text-xs">
                              <div className="flex items-center gap-1 text-muted-foreground">
                                <Clock className="h-3 w-3" />
                                <span>Hours</span>
                              </div>
                              <span className="font-medium">{project.hours}h</span>
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                    ))}
                    
                    {projects.length === 0 && (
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