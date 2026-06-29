import { useQuery } from "@tanstack/react-query"

import { DataTable } from "@/components/shared/data-table"
import { PageIntro, SectionBlock } from "@/components/shared/enterprise-blocks"
import { Avatar } from "@/components/ui/avatar"
import { Button } from "@/components/ui/button"
import { Switch } from "@/components/ui/switch"
import { sampleAccounts } from "@/data/mock/hrms-data"
import { useAuth } from "@/features/auth/auth-context"
import { mockService } from "@/lib/api/mock-service"
import { roleLabels } from "@/lib/permissions"

interface AdministrationPagesProps {
  page: "users" | "roles" | "profile" | "settings"
}

export default function AdministrationPages({ page }: AdministrationPagesProps) {
  const { user } = useAuth()
  const usersQuery = useQuery({ queryKey: ["users"], queryFn: mockService.getAccounts })

  if (page === "users") {
    return (
      <div className="space-y-6">
        <PageIntro eyebrow="Security Administration" title="User management" description="Control user access, official role assignment, and authorized organization mapping." actions={<Button>Create user</Button>} />
        <SectionBlock title="Authorized user accounts" description="Administrative user directory with role alignment.">
          <DataTable
            data={usersQuery.data ?? []}
            searchKeys={["name", "email", "department", "designation"]}
            columns={[
              { key: "name", header: "User", cell: (row) => <div className="flex items-center gap-3"><Avatar name={row.name} className="h-8 w-8" /><div><div className="font-semibold">{row.name}</div><div className="text-xs text-[var(--text-muted)]">{row.email}</div></div></div>, accessor: (row) => row.name },
              { key: "role", header: "Role", cell: (row) => roleLabels[row.role], accessor: (row) => roleLabels[row.role] },
              { key: "department", header: "Department", cell: (row) => row.department, accessor: (row) => row.department },
              { key: "designation", header: "Designation", cell: (row) => row.designation, accessor: (row) => row.designation },
            ]}
          />
        </SectionBlock>
      </div>
    )
  }

  if (page === "roles") {
    return (
      <div className="space-y-6">
        <PageIntro eyebrow="Authorization" title="Role management" description="Govern role scopes and align module access with institutional responsibility." actions={<Button variant="secondary">Export matrix</Button>} />
        <SectionBlock title="Role matrix" description="Current roles available in the system.">
          <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
            {sampleAccounts.map((account) => (
              <div key={account.role} className="rounded-[8px] border border-[var(--border-subtle)] bg-[var(--surface-muted)] px-4 py-4">
                <p className="text-sm font-semibold text-[var(--text-strong)]">{roleLabels[account.role]}</p>
                <p className="mt-1 text-sm text-[var(--text-muted)]">{account.department}</p>
              </div>
            ))}
          </div>
        </SectionBlock>
      </div>
    )
  }

  if (page === "profile") {
    return (
      <div className="space-y-6">
        <PageIntro eyebrow="My Account" title="Profile" description="Review official account information, designation, and assigned department context." />
        <SectionBlock title="Profile card" description="Current government session details.">
          <div className="flex flex-col gap-4 md:flex-row md:items-center">
            <Avatar name={user?.name ?? "Government User"} className="h-16 w-16" />
            <div className="space-y-1">
              <p className="text-xl font-semibold text-[var(--text-strong)]">{user?.name}</p>
              <p className="text-sm text-[var(--text-muted)]">{user?.designation}</p>
              <p className="text-sm text-[var(--text-muted)]">{user?.department}</p>
            </div>
          </div>
        </SectionBlock>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      <PageIntro eyebrow="System Preferences" title="Settings" description="Configure system experience, notifications, and accessibility preferences." />
      <SectionBlock title="Application preferences" description="Accessibility and operational defaults.">
        <div className="space-y-4">
          {[
            ["Dark mode", "Use a dark interface when required for long-duration operation."],
            ["Email notifications", "Receive workflow and approval updates through official email."],
            ["Reduced motion", "Minimize non-essential movement across the interface."],
          ].map(([label, detail]) => (
            <div key={label} className="flex items-center justify-between gap-4 rounded-[8px] border border-[var(--border-subtle)] bg-[var(--surface-muted)] px-4 py-3">
              <div>
                <p className="text-sm font-semibold text-[var(--text-strong)]">{label}</p>
                <p className="text-sm text-[var(--text-muted)]">{detail}</p>
              </div>
              <Switch defaultChecked />
            </div>
          ))}
        </div>
      </SectionBlock>
    </div>
  )
}
