import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { BarChart3, TrendingUp, ShieldCheck, AlertTriangle } from "lucide-react";

export default function AnalyticsPage() {
  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <div>
        <h2 className="text-3xl font-bold tracking-tight font-headline">Fraud Analytics</h2>
        <p className="text-muted-foreground">Deep dive into detection metrics and system performance.</p>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        <Card className="bg-card/50 border-border">
          <CardHeader>
            <CardTitle className="text-sm font-medium flex items-center gap-2">
              <ShieldCheck className="h-4 w-4 text-emerald-400" />
              False Positive Rate
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">1.2%</div>
            <p className="text-xs text-muted-foreground">-0.4% from last month</p>
          </CardContent>
        </Card>
        <Card className="bg-card/50 border-border">
          <CardHeader>
            <CardTitle className="text-sm font-medium flex items-center gap-2">
              <TrendingUp className="h-4 w-4 text-primary" />
              ML Model Precision
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">98.4%</div>
            <p className="text-xs text-muted-foreground">XGBoost v2.1 Active</p>
          </CardContent>
        </Card>
        <Card className="bg-card/50 border-border">
          <CardHeader>
            <CardTitle className="text-sm font-medium flex items-center gap-2">
              <AlertTriangle className="h-4 w-4 text-accent" />
              Avg. Detection Time
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">140ms</div>
            <p className="text-xs text-muted-foreground">Real-time edge analysis</p>
          </CardContent>
        </Card>
      </div>

      <Card className="bg-card/50 border-border min-h-[400px] flex flex-col items-center justify-center text-center p-12">
        <div className="p-6 rounded-full bg-primary/10 mb-6">
          <BarChart3 className="h-12 w-12 text-primary" />
        </div>
        <h3 className="text-2xl font-bold font-headline mb-2">Detailed Reports Generator</h3>
        <p className="text-muted-foreground max-w-md">
          Custom analytical views including Cohort Analysis, Geographic Heatmaps, and Merchant Category Trends are available for enterprise export.
        </p>
        <div className="mt-8">
          <button className="bg-primary hover:bg-primary/90 text-white px-8 py-2 rounded-md font-medium transition-colors">
            Generate Quarterly Report
          </button>
        </div>
      </Card>
    </div>
  );
}