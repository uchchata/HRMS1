import { useEffect, useState } from "react"
import { Outlet } from "react-router-dom"

import { CommandPalette } from "@/components/shell/command-palette"
import { Sidebar } from "@/components/shell/sidebar"
import { TopNav } from "@/components/shell/top-nav"
import { useAuth } from "@/features/auth/auth-context"

export function AppShell() {
  const { user } = useAuth()
  const [isMobileOpen, setIsMobileOpen] = useState(false)
  const [isPaletteOpen, setIsPaletteOpen] = useState(false)

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === "k") {
        event.preventDefault()
        setIsPaletteOpen((value) => !value)
      }
    }

    window.addEventListener("keydown", onKeyDown)
    return () => window.removeEventListener("keydown", onKeyDown)
  }, [])

  if (!user) return null

  return (
    <div className="min-h-screen bg-[var(--surface-app)] text-[var(--text-strong)]">
      <Sidebar role={user.role} isMobileOpen={isMobileOpen} onToggleMobile={() => setIsMobileOpen((value) => !value)} />
      <TopNav onOpenPalette={() => setIsPaletteOpen(true)} />
      <main className="pt-[60px] xl:pl-[240px]">
        <div className="mx-auto max-w-[1440px] px-4 py-8 xl:px-6 xl:py-8">
          <Outlet />
        </div>
      </main>
      <CommandPalette open={isPaletteOpen} onOpenChange={setIsPaletteOpen} role={user.role} />
    </div>
  )
}
