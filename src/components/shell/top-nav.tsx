import { Globe2, LogOut, MoonStar, Search, SunMedium } from "lucide-react"
import { useTheme } from "next-themes"
import { useTranslation } from "react-i18next"
import { useLocation, useNavigate } from "react-router-dom"

import { Avatar } from "@/components/ui/avatar"
import { Button } from "@/components/ui/button"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import { Separator } from "@/components/ui/separator"
import { useAuth } from "@/features/auth/auth-context"
import { getNavigationForRole } from "@/lib/navigation"
import { roleLabels } from "@/lib/permissions"

export function TopNav({ onOpenPalette }: { onOpenPalette: () => void }) {
  const { t, i18n } = useTranslation()
  const { theme, setTheme } = useTheme()
  const { user, logout } = useAuth()
  const location = useLocation()
  const navigate = useNavigate()

  if (!user) return null

  const currentItem = getNavigationForRole(user.role)
    .flatMap((group) => group.items)
    .find((item) => item.path === location.pathname)

  return (
    <header className="fixed left-0 right-0 top-0 z-20 h-[60px] border-b border-[var(--border-subtle)] bg-[var(--surface-card)] xl:left-[240px]">
      <div className="mx-auto flex h-full max-w-[1440px] items-center justify-between gap-3 px-4 xl:px-6">
        <div className="min-w-0 pl-12 xl:pl-0">
          <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[var(--text-muted)]">{t("appName")}</p>
          <p className="truncate text-sm font-medium text-[var(--text-strong)]">{currentItem?.label ?? "Dashboard"}</p>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="outline" onClick={onOpenPalette}>
            <Search className="h-4 w-4" />
            Search
          </Button>
          <Button variant="outline" size="icon" onClick={() => setTheme(theme === "dark" ? "light" : "dark")}>
            {theme === "dark" ? <SunMedium className="h-4 w-4" /> : <MoonStar className="h-4 w-4" />}
          </Button>
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="outline" size="icon">
                <Globe2 className="h-4 w-4" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuItem onClick={() => void i18n.changeLanguage("en")}>English</DropdownMenuItem>
              <DropdownMenuItem onClick={() => void i18n.changeLanguage("ne")}>Nepali</DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <button className="flex items-center gap-3 rounded-[8px] px-2 py-1.5 transition-colors hover:bg-[var(--surface-muted)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ring)]">
                <Avatar name={user.name} className="h-9 w-9" />
                <div className="hidden text-left md:block">
                  <div className="text-sm font-medium text-[var(--text-strong)]">{user.name}</div>
                  <div className="text-xs text-[var(--text-muted)]">{roleLabels[user.role]}</div>
                </div>
              </button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-60">
              <div className="px-3 py-2">
                <p className="text-sm font-semibold text-[var(--text-strong)]">{user.name}</p>
                <p className="text-xs text-[var(--text-muted)]">{user.department}</p>
              </div>
              <Separator className="my-1" />
              <DropdownMenuItem onClick={() => navigate("/profile")}>Profile</DropdownMenuItem>
              <DropdownMenuItem onClick={() => navigate("/settings")}>Settings</DropdownMenuItem>
              <DropdownMenuItem onClick={() => logout()}>
                <LogOut className="mr-2 h-4 w-4" />
                Sign out
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </div>
    </header>
  )
}
