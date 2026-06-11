"use client"

import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Button } from "@/components/ui/button"
import { ShieldAlert, ChevronRight } from "lucide-react"
import Link from "next/link"

const alerts = [
  {
    id: "tx_9381",
    user: "James Wilson",
    initials: "JW",
    amount: "$4,299.00",
    reason: "Unusual Geo-location",
    risk: "Critical"
  },
  {
    id: "tx_1204",
    user: "Sarah Chen",
    initials: "SC",
    amount: "$1,150.00",
    reason: "Multiple Rapid Declines",
    risk: "High"
  },
  {
    id: "tx_5521",
    user: "Robert Miller",
    initials: "RM",
    amount: "$892.50",
    reason: "Velocity Threshold Exceeded",
    risk: "High"
  },
  {
    id: "tx_3342",
    user: "Elena Rodriguez",
    initials: "ER",
    amount: "$2,400.00",
    reason: "Bypass Attempt Detected",
    risk: "Critical"
  },
  {
    id: "tx_0012",
    user: "David Smith",
    initials: "DS",
    amount: "$55.00",
    reason: "Mismatched Billing Address",
    risk: "Medium"
  }
]

export function RecentAlerts() {
  return (
    <div className="space-y-4">
      <ScrollArea className="h-[350px] pr-4">
        <div className="space-y-4">
          {alerts.map((alert) => (
            <div key={alert.id} className="flex items-center gap-4 p-3 rounded-lg hover:bg-muted/50 transition-colors group">
              <Avatar className="h-9 w-9 border border-border">
                <AvatarFallback className="bg-primary/20 text-primary-foreground text-xs font-bold">
                  {alert.initials}
                </AvatarFallback>
              </Avatar>
              <div className="flex-1 space-y-1">
                <div className="text-sm font-medium leading-none flex items-center gap-2">
                  {alert.user}
                  <Badge 
                    variant="outline" 
                    className={
                      alert.risk === 'Critical' 
                        ? 'border-destructive text-destructive bg-destructive/10' 
                        : alert.risk === 'High' 
                          ? 'border-accent text-accent bg-accent/10' 
                          : 'border-muted text-muted-foreground'
                    }
                  >
                    {alert.risk}
                  </Badge>
                </div>
                <p className="text-xs text-muted-foreground">
                  {alert.reason} • <span className="font-semibold text-foreground">{alert.amount}</span>
                </p>
              </div>
              <Button size="icon" variant="ghost" className="h-8 w-8 opacity-0 group-hover:opacity-100 transition-opacity" asChild>
                <Link href={`/dashboard/transactions`}>
                  <ChevronRight className="h-4 w-4" />
                </Link>
              </Button>
            </div>
          ))}
        </div>
      </ScrollArea>
      <Button variant="outline" className="w-full text-xs" asChild>
        <Link href="/dashboard/transactions">View All Transactions</Link>
      </Button>
    </div>
  )
}
