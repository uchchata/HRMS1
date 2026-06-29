import { Command as CommandPrimitive } from "cmdk"
import { Search } from "lucide-react"
import { useMemo } from "react"
import { useNavigate } from "react-router-dom"

import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { getNavigationForRole } from "@/lib/navigation"
import { roleLabels } from "@/lib/permissions"
import { Role } from "@/lib/types"

interface CommandPaletteProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  role: Role
}

export function CommandPalette({ open, onOpenChange, role }: CommandPaletteProps) {
  const navigate = useNavigate()

  const items = useMemo(
    () =>
      getNavigationForRole(role).flatMap((group) =>
        group.items.map((item) => ({ ...item, group: group.title })),
      ),
    [role],
  )

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="p-0">
        <DialogHeader className="border-b border-[var(--border-subtle)] px-5 py-4">
          <DialogTitle>Command menu</DialogTitle>
          <p className="text-sm text-[var(--text-muted)]">Authorized modules for {roleLabels[role]}.</p>
        </DialogHeader>
        <CommandPrimitive className="overflow-hidden rounded-b-[8px]">
          <div className="flex items-center border-b border-[var(--border-subtle)] px-4">
            <Search className="mr-2 h-4 w-4 text-[var(--text-subtle)]" />
            <CommandPrimitive.Input className="h-12 w-full bg-transparent text-sm outline-none placeholder:text-[var(--text-subtle)]" placeholder="Search modules and actions" />
          </div>
          <CommandPrimitive.List className="max-h-[360px] overflow-y-auto p-2">
            <CommandPrimitive.Empty className="px-3 py-6 text-sm text-[var(--text-muted)]">
              No matching module.
            </CommandPrimitive.Empty>
            {items.map((item) => {
              const Icon = item.icon
              return (
                <CommandPrimitive.Item
                  key={item.path}
                  value={`${item.label} ${item.group}`}
                  onSelect={() => {
                    navigate(item.path)
                    onOpenChange(false)
                  }}
                  className="flex cursor-pointer items-center gap-3 rounded-[8px] px-3 py-3 text-sm text-[var(--text-strong)] outline-none hover:bg-[var(--surface-muted)] data-[selected=true]:bg-[var(--surface-muted)]"
                >
                  <Icon className="h-4 w-4 text-[var(--brand-indigo)]" />
                  <div>
                    <div className="font-medium">{item.label}</div>
                    <div className="text-xs text-[var(--text-muted)]">{item.group}</div>
                  </div>
                </CommandPrimitive.Item>
              )
            })}
          </CommandPrimitive.List>
        </CommandPrimitive>
      </DialogContent>
    </Dialog>
  )
}
