import { cn } from '@lib/utils'

interface FirebaseSetupNoticeProps {
  className?: string
}

export function FirebaseSetupNotice({ className }: FirebaseSetupNoticeProps) {
  function handleConnect() {
    window.open('https://console.firebase.google.com/', '_blank', 'noopener,noreferrer')
  }

  return (
    <div
      className={cn(
        'rounded-2xl border border-primary/20 bg-primary/8 p-3 text-sm shadow-sm',
        className
      )}
      role="status"
    >
      <p className="font-semibold text-foreground">Connect Firebase to continue</p>
      <p className="mt-1 text-muted-foreground">
        The app is running in demo mode until your Firebase project is connected.
      </p>
      <button
        type="button"
        onClick={handleConnect}
        className="mt-3 inline-flex items-center rounded-full bg-primary px-3 py-1.5 text-sm font-semibold text-primary-foreground transition hover:brightness-110"
      >
        Connect Firebase
      </button>
    </div>
  )
}
