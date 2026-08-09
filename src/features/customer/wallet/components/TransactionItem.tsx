import { ArrowDownCircle, ArrowUpCircle } from 'lucide-react'
import type { CoinTransactionItemData } from '../presenters'

export function TransactionItem({ transaction }: { transaction: CoinTransactionItemData }) {
  return (
    <div className="flex items-center gap-3 py-2.5">
      <span
        className={
          transaction.isCredit
            ? 'flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-success/10 text-success'
            : 'flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-destructive/10 text-destructive'
        }
      >
        {transaction.isCredit ? <ArrowDownCircle className="h-4.5 w-4.5" /> : <ArrowUpCircle className="h-4.5 w-4.5" />}
      </span>
      <div className="min-w-0 flex-1">
        <p className="text-sm text-foreground">{transaction.label}</p>
        <p className="text-xs text-muted-foreground">{transaction.timeLabel}</p>
      </div>
      <span
        className={
          transaction.isCredit
            ? 'font-numeric text-sm font-semibold text-success'
            : 'font-numeric text-sm font-semibold text-destructive'
        }
      >
        {transaction.isCredit ? '+' : '−'}
        {transaction.amount}
      </span>
    </div>
  )
}
