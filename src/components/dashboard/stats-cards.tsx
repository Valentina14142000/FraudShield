import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { CreditCard, ShieldAlert, ShieldCheck, TrendingDown } from "lucide-react"

const stats = [
  {
    title: "Total Transactions",
    value: "142,394",
    description: "+12.5% from last month",
    icon: CreditCard,
    color: "text-primary"
  },
  {
    title: "Flagged Suspicious",
    value: "1,204",
    description: "0.84% detection rate",
    icon: ShieldAlert,
    color: "text-accent"
  },
  {
    title: "Cleared Transactions",
    value: "141,190",
    description: "99.16% verified safe",
    icon: ShieldCheck,
    color: "text-emerald-400"
  },
  {
    title: "Fraud Prevented",
    value: "$42.1k",
    description: "-4.2% fraud volume",
    icon: TrendingDown,
    color: "text-primary"
  }
]

export function StatsCards() {
  return (
    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
      {stats.map((stat) => (
        <Card key={stat.title} className="bg-card/50 border-border shadow-md">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              {stat.title}
            </CardTitle>
            <stat.icon className={`h-4 w-4 ${stat.color}`} />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold font-headline">{stat.value}</div>
            <p className="text-xs text-muted-foreground">
              {stat.description}
            </p>
          </CardContent>
        </Card>
      ))}
    </div>
  )
}