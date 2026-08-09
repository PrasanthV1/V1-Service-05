import { Outlet } from 'react-router-dom'
import { CustomerTopBar } from './CustomerTopBar'
import { BottomNav } from './BottomNav'

/**
 * Wraps every /app/* route. Views render inside <Outlet />; this shell
 * owns only layout chrome (top bar, bottom nav) — no business logic.
 */
export function CustomerShell() {
  return (
    <div className="min-h-screen bg-background">
      <CustomerTopBar />
      <main className="mx-auto max-w-3xl px-4 pb-28 pt-4 sm:pb-8">
        <Outlet />
      </main>
      <BottomNav />
    </div>
  )
}
