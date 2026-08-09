import { Outlet } from 'react-router-dom'
import { APP_TAGLINE } from '@config/constants'
import heroImage from '../../assets/hero.png'

export function AuthShell() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4 py-10">
      <div className="w-full max-w-sm">
        <div className="mb-8 text-center">
          <div className="mb-3 flex justify-center">
            <img
              src={heroImage}
              alt="V1 Service logo"
              className="h-14 w-auto object-contain drop-shadow-[0_10px_30px_rgba(15,23,42,0.12)]"
            />
          </div>
          <p className="mt-1 text-sm text-muted-foreground">
            {APP_TAGLINE}
          </p>
        </div>
        <div className="glass-panel rounded-3xl p-6">
          <Outlet />
        </div>
      </div>
    </div>
  )
}
