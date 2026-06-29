import { PanelLeftClose, PanelLeftOpen } from "lucide-react"
import { NavLink } from "react-router-dom"

import { Button } from "@/components/ui/button"
import { getNavigationForRole } from "@/lib/navigation"
import { roleLabels } from "@/lib/permissions"
import { Role } from "@/lib/types"
import { cn } from "@/lib/utils"

interface SidebarProps {
  role: Role
  isMobileOpen: boolean
  onToggleMobile: () => void
}

export function Sidebar({ role, isMobileOpen, onToggleMobile }: SidebarProps) {
  const groups = getNavigationForRole(role)

  return (
    <>
      <aside className={cn(
        "fixed inset-y-0 left-0 z-40 w-[240px] border-r border-white/10 bg-[var(--brand-navy)] text-white transition-transform duration-150 xl:translate-x-0",
        isMobileOpen ? "translate-x-0" : "-translate-x-full",
      )}>
        <div className="flex h-[60px] items-center justify-between border-b border-white/10 px-4">
          <div className="flex items-center gap-3">
            <img src="/nepal-emblem.svg" alt="Emblem of Nepal" className="h-10 w-10 object-contain" />
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-slate-300">G-HRMS</p>
              <p className="text-xs text-slate-300">{roleLabels[role]}</p>
            </div>
          </div>
          <Button variant="ghost" size="icon" className="xl:hidden text-white hover:bg-white/10 hover:text-white" onClick={onToggleMobile}>
            <PanelLeftClose className="h-4 w-4" />
          </Button>
        </div>
        <div className="scrollbar-thin h-[calc(100vh-60px)] overflow-y-auto px-3 py-4">
          {groups.map((group) => (
            <div key={group.title} className="mb-5">
              <p className="px-3 text-[11px] font-semibold uppercase tracking-[0.12em] text-slate-400">{group.title}</p>
              <nav className="mt-2 space-y-1">
                {group.items.map((item) => {
                  const Icon = item.icon
                  return (
                    <NavLink
                      key={item.path}
                      to={item.path}
                      onClick={() => isMobileOpen && onToggleMobile()}
                      className={({ isActive }) =>
                        cn(
                          "flex items-center gap-3 rounded-[8px] px-3 py-2.5 text-sm text-slate-200 transition-colors hover:bg-white/10",
                          isActive && "bg-white/12 text-white",
                        )
                      }
                    >
                      <Icon className="h-4 w-4" />
                      <span>{item.label}</span>
                    </NavLink>
                  )
                })}
              </nav>
            </div>
          ))}
        </div>
      </aside>
      <Button
        variant="secondary"
        size="icon"
        onClick={onToggleMobile}
        className="fixed left-4 top-3 z-30 xl:hidden"
      >
        <PanelLeftOpen className="h-4 w-4" />
      </Button>
      {isMobileOpen ? <button type="button" aria-label="Close sidebar" className="fixed inset-0 z-30 bg-slate-950/30 xl:hidden" onClick={onToggleMobile} /> : null}
    </>
  )
}
