"use client"

import * as React from "react"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { 
  MoreHorizontal, 
  ShieldCheck, 
  ShieldAlert, 
  Eye, 
  Sparkles,
  CheckCircle2,
  XCircle
} from "lucide-react"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { FraudExplanationDialog } from "./fraud-explanation-dialog"

const transactions = [
  {
    id: "TX-9021",
    date: "2024-05-12 14:32:01",
    user: "Sarah Jenkins",
    card: "**** 4421",
    amount: "$1,250.00",
    status: "Flagged",
    risk: 84,
    details: "High-value electronics purchase from an unknown IP address in Singapore. Multiple card entry attempts detected."
  },
  {
    id: "TX-9022",
    date: "2024-05-12 14:35:12",
    user: "Michael Scott",
    card: "**** 1189",
    amount: "$42.50",
    status: "Verified",
    risk: 4,
    details: "Grocery store transaction within user's usual spending range and location."
  },
  {
    id: "TX-9023",
    date: "2024-05-12 14:40:55",
    user: "Angela Martin",
    card: "**** 0092",
    amount: "$3,100.00",
    status: "Flagged",
    risk: 91,
    details: "Large wire transfer to a newly added offshore account. Previous activity showed low balances and small retail spend."
  },
  {
    id: "TX-9024",
    date: "2024-05-12 14:45:33",
    user: "Kevin Malone",
    card: "**** 2234",
    amount: "$18.99",
    status: "Verified",
    risk: 12,
    details: "Standard subscription payment for cloud storage service."
  },
  {
    id: "TX-9025",
    date: "2024-05-12 14:50:11",
    user: "Jim Halpert",
    card: "**** 5567",
    amount: "$850.00",
    status: "Pending",
    risk: 45,
    details: "Flight booking. Domestic travel, but slightly higher velocity than usual for this user."
  },
  {
    id: "TX-9026",
    date: "2024-05-12 14:55:00",
    user: "Pam Beesly",
    card: "**** 7781",
    amount: "$12.00",
    status: "Verified",
    risk: 2,
    details: "Small coffee shop transaction near work address."
  }
]

export function TransactionTable() {
  const [selectedTx, setSelectedTx] = React.useState<typeof transactions[0] | null>(null);
  const [isDialogOpen, setIsDialogOpen] = React.useState(false);

  const handleAiAnalyze = (tx: typeof transactions[0]) => {
    setSelectedTx(tx);
    setIsDialogOpen(true);
  };

  return (
    <>
      <Table>
        <TableHeader className="bg-muted/50">
          <TableRow>
            <TableHead className="w-[100px]">ID</TableHead>
            <TableHead>Date/Time</TableHead>
            <TableHead>Customer</TableHead>
            <TableHead>Method</TableHead>
            <TableHead>Amount</TableHead>
            <TableHead>Risk Score</TableHead>
            <TableHead>Status</TableHead>
            <TableHead className="text-right">Actions</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {transactions.map((tx) => (
            <TableRow key={tx.id} className="group transition-colors hover:bg-muted/30">
              <TableCell className="font-mono text-xs font-medium">{tx.id}</TableCell>
              <TableCell className="text-muted-foreground whitespace-nowrap">{tx.date}</TableCell>
              <TableCell className="font-medium">{tx.user}</TableCell>
              <TableCell className="text-muted-foreground">{tx.card}</TableCell>
              <TableCell className="font-semibold">{tx.amount}</TableCell>
              <TableCell>
                <div className="flex items-center gap-2">
                  <div className="h-2 w-full max-w-[60px] rounded-full bg-secondary overflow-hidden">
                    <div 
                      className={`h-full ${
                        tx.risk > 75 ? 'bg-destructive' : tx.risk > 40 ? 'bg-accent' : 'bg-emerald-400'
                      }`}
                      style={{ width: `${tx.risk}%` }}
                    />
                  </div>
                  <span className="text-xs font-bold">{tx.risk}%</span>
                </div>
              </TableCell>
              <TableCell>
                <Badge 
                  variant="secondary" 
                  className={`gap-1 ${
                    tx.status === 'Flagged' ? 'bg-destructive/10 text-destructive border-destructive/20' : 
                    tx.status === 'Verified' ? 'bg-emerald-400/10 text-emerald-400 border-emerald-400/20' : 
                    'bg-accent/10 text-accent border-accent/20'
                  }`}
                >
                  {tx.status === 'Flagged' ? <ShieldAlert className="h-3 w-3" /> : 
                   tx.status === 'Verified' ? <ShieldCheck className="h-3 w-3" /> : 
                   <Sparkles className="h-3 w-3" />}
                  {tx.status}
                </Badge>
              </TableCell>
              <TableCell className="text-right">
                <div className="flex items-center justify-end gap-2">
                  {tx.status === 'Flagged' && (
                    <Button 
                      size="sm" 
                      variant="ghost" 
                      className="h-8 px-2 text-accent hover:text-accent hover:bg-accent/10 gap-1"
                      onClick={() => handleAiAnalyze(tx)}
                    >
                      <Sparkles className="h-3.5 w-3.5" />
                      AI Analysis
                    </Button>
                  )}
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <Button variant="ghost" className="h-8 w-8 p-0">
                        <MoreHorizontal className="h-4 w-4" />
                      </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end" className="w-48">
                      <DropdownMenuLabel>Actions</DropdownMenuLabel>
                      <DropdownMenuItem className="gap-2">
                        <Eye className="h-4 w-4" /> View Details
                      </DropdownMenuItem>
                      <DropdownMenuSeparator />
                      <DropdownMenuItem className="gap-2 text-emerald-400 focus:text-emerald-400">
                        <CheckCircle2 className="h-4 w-4" /> Approve
                      </DropdownMenuItem>
                      <DropdownMenuItem className="gap-2 text-destructive focus:text-destructive">
                        <XCircle className="h-4 w-4" /> Block Transaction
                      </DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
                </div>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
      
      {selectedTx && (
        <FraudExplanationDialog 
          isOpen={isDialogOpen} 
          setIsOpen={setIsDialogOpen} 
          transaction={selectedTx}
        />
      )}
    </>
  )
}