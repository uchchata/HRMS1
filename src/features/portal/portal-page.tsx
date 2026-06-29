import { CalendarClock, FileArchive, ReceiptText, UserRound } from "lucide-react"

import { PageIntro, SectionBlock } from "@/components/shared/enterprise-blocks"
import { Button } from "@/components/ui/button"
import { useAuth } from "@/features/auth/auth-context"

export default function PortalPage() {
  const { user } = useAuth()
  const portalHighlights = [
    { title: "Profile", detail: user?.designation ?? "Employee", icon: UserRound },
    { title: "Leave balance", detail: "CL 9 | SL 12 | AL 18", icon: CalendarClock },
    { title: "Attendance", detail: "Present 22 / 24 days", icon: CalendarClock },
    { title: "Payslips", detail: "Ashadh 2083 available", icon: ReceiptText },
  ]

  return (
    <div className="space-y-6">
      <PageIntro eyebrow="Employee Self Service" title="Employee portal" description="Access profile information, leave balance, attendance, documents, payslips, and workflow status from a single employee-facing workspace." actions={<Button>Update personal information</Button>} />
      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        {portalHighlights.map(({ title, detail, icon: Glyph }) => {
          return (
            <SectionBlock key={title} title={title}>
              <div className="flex items-center justify-between gap-3">
                <div>
                  <p className="text-sm text-[var(--text-muted)]">{detail}</p>
                </div>
                <Glyph className="h-5 w-5 text-[var(--brand-indigo)]" />
              </div>
            </SectionBlock>
          )
        })}
      </div>
      <SectionBlock title="Self-service actions" description="Common employee transactions.">
        <div className="grid gap-3 md:grid-cols-2 xl:grid-cols-4">
          {[
            ["Apply for leave", "Submit new leave request for approval."],
            ["Track approvals", "View current approval stage and authority."],
            ["Upload document", "Add official supporting documents."],
            ["Download payslip", "Access current and historical payroll slips."],
          ].map(([title, detail]) => (
            <button key={title} type="button" className="rounded-[8px] border border-[var(--border-subtle)] bg-[var(--surface-muted)] px-4 py-4 text-left transition-colors hover:bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ring)]">
              <p className="text-sm font-semibold text-[var(--text-strong)]">{title}</p>
              <p className="mt-1 text-sm text-[var(--text-muted)]">{detail}</p>
            </button>
          ))}
        </div>
      </SectionBlock>
      <SectionBlock title="Uploaded records" description="Employee-owned document and service references.">
        <div className="grid gap-3 md:grid-cols-2">
          {[
            ["Personal file status", "All mandatory personal documents are on record."],
            ["Service book visibility", "Permanent activity history is available for review."],
            ["Approval notifications", "No pending approvals."],
            ["Payslip archive", "Last 12 payroll statements are available."],
          ].map(([title, detail]) => (
            <div key={title} className="flex items-start gap-3 rounded-[8px] border border-[var(--border-subtle)] bg-[var(--surface-muted)] px-4 py-4">
              <FileArchive className="mt-0.5 h-4 w-4 text-[var(--brand-indigo)]" />
              <div>
                <p className="text-sm font-semibold text-[var(--text-strong)]">{title}</p>
                <p className="text-sm text-[var(--text-muted)]">{detail}</p>
              </div>
            </div>
          ))}
        </div>
      </SectionBlock>
    </div>
  )
}
