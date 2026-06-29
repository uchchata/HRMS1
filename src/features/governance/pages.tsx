import { zodResolver } from "@hookform/resolvers/zod"
import { useQuery } from "@tanstack/react-query"
import { useForm } from "react-hook-form"
import { toast } from "sonner"
import { z } from "zod"

import { DataTable } from "@/components/shared/data-table"
import { ActivityList, PageIntro, SectionBlock, StatusBadge, TimelineList } from "@/components/shared/enterprise-blocks"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { mockService } from "@/lib/api/mock-service"

interface GovernancePagesProps {
  page: "serviceBook" | "documents" | "auditLogs" | "reports" | "analytics" | "notifications"
}

const documentSchema = z.object({
  documentName: z.string().min(3, "Provide document name."),
  category: z.string().min(2, "Provide category."),
  notes: z.string().min(5, "Provide notes for review."),
})

export default function GovernancePages({ page }: GovernancePagesProps) {
  const serviceBookQuery = useQuery({ queryKey: ["serviceBook"], queryFn: mockService.getServiceBook })
  const documentsQuery = useQuery({ queryKey: ["documents"], queryFn: mockService.getDocuments })
  const auditQuery = useQuery({ queryKey: ["auditLogs"], queryFn: mockService.getAuditLogs })
  const reportsQuery = useQuery({ queryKey: ["reports"], queryFn: mockService.getReports })
  const notificationsQuery = useQuery({ queryKey: ["notifications"], queryFn: mockService.getNotifications })
  const dashboardQuery = useQuery({ queryKey: ["dashboard", "analytics"], queryFn: mockService.getDashboardBundle })

  const uploadForm = useForm<z.infer<typeof documentSchema>>({
    resolver: zodResolver(documentSchema),
    defaultValues: { documentName: "", category: "", notes: "" },
  })

  const uploadDocument = uploadForm.handleSubmit(async (values) => {
    await mockService.uploadDocument(values)
    toast.success("Document uploaded to review queue.")
    uploadForm.reset()
  })

  if (page === "serviceBook") {
    return (
      <div className="space-y-6">
        <PageIntro eyebrow="Service Records" title="Service book and employment history" description="Maintain permanent service history, effective dates, approving authority, and official remarks for every service event." actions={<Button variant="secondary">Print service book</Button>} />
        <SectionBlock title="Employment history timeline" description="Chronological service record for the selected employee.">
          <TimelineList items={(serviceBookQuery.data ?? []).map((entry) => ({ id: entry.id, title: entry.event, subtitle: entry.office, date: entry.effectiveDate, detail: `${entry.authority} · ${entry.remarks}` }))} />
        </SectionBlock>
      </div>
    )
  }

  if (page === "documents") {
    return (
      <div className="space-y-6">
        <PageIntro eyebrow="Document Registry" title="Document management" description="Store employee documents, service records, and verification attachments with review status and retention rules." actions={<Button>Bulk verification</Button>} />
        <div className="grid gap-6 xl:grid-cols-[1.2fr_1fr]">
          <SectionBlock title="Document register" description="Controlled document inventory with verification state.">
            <DataTable
              data={documentsQuery.data ?? []}
              searchKeys={["name", "employee", "category", "status"]}
              statusKey="status"
              columns={[
                { key: "name", header: "Document", cell: (row) => row.name, accessor: (row) => row.name },
                { key: "employee", header: "Employee", cell: (row) => row.employee, accessor: (row) => row.employee },
                { key: "category", header: "Category", cell: (row) => row.category, accessor: (row) => row.category },
                { key: "uploadedOn", header: "Uploaded On", cell: (row) => row.uploadedOn, accessor: (row) => row.uploadedOn },
                { key: "retention", header: "Retention", cell: (row) => row.retention, accessor: (row) => row.retention },
                { key: "status", header: "Status", cell: (row) => <StatusBadge status={row.status} />, accessor: (row) => row.status },
              ]}
            />
          </SectionBlock>
          <SectionBlock title="Upload document" description="Submit formal document metadata for HR review.">
            <form className="space-y-4" onSubmit={uploadDocument}>
              <div className="space-y-2">
                <label className="text-[12px] font-semibold uppercase tracking-[0.12em] text-[var(--text-muted)]">Document name</label>
                <Input {...uploadForm.register("documentName")} />
              </div>
              <div className="space-y-2">
                <label className="text-[12px] font-semibold uppercase tracking-[0.12em] text-[var(--text-muted)]">Category</label>
                <Input {...uploadForm.register("category")} />
              </div>
              <div className="space-y-2">
                <label className="text-[12px] font-semibold uppercase tracking-[0.12em] text-[var(--text-muted)]">Notes</label>
                <Textarea {...uploadForm.register("notes")} />
              </div>
              <Button type="submit">Submit document</Button>
            </form>
          </SectionBlock>
        </div>
      </div>
    )
  }

  if (page === "auditLogs") {
    return (
      <div className="space-y-6">
        <PageIntro eyebrow="Oversight" title="Audit logs" description="Maintain a permanent activity history for every action across HR, payroll, approvals, and structural changes." actions={<Button variant="secondary">Audit extract</Button>} />
        <SectionBlock title="Audit trail" description="Chronological record of sensitive system actions.">
          <DataTable
            data={auditQuery.data ?? []}
            searchKeys={["action", "actor", "module", "status"]}
            statusKey="status"
            columns={[
              { key: "action", header: "Action", cell: (row) => row.action, accessor: (row) => row.action },
              { key: "actor", header: "Actor", cell: (row) => row.actor, accessor: (row) => row.actor },
              { key: "module", header: "Module", cell: (row) => row.module, accessor: (row) => row.module },
              { key: "timestamp", header: "Timestamp", cell: (row) => row.timestamp, accessor: (row) => row.timestamp },
              { key: "ipAddress", header: "IP Address", cell: (row) => <span className="font-mono text-xs">{row.ipAddress}</span>, accessor: (row) => row.ipAddress },
              { key: "status", header: "Status", cell: (row) => <StatusBadge status={row.status} />, accessor: (row) => row.status },
            ]}
          />
        </SectionBlock>
      </div>
    )
  }

  if (page === "reports") {
    return (
      <div className="space-y-6">
        <PageIntro eyebrow="Reporting" title="Reports" description="Access export-ready government reports with controlled ownership and output format." actions={<Button>Generate report</Button>} />
        <SectionBlock title="Report catalogue" description="Standard reports available for administrative and audit use.">
          <DataTable
            data={reportsQuery.data ?? []}
            searchKeys={["title", "description", "owner"]}
            columns={[
              { key: "title", header: "Report", cell: (row) => row.title, accessor: (row) => row.title },
              { key: "description", header: "Description", cell: (row) => row.description, accessor: (row) => row.description },
              { key: "format", header: "Format", cell: (row) => row.format, accessor: (row) => row.format },
              { key: "owner", header: "Owner", cell: (row) => row.owner, accessor: (row) => row.owner },
            ]}
          />
        </SectionBlock>
      </div>
    )
  }

  if (page === "analytics") {
    const metrics = dashboardQuery.data?.metrics ?? []
    return (
      <div className="space-y-6">
        <PageIntro eyebrow="Analytics" title="Analytics and indicators" description="Review operational and governance indicators for planning, compliance, and executive monitoring." actions={<Button variant="secondary">Open advanced filters</Button>} />
        <SectionBlock title="Indicator summary" description="Institutional analytics synthesized from core operational modules.">
          <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
            {metrics.map((metric) => (
              <div key={metric.label} className="rounded-[8px] border border-[var(--border-subtle)] bg-[var(--surface-muted)] px-4 py-4">
                <div className="text-[12px] font-semibold uppercase tracking-[0.12em] text-[var(--text-muted)]">{metric.label}</div>
                <div className="mt-3 text-2xl font-bold text-[var(--text-strong)]">{metric.value}</div>
                <div className="mt-1 text-sm text-[var(--text-muted)]">{metric.delta}</div>
              </div>
            ))}
          </div>
        </SectionBlock>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      <PageIntro eyebrow="Communications" title="Notifications" description="Central notice and workflow notification register for employees, supervisors, HR, finance, and auditors." actions={<Button>Issue formal notice</Button>} />
      <SectionBlock title="Notification panel" description="Latest institutional notices and system alerts.">
        <ActivityList items={(notificationsQuery.data ?? []).map((notice) => ({ id: notice.id, title: notice.title, detail: notice.message, timestamp: notice.timestamp, tone: notice.tone }))} />
      </SectionBlock>
    </div>
  )
}
