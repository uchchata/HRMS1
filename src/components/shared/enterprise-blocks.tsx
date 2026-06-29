import { BellRing, FileClock, ShieldCheck } from "lucide-react"
import { ReactNode } from "react"

import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Tone } from "@/lib/types"
import { cn } from "@/lib/utils"

const toneMap: Record<Tone, "success" | "warning" | "error" | "info" | "neutral"> = {
  success: "success",
  warning: "warning",
  error: "error",
  info: "info",
  neutral: "neutral",
}

export function PageIntro({
  eyebrow,
  title,
  description,
  actions,
}: {
  eyebrow: string
  title: string
  description: string
  actions?: ReactNode
}) {
  return (
    <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
      <div className="space-y-2">
        <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[var(--text-muted)]">{eyebrow}</p>
        <h1 className="text-[32px] font-bold tracking-[-0.02em] text-[var(--text-strong)]">{title}</h1>
        <p className="max-w-3xl text-sm leading-6 text-[var(--text-muted)]">{description}</p>
      </div>
      {actions ? <div className="flex flex-wrap items-center gap-2">{actions}</div> : null}
    </div>
  )
}

export function KpiCard({
  label,
  value,
  delta,
  tone,
}: {
  label: string
  value: string
  delta: string
  tone: Tone
}) {
  return (
    <Card>
      <CardHeader className="pb-2">
        <CardDescription className="text-[12px] font-semibold uppercase tracking-[0.12em]">{label}</CardDescription>
      </CardHeader>
      <CardContent className="space-y-3">
        <div className="text-[28px] font-bold tracking-[-0.02em] text-[var(--text-strong)]">{value}</div>
        <Badge variant={toneMap[tone]}>{delta}</Badge>
      </CardContent>
    </Card>
  )
}

export function SectionBlock({
  title,
  description,
  actions,
  children,
  className,
}: {
  title: string
  description?: string
  actions?: ReactNode
  children: ReactNode
  className?: string
}) {
  return (
    <Card className={cn("overflow-hidden", className)}>
      <CardHeader>
        <div>
          <CardTitle>{title}</CardTitle>
          {description ? <CardDescription className="mt-1">{description}</CardDescription> : null}
        </div>
        {actions}
      </CardHeader>
      <CardContent>{children}</CardContent>
    </Card>
  )
}

export function StatusBadge({ status }: { status: string }) {
  const variant = status.toLowerCase().includes("approve") || status.toLowerCase().includes("process") || status.toLowerCase().includes("verify") || status.toLowerCase().includes("record")
    ? "success"
    : status.toLowerCase().includes("pending") || status.toLowerCase().includes("review") || status.toLowerCase().includes("assessment")
      ? "warning"
      : status.toLowerCase().includes("reject") || status.toLowerCase().includes("exception") || status.toLowerCase().includes("escalated")
        ? "error"
        : "info"

  return <Badge variant={variant}>{status}</Badge>
}

export function ActivityList({ items }: { items: Array<{ id: string; title: string; detail: string; timestamp: string; tone?: Tone }> }) {
  return (
    <div className="space-y-4">
      {items.map((item) => (
        <div key={item.id} className="flex gap-3 rounded-[8px] border border-[var(--border-subtle)] bg-[var(--surface-muted)] px-4 py-3">
          <div className="mt-0.5">
            <BellRing className="h-4 w-4 text-[var(--brand-indigo)]" />
          </div>
          <div className="space-y-1">
            <div className="flex flex-wrap items-center gap-2">
              <p className="text-sm font-semibold text-[var(--text-strong)]">{item.title}</p>
              {item.tone ? <Badge variant={toneMap[item.tone]}>{item.timestamp}</Badge> : null}
            </div>
            <p className="text-sm text-[var(--text-muted)]">{item.detail}</p>
            {!item.tone ? <p className="text-xs text-[var(--text-subtle)]">{item.timestamp}</p> : null}
          </div>
        </div>
      ))}
    </div>
  )
}

export function TimelineList({
  items,
}: {
  items: Array<{ id: string; title: string; subtitle: string; date: string; detail: string }>
}) {
  return (
    <div className="space-y-5">
      {items.map((item, index) => (
        <div key={item.id} className="relative flex gap-4 pl-6">
          <div className="absolute left-0 top-1 flex h-3 w-3 items-center justify-center rounded-full bg-[var(--brand-indigo)]" />
          {index < items.length - 1 ? <div className="absolute left-[5px] top-4 h-[calc(100%+12px)] w-px bg-[var(--border-subtle)]" /> : null}
          <div className="space-y-1">
            <div className="flex flex-wrap items-center gap-2">
              <p className="text-sm font-semibold text-[var(--text-strong)]">{item.title}</p>
              <Badge variant="info">{item.date}</Badge>
            </div>
            <p className="text-sm text-[var(--text-muted)]">{item.subtitle}</p>
            <p className="text-sm text-[var(--text-subtle)]">{item.detail}</p>
          </div>
        </div>
      ))}
    </div>
  )
}

export function QuickActionPanel() {
  return (
    <SectionBlock
      title="Administrative Actions"
      description="Common actions are grouped here for high-frequency government workflows."
    >
      <div className="grid gap-3 md:grid-cols-3">
        <Button variant="secondary" className="justify-start">
          <FileClock className="h-4 w-4" />
          Submit leave request
        </Button>
        <Button variant="secondary" className="justify-start">
          <ShieldCheck className="h-4 w-4" />
          Review approval chain
        </Button>
        <Button variant="secondary" className="justify-start">
          <BellRing className="h-4 w-4" />
          Publish notice
        </Button>
      </div>
    </SectionBlock>
  )
}
