interface RouteScaffoldProps {
  moduleName: string
  phase: string
}

/**
 * SCAFFOLDING ONLY. Confirms a route resolves and its guard/layout
 * wiring works before the real screen exists. Every usage below is
 * replaced with a real View in its corresponding roadmap phase —
 * this component itself should have zero references left once all
 * 16 phases are complete.
 */
export function RouteScaffold({ moduleName, phase }: RouteScaffoldProps) {
  return (
    <div className="flex min-h-[50vh] flex-col items-center justify-center gap-2 rounded-2xl border border-dashed border-border p-10 text-center">
      <p className="font-display text-sm font-semibold text-muted-foreground">
        {moduleName}
      </p>
      <p className="text-xs text-muted-foreground">Built in {phase} — routing verified ✓</p>
    </div>
  )
}
