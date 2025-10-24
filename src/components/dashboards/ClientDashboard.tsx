import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { DollarSign, Mail, Phone, FileText } from "lucide-react";

export default function ClientDashboard() {
  // Mock data - will be replaced with real Supabase queries
  const clients = [
    {
      id: 1,
      name: "Acme Corp",
      email: "contact@acmecorp.com",
      phone: "(555) 123-4567",
      defaultRate: 125,
      activeProjects: 2,
      totalInvoiced: 45000,
      outstandingInvoices: [
        { id: "INV-2024-001", amount: 5000, status: "Sent", dueDate: "2024-03-15" },
        { id: "INV-2024-005", amount: 3500, status: "Overdue", dueDate: "2024-02-28" },
      ],
    },
    {
      id: 2,
      name: "StartupXYZ",
      email: "hello@startupxyz.io",
      phone: "(555) 234-5678",
      defaultRate: 150,
      activeProjects: 1,
      totalInvoiced: 28000,
      outstandingInvoices: [
        { id: "INV-2024-003", amount: 7500, status: "Sent", dueDate: "2024-03-20" },
      ],
    },
    {
      id: 3,
      name: "FinTech Co",
      email: "projects@fintech.co",
      phone: "(555) 345-6789",
      defaultRate: 175,
      activeProjects: 1,
      totalInvoiced: 15000,
      outstandingInvoices: [],
    },
    {
      id: 4,
      name: "Fashion Boutique",
      email: "info@fashionboutique.com",
      phone: "(555) 456-7890",
      defaultRate: 100,
      activeProjects: 0,
      totalInvoiced: 0,
      outstandingInvoices: [],
    },
  ];

  const getInvoiceStatusColor = (status: string) => {
    switch (status) {
      case "Paid": return "bg-green-100 text-green-800";
      case "Sent": return "bg-blue-100 text-blue-800";
      case "Overdue": return "bg-red-100 text-red-800";
      case "Draft": return "bg-gray-100 text-gray-800";
      default: return "bg-gray-100 text-gray-800";
    }
  };

  return (
    <div className="min-h-screen bg-background p-6">
      <div className="max-w-7xl mx-auto space-y-6">
        {/* Header */}
        <div>
          <h1 className="text-3xl font-bold">Clients</h1>
          <p className="text-muted-foreground mt-1">Manage your clients and track outstanding invoices</p>
        </div>

        {/* Summary Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium">Total Clients</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{clients.length}</div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium">Active Projects</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">
                {clients.reduce((sum, client) => sum + client.activeProjects, 0)}
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium">Outstanding Invoices</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">
                {clients.reduce((sum, client) => sum + client.outstandingInvoices.length, 0)}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Clients Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {clients.map((client) => (
            <Card key={client.id} className="hover:shadow-lg transition-shadow">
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
                    ${client.defaultRate}/hr
                  </Badge>
                </div>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {/* Client Stats */}
                  <div className="grid grid-cols-2 gap-4 p-3 rounded-lg bg-muted/50">
                    <div>
                      <p className="text-xs text-muted-foreground">Active Projects</p>
                      <p className="text-lg font-semibold">{client.activeProjects}</p>
                    </div>
                    <div>
                      <p className="text-xs text-muted-foreground">Total Invoiced</p>
                      <p className="text-lg font-semibold">${client.totalInvoiced.toLocaleString()}</p>
                    </div>
                  </div>

                  {/* Outstanding Invoices */}
                  <div>
                    <div className="flex items-center gap-2 mb-2">
                      <FileText className="h-4 w-4 text-muted-foreground" />
                      <h4 className="text-sm font-semibold">Outstanding Invoices</h4>
                    </div>
                    
                    {client.outstandingInvoices.length > 0 ? (
                      <div className="space-y-2">
                        {client.outstandingInvoices.map((invoice) => (
                          <div key={invoice.id} className="flex items-center justify-between p-2 rounded border bg-card text-sm">
                            <div className="flex items-center gap-2">
                              <span className="font-medium">{invoice.id}</span>
                              <Badge className={`text-xs ${getInvoiceStatusColor(invoice.status)}`}>
                                {invoice.status}
                              </Badge>
                            </div>
                            <div className="text-right">
                              <p className="font-semibold">${invoice.amount.toLocaleString()}</p>
                              <p className="text-xs text-muted-foreground">Due {invoice.dueDate}</p>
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
          ))}
        </div>
      </div>
    </div>
  );
}