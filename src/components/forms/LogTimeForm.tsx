import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Checkbox } from "@/components/ui/checkbox";
import { supabase } from "@/lib/supabase";
import { useToast } from "@/components/ui/use-toast";

interface Task {
  id: string;
  name: string;
  project_name: string;
}

interface LogTimeFormProps {
  onSuccess?: () => void;
  onCancel?: () => void;
}

export default function LogTimeForm({ onSuccess, onCancel }: LogTimeFormProps) {
  const { toast } = useToast();
  const [loading, setLoading] = useState(false);
  const [tasks, setTasks] = useState<Task[]>([]);
  const [formData, setFormData] = useState({
    date: new Date().toISOString().split('T')[0],
    hours_spent: "",
    task_id: "",
    billed: false,
    description: "",
    hourly_rate: "",
  });

  useEffect(() => {
    fetchTasks();
  }, []);

  const fetchTasks = async () => {
    const { data, error } = await supabase
      .from("tasks")
      .select(`
        id,
        name,
        projects (name)
      `)
      .order("name");
    
    if (error) {
      toast({
        title: "Error",
        description: "Failed to load tasks",
        variant: "destructive",
      });
    } else {
      const formattedTasks = data?.map((t: any) => ({
        id: t.id,
        name: t.name,
        project_name: t.projects?.name || "Unknown Project",
      })) || [];
      setTasks(formattedTasks);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      const { error } = await supabase.from("time_logs").insert([
        {
          date: formData.date,
          hours_spent: parseFloat(formData.hours_spent),
          task_id: formData.task_id,
          billed: formData.billed,
          description: formData.description || null,
          hourly_rate: formData.hourly_rate ? parseFloat(formData.hourly_rate) : null,
        },
      ]);

      if (error) throw error;

      toast({
        title: "Success",
        description: "Time logged successfully",
      });

      if (onSuccess) onSuccess();
    } catch (error: any) {
      toast({
        title: "Error",
        description: error.message || "Failed to log time",
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="space-y-2">
        <Label htmlFor="task">Task *</Label>
        <Select
          required
          value={formData.task_id}
          onValueChange={(value) => setFormData({ ...formData, task_id: value })}
        >
          <SelectTrigger>
            <SelectValue placeholder="Select a task" />
          </SelectTrigger>
          <SelectContent>
            {tasks.map((task) => (
              <SelectItem key={task.id} value={task.id}>
                {task.name} - {task.project_name}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div className="space-y-2">
          <Label htmlFor="date">Date *</Label>
          <Input
            id="date"
            type="date"
            required
            value={formData.date}
            onChange={(e) => setFormData({ ...formData, date: e.target.value })}
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="hours_spent">Hours Spent *</Label>
          <Input
            id="hours_spent"
            type="number"
            step="0.25"
            required
            value={formData.hours_spent}
            onChange={(e) => setFormData({ ...formData, hours_spent: e.target.value })}
            placeholder="0.0"
          />
        </div>
      </div>

      <div className="space-y-2">
        <Label htmlFor="hourly_rate">Hourly Rate ($)</Label>
        <Input
          id="hourly_rate"
          type="number"
          step="0.01"
          value={formData.hourly_rate}
          onChange={(e) => setFormData({ ...formData, hourly_rate: e.target.value })}
          placeholder="0.00"
        />
      </div>

      <div className="space-y-2">
        <Label htmlFor="description">Description</Label>
        <Textarea
          id="description"
          value={formData.description}
          onChange={(e) => setFormData({ ...formData, description: e.target.value })}
          placeholder="What did you work on?"
          rows={3}
        />
      </div>

      <div className="flex items-center space-x-2">
        <Checkbox
          id="billed"
          checked={formData.billed}
          onCheckedChange={(checked) => 
            setFormData({ ...formData, billed: checked as boolean })
          }
        />
        <Label htmlFor="billed" className="cursor-pointer">
          Mark as billed
        </Label>
      </div>

      <div className="flex gap-2 justify-end pt-4">
        {onCancel && (
          <Button type="button" variant="outline" onClick={onCancel}>
            Cancel
          </Button>
        )}
        <Button type="submit" disabled={loading}>
          {loading ? "Logging..." : "Log Time"}
        </Button>
      </div>
    </form>
  );
}
