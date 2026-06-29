import { useQuery } from "@tanstack/react-query"
import { Building2, GitBranch, ShieldAlert, Users } from "lucide-react"

import { DataTable } from "@/components/shared/data-table"
import { PageIntro, SectionBlock, StatusBadge } from "@/components/shared/enterprise-blocks"
import { Button } from "@/components/ui/button"
import { mockService } from "@/lib/api/mock-service"
import { formatNumber } from "@/lib/utils"

interface WorkforcePagesProps {
  page: "employees" | "departments" | "designations" | "organization"
}

export default function WorkforcePages({ page }: WorkforcePagesProps) {
  const employeesQuery = useQuery({ queryKey: ["employees"], queryFn: mockService.getEmployees })
  const departmentsQuery = useQuery({ queryKey: ["departments"], queryFn: mockService.getDepartments })
  const designationsQuery = useQuery({ queryKey: ["designations"], queryFn: mockService.getDesignations })

  if (page === "employees") {
    return (
      <div className="space-y-6">
        <PageIntro eyebrow="Workforce" title="Employee management" description="Maintain employee records, leave balances, approving authority, and government employment status." actions={<Button>Add employee record</Button>} />
        <div className="grid gap-4 md:grid-cols-3">
          {[
            { icon: Users, title: "Active cadre", value: "12,486" },
            { icon: ShieldAlert, title: "Approval-sensitive cases", value: "38" },
            { icon: Building2, title: "Institutions onboarded", value: "163" },
          ].map((item) => {
            const Icon = item.icon
            return (
              <SectionBlock key={item.title} title={item.title}>
                <div className="flex items-center justify-between">
                  <div className="text-2xl font-bold text-[var(--text-strong)]">{item.value}</div>
                  <Icon className="h-5 w-5 text-[var(--brand-indigo)]" />
                </div>
              </SectionBlock>
            )
          })}
        </div>
        <SectionBlock title="Employee register" description="Search, filter, and review personnel records.">
          <DataTable
            data={employeesQuery.data ?? []}
            searchKeys={["name", "employeeCode", "department", "designation"]}
            statusKey="status"
            columns={[
              { key: "employeeCode", header: "Employee ID", cell: (row) => <span className="font-mono text-xs">{row.employeeCode}</span>, accessor: (row) => row.employeeCode },
              { key: "name", header: "Employee", cell: (row) => <div><div className="font-semibold">{row.name}</div><div className="text-xs text-[var(--text-muted)]">{row.designation}</div></div>, accessor: (row) => row.name },
              { key: "department", header: "Department", cell: (row) => row.department, accessor: (row) => row.department },
              { key: "employmentType", header: "Service", cell: (row) => row.employmentType, accessor: (row) => row.employmentType },
              { key: "leaveBalance", header: "Leave Balance", cell: (row) => row.leaveBalance, accessor: (row) => row.leaveBalance },
              { key: "status", header: "Status", cell: (row) => <StatusBadge status={row.status} />, accessor: (row) => row.status },
            ]}
          />
        </SectionBlock>
      </div>
    )
  }

  if (page === "departments") {
    return (
      <div className="space-y-6">
        <PageIntro eyebrow="Administration" title="Department management" description="Manage office codes, sanctioned posts, filled positions, and head of office assignments." actions={<Button>Register department</Button>} />
        <SectionBlock title="Department roster" description="Workforce strength and vacancies by organizational unit.">
          <DataTable
            data={departmentsQuery.data ?? []}
            searchKeys={["name", "officeCode", "head"]}
            columns={[
              { key: "name", header: "Department", cell: (row) => row.name, accessor: (row) => row.name },
              { key: "officeCode", header: "Office Code", cell: (row) => <span className="font-mono text-xs">{row.officeCode}</span>, accessor: (row) => row.officeCode },
              { key: "sanctioned", header: "Sanctioned", cell: (row) => formatNumber(row.sanctioned), accessor: (row) => row.sanctioned },
              { key: "filled", header: "Filled", cell: (row) => formatNumber(row.filled), accessor: (row) => row.filled },
              { key: "vacant", header: "Vacant", cell: (row) => <StatusBadge status={`${row.vacant} vacant`} />, accessor: (row) => row.vacant },
              { key: "head", header: "Head", cell: (row) => row.head, accessor: (row) => row.head },
            ]}
          />
        </SectionBlock>
      </div>
    )
  }

  if (page === "designations") {
    return (
      <div className="space-y-6">
        <PageIntro eyebrow="Cadre Registry" title="Designation management" description="Standardize service groups, classification levels, and sanctioned designation capacity." actions={<Button>Create designation</Button>} />
        <SectionBlock title="Designation catalogue" description="Service group structure for HR and staffing controls.">
          <DataTable
            data={designationsQuery.data ?? []}
            searchKeys={["title", "serviceGroup", "level"]}
            columns={[
              { key: "title", header: "Designation", cell: (row) => row.title, accessor: (row) => row.title },
              { key: "serviceGroup", header: "Service Group", cell: (row) => row.serviceGroup, accessor: (row) => row.serviceGroup },
              { key: "level", header: "Class / Level", cell: (row) => row.level, accessor: (row) => row.level },
              { key: "sanctioned", header: "Sanctioned Posts", cell: (row) => formatNumber(row.sanctioned), accessor: (row) => row.sanctioned },
            ]}
          />
        </SectionBlock>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      <PageIntro eyebrow="Structure" title="Organization structure" description="Review institutional hierarchy, sanctioned post distribution, and control points for administrative accountability." actions={<Button variant="secondary">Export organogram</Button>} />
      <div className="grid gap-4 lg:grid-cols-3">
        {[
          ["Federal", "32 ministries and constitutional bodies", Building2],
          ["Provincial", "51 directorates and provincial units", GitBranch],
          ["Local", "753 municipal and rural municipal structures", Users],
        ].map(([title, detail, Icon]) => {
          const Glyph = Icon as typeof Building2
          return (
            <SectionBlock key={title as string} title={title as string} description={detail as string}>
              <div className="flex items-center justify-between text-sm text-[var(--text-muted)]">
                <span>Hierarchy aligned with administrative jurisdiction.</span>
                <Glyph className="h-5 w-5 text-[var(--brand-indigo)]" />
              </div>
            </SectionBlock>
          )
        })}
      </div>
      <SectionBlock title="Control notes" description="Governance notes for the organization structure module.">
        <div className="grid gap-4 md:grid-cols-2">
          {[
            "Sanctioned posts must align with ministry-approved structures before employee transfer or promotion.",
            "Every structural revision is permanently tracked through audit logging and approval workflow.",
            "Vacancy data supports recruitment planning and finance concurrence.",
            "Department heads are mapped to approving authority for attendance, leave, and performance workflows.",
          ].map((note) => (
            <div key={note} className="rounded-[8px] border border-[var(--border-subtle)] bg-[var(--surface-muted)] px-4 py-4 text-sm text-[var(--text-muted)]">
              {note}
            </div>
          ))}
        </div>
      </SectionBlock>
    </div>
  )
}
