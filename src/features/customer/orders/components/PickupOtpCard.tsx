import { KeyRound } from 'lucide-react'

export function PickupOtpCard({ otp }: { otp: string }) {
  return (
    <div className="flex flex-col items-center gap-2 rounded-2xl bg-primary/10 p-5 text-center">
      <KeyRound className="h-6 w-6 text-primary" />
      <p className="text-sm font-medium text-foreground">Show this code at the shop</p>
      <p className="font-numeric text-3xl font-bold tracking-[0.3em] text-primary">{otp}</p>
    </div>
  )
}
