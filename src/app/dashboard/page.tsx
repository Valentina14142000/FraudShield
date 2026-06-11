import { StatsCards } from "@/components/dashboard/stats-cards";
import { FraudChart } from "@/components/dashboard/fraud-chart";
import { RecentAlerts } from "@/components/dashboard/recent-alerts";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { ShieldCheck, ShieldAlert, Activity } from "lucide-react";

export default function DashboardPage() {
  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <div className="flex flex-col gap-2">
        <h2 className="text-3xl font-bold tracking-tight font-headline">Platform Overview</h2>
        <p className="text-muted-foreground">Real-time fraud monitoring and AI-driven analysis.</p>
      </div>

      <StatsCards />

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-7">
        <Card className="col-span-4 bg-card/50 border-border">
          <CardHeader>
            <CardTitle className="font-headline flex items-center gap-2">
              <Activity className="h-5 w-5 text-primary" />
              Transaction Activity
            </CardTitle>
            <CardDescription>
              Volume of transactions vs. detected threats over the last 30 days.
            </CardDescription>
          </CardHeader>
          <CardContent className="pl-2">
            <FraudChart />
          </CardContent>
        </Card>
        
        <Card className="col-span-3 bg-card/50 border-border">
          <CardHeader>
            <CardTitle className="font-headline flex items-center gap-2 text-accent">
              <ShieldAlert className="h-5 w-5" />
              Critical Alerts
            </CardTitle>
            <CardDescription>
              Highest risk transactions requiring immediate review.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <RecentAlerts />
          </CardContent>
        </Card>
      </div>
    </div>
  );
}