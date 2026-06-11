import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ShieldAlert, MapPin, Clock, CreditCard, ExternalLink } from "lucide-react";
import Link from "next/link";

const criticalAlerts = [
  {
    id: "ALT-001",
    type: "Account Takeover Attempt",
    severity: "Critical",
    time: "2 minutes ago",
    description: "Multiple failed login attempts followed by a high-value transaction attempt from an unrecognized TOR node.",
    customer: "Mark Spencer",
    location: "Unknown (IP: 104.22.1.201)"
  },
  {
    id: "ALT-002",
    type: "Velocity Attack",
    severity: "High",
    time: "15 minutes ago",
    description: "5 transactions occurred within 30 seconds across 3 different physical retailers in different states.",
    customer: "Alice Vane",
    location: "CA, TX, NY (Multiple)"
  },
  {
    id: "ALT-003",
    type: "BIN Attack Detection",
    severity: "Critical",
    time: "1 hour ago",
    description: "Pattern detection suggests a BIN attack. 45 sequential card number attempts detected on the same merchant gateway.",
    customer: "System Alert (Merchant ID: 4421)",
    location: "Global Gateway"
  }
];

export default function AlertsPage() {
  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <div>
        <h2 className="text-3xl font-bold tracking-tight font-headline">Fraud Alerts</h2>
        <p className="text-muted-foreground">High-priority security events requiring manual intervention.</p>
      </div>

      <div className="grid gap-6">
        {criticalAlerts.map((alert) => (
          <Card key={alert.id} className="bg-card/40 border-l-4 border-l-destructive shadow-lg">
            <CardHeader className="flex flex-row items-start justify-between">
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <Badge variant="destructive" className="uppercase tracking-wider text-[10px]">
                    {alert.severity}
                  </Badge>
                  <span className="text-xs text-muted-foreground flex items-center gap-1">
                    <Clock className="h-3 w-3" /> {alert.time}
                  </span>
                </div>
                <CardTitle className="text-xl font-headline mt-2">{alert.type}</CardTitle>
                <CardDescription className="text-base text-foreground/80 mt-1">
                  {alert.description}
                </CardDescription>
              </div>
              <Button variant="ghost" size="icon" asChild>
                <Link href="/dashboard/transactions">
                  <ExternalLink className="h-5 w-5" />
                </Link>
              </Button>
            </CardHeader>
            <CardContent>
              <div className="flex flex-wrap gap-4 text-sm text-muted-foreground">
                <div className="flex items-center gap-2 px-3 py-1 rounded-full bg-muted/50">
                  <CreditCard className="h-4 w-4" />
                  <span className="font-medium text-foreground">{alert.customer}</span>
                </div>
                <div className="flex items-center gap-2 px-3 py-1 rounded-full bg-muted/50">
                  <MapPin className="h-4 w-4" />
                  <span>{alert.location}</span>
                </div>
              </div>
              <div className="mt-6 flex gap-3">
                <Button variant="destructive" className="px-8">Shut Down Account</Button>
                <Button variant="outline" className="px-8">Mark as Resolved</Button>
                <Button variant="ghost" className="px-8">Ignore Pattern</Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}