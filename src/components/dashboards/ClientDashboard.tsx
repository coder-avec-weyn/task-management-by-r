import { useEffect, useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Mail, Phone, FileText } from "lucide-react";
import { supabase } from "@/lib/supabase";
import { useToast } from "@/components/ui/use-toast";

interface Invoice {
  id: string;
  invoice_id: string;
  amount: number;
  status: string;
  date_due: string | null;
}

interface Client {
  id: string;
  name: string;
  email: string;
  phone: string | null;
  default_rate: number;
  activeProjects: number;
  totalInvoiced: number;
  outstandingInvoices: Invoice[];
}

export default function ClientDashboard() {
  const { toast } = useToast();
  const [clients, setClients] = useState<Client[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchClients();
  }, []);

  const fetchClients = async () => {
    try {
      const { data: clientsData, error: clientsError } = await supabase
        .from("clients")
        .select("*")
        .order("name");

      if (clientsError) throw clientsError;

      // Fetch additional data for each client
      const clientsWithDetails = await Promise.all(
        (clientsData || []).map(async (client) => {
          // Count active projects
          const { data: projects } = await supabase
            .from("projects")
            .select("id")
            .eq("client_id", client.id)
            .eq("status", "Active");

          // Get all invoices
          const { data: allInvoices } = await supabase
            .from("invoices")
            .select("*")
            .eq("client_id", client.id);

          const totalInvoiced =
            allInvoices?.reduce((sum, inv) => sum + inv.amount, 0) || 0;

          // Get outstanding invoices (Sent or Overdue)
          const outstandingInvoices =
            allInvoices?.filter(
              (inv) => inv.status === "Sent" || inv.status === "Overdue",
            ) || [];

          return {
            id: client.id,
            name: client.name,
            email: client.email,
            phone: client.phone,
            default_rate: client.default_rate,
            activeProjects: projects?.length || 0,
            totalInvoiced,
            outstandingInvoices,
          };
        }),
      );

      setClients(clientsWithDetails);
    } catch (error: any) {
      toast({
        title: "Error",
        description: error.message || "Failed to load clients",
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  };

  const getInvoiceStatusColor = (status: string) => {
    switch (status) {
      case "Paid":
        return "bg-green-100 text-green-800";
      case "Sent":
        return "bg-blue-100 text-blue-800";
      case "Overdue":
        return "bg-red-100 text-red-800";
      case "Draft":
        return "bg-gray-100 text-gray-800";
      default:
        return "bg-gray-100 text-gray-800";
    }
  };

  return (
    <div className="min-h-screen bg-background p-6">
      <div className="max-w-7xl mx-auto space-y-6">
        {/* Header */}
        <div>
          <h1 className="text-3xl font-bold">Clients</h1>
          <p className="text-muted-foreground mt-1">
            Manage your clients and track outstanding invoices
          </p>
        </div>

        {/* Summary Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium">
                Total Clients
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{clients.length}</div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium">
                Active Projects
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">
                {clients.reduce(
                  (sum, client) => sum + client.activeProjects,
                  0,
                )}
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium">
                Outstanding Invoices
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">
                {clients.reduce(
                  (sum, client) => sum + client.outstandingInvoices.length,
                  0,
                )}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Clients Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {loading ? (
            <div className="col-span-full text-center py-8 text-muted-foreground">
              Loading...
            </div>
          ) : clients.length > 0 ? (
            clients.map((client) => (
              <Card
                key={client.id}
                className="hover:shadow-lg transition-shadow"
              >
                <CardHeader>
                  <div className="flex items-start justify-between">
                    <div>
                      <CardTitle className="text-xl">{client.name}</CardTitle>
                      <div className="flex flex-col gap-1 mt-2 text-sm text-muted-foreground">
                        <div className="flex items-center gap-2">
                          <Mail className="h-3 w-3" />
                          <span>{client.email}</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <Phone className="h-3 w-3" />
                          <span>{client.phone}</span>
                        </div>
                      </div>
                    </div>
                    <Badge variant="secondary" className="text-xs">
                      ${client.default_rate}/hr
                    </Badge>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {/* Client Stats */}
                    <div className="grid grid-cols-2 gap-4 p-3 rounded-lg bg-muted/50">
                      <div>
                        <p className="text-xs text-muted-foreground">
                          Active Projects
                        </p>
                        <p className="text-lg font-semibold">
                          {client.activeProjects}
                        </p>
                      </div>
                      <div>
                        <p className="text-xs text-muted-foreground">
                          Total Invoiced
                        </p>
                        <p className="text-lg font-semibold">
                          ${client.totalInvoiced.toLocaleString()}
                        </p>
                      </div>
                    </div>

                    {/* Outstanding Invoices */}
                    <div>
                      <div className="flex items-center gap-2 mb-2">
                        <FileText className="h-4 w-4 text-muted-foreground" />
                        <h4 className="text-sm font-semibold">
                          Outstanding Invoices
                        </h4>
                      </div>

                      {client.outstandingInvoices.length > 0 ? (
                        <div className="space-y-2">
                          {client.outstandingInvoices.map((invoice) => (
                            <div
                              key={invoice.id}
                              className="flex items-center justify-between p-2 rounded border bg-card text-sm"
                            >
                              <div className="flex items-center gap-2">
                                <span className="font-medium">
                                  {invoice.invoice_id}
                                </span>
                                <Badge
                                  className={`text-xs ${getInvoiceStatusColor(invoice.status)}`}
                                >
                                  {invoice.status}
                                </Badge>
                              </div>
                              <div className="text-right">
                                <p className="font-semibold">
                                  ${invoice.amount.toLocaleString()}
                                </p>
                                <p className="text-xs text-muted-foreground">
                                  Due{" "}
                                  {invoice.date_due
                                    ? new Date(
                                        invoice.date_due,
                                      ).toLocaleDateString()
                                    : "N/A"}
                                </p>
                              </div>
                            </div>
                          ))}
                        </div>
                      ) : (
                        <p className="text-sm text-muted-foreground text-center py-3 bg-muted/30 rounded">
                          No outstanding invoices
                        </p>
                      )}
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))
          ) : (
            <div className="col-span-full text-center py-8 text-muted-foreground">
              No clients yet
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
