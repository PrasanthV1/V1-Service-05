import { Outlet } from 'react-router-dom'
import { SellerSidebar } from './SellerSidebar'
import { SellerTopBar } from './SellerTopBar'

export function SellerShell() {
  return (
    <div className="min-h-screen bg-background">
      <SellerSidebar />
      <div className="lg:pl-64">
        <SellerTopBar />
        <main className="mx-auto max-w-6xl px-4 py-6 sm:px-6 lg:px-8">
          <Outlet />
        </main>
      </div>
    </div>
  )
}
