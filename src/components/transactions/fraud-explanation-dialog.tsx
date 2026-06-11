"use client"

import * as React from "react"
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Sparkles, ShieldAlert, CheckCircle2, XCircle, Loader2 } from "lucide-react"
import { fraudExplanationSummary } from "@/ai/flows/fraud-explanation-summary"

interface Transaction {
  id: string
  user: string
  amount: string
  details: string
  risk: number
}

interface FraudExplanationDialogProps {
  isOpen: boolean
  setIsOpen: (open: boolean) => void
  transaction: Transaction
}

export function FraudExplanationDialog({ isOpen, setIsOpen, transaction }: FraudExplanationDialogProps) {
  const [explanation, setExplanation] = React.useState<string | null>(null)
  const [isLoading, setIsLoading] = React.useState(false)

  const generateExplanation = async () => {
    setIsLoading(true)
    try {
      const result = await fraudExplanationSummary({
        transactionDetails: `Transaction ID: ${transaction.id}, User: ${transaction.user}, Amount: ${transaction.amount}, Risk Score: ${transaction.risk}%. Flags: ${transaction.details}`
      })
      setExplanation(result.fraudExplanation)
    } catch (error) {
      setExplanation("Failed to generate AI explanation. Please try again.")
    } finally {
      setIsLoading(false)
    }
  }

  React.useEffect(() => {
    if (isOpen) {
      setExplanation(null)
      generateExplanation()
    }
  }, [isOpen, transaction.id])

  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogContent className="sm:max-w-[550px] bg-card border-border shadow-2xl overflow-hidden">
        <DialogHeader>
          <div className="flex items-center gap-2 mb-2">
            <div className="p-2 rounded-full bg-accent/10">
              <Sparkles className="h-5 w-5 text-accent" />
            </div>
            <DialogTitle className="text-xl font-headline">AI Fraud Analysis</DialogTitle>
          </div>
          <DialogDescription className="text-base">
            Natural language analysis of transaction <span className="font-mono text-accent">{transaction.id}</span>
          </DialogDescription>
        </DialogHeader>

        <div className="mt-4 space-y-4">
          <div className="grid grid-cols-2 gap-4 p-4 rounded-lg bg-muted/30 border border-border/50">
            <div>
              <p className="text-xs text-muted-foreground uppercase font-semibold">Risk Level</p>
              <p className={`text-lg font-bold ${transaction.risk > 75 ? 'text-destructive' : 'text-accent'}`}>
                {transaction.risk}% Probability
              </p>
            </div>
            <div>
              <p className="text-xs text-muted-foreground uppercase font-semibold">User</p>
              <p className="text-lg font-bold">{transaction.user}</p>
            </div>
          </div>

          <div className="space-y-2">
            <p className="text-sm font-semibold flex items-center gap-2">
              <ShieldAlert className="h-4 w-4 text-accent" />
              Expert Analysis
            </p>
            <div className="p-4 rounded-lg bg-secondary/50 border border-accent/20 text-sm leading-relaxed min-h-[120px] relative flex flex-col justify-center">
              {isLoading ? (
                <div className="flex flex-col items-center justify-center py-4 gap-2 text-muted-foreground">
                  <Loader2 className="h-6 w-6 animate-spin text-accent" />
                  <p className="text-xs animate-pulse">Consulting AI Analysis Engines...</p>
                </div>
              ) : explanation ? (
                <div className="animate-in fade-in slide-in-from-top-2 duration-300">
                  {explanation}
                </div>
              ) : (
                <p className="text-muted-foreground italic">Ready for analysis...</p>
              )}
            </div>
          </div>
        </div>

        <DialogFooter className="mt-6 gap-2 sm:gap-0">
          <Button variant="outline" className="flex-1 border-destructive text-destructive hover:bg-destructive/10" onClick={() => setIsOpen(false)}>
            <XCircle className="mr-2 h-4 w-4" /> Reject & Block
          </Button>
          <Button className="flex-1 bg-emerald-500 hover:bg-emerald-600 text-white" onClick={() => setIsOpen(false)}>
            <CheckCircle2 className="mr-2 h-4 w-4" /> Clear Transaction
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}