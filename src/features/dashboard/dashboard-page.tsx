import { useQuery } from "@tanstack/react-query"
import { Bar, BarChart, CartesianGrid, Line, LineChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts"

import { ActivityList, KpiCard, PageIntro, QuickActionPanel, SectionBlock, StatusBadge } from "@/components/shared/enterprise-blocks"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { mockService } from "@/lib/api/mock-service"
import { Tone } from "@/lib/types"

export default function DashboardPage() {
  const { data } = useQuery({ queryKey: ["dashboard"], queryFn: mockService.getDashboardBundle })

  const activities =
    data?.approvals.map((approval) => {
      const tone: Tone =
        approval.status === "Pending"
          ? "warning"
          : approval.status === "Approved"
            ? "success"
            : "error"

      return {
        id: approval.id,
        title: `${approval.requestType} - ${approval.employee}`,
        detail: `${approval.currentStage} to ${approval.nextStage}`,
        timestamp: approval.status,
        tone,
      }
    }) ?? []

  return (
    <div className="space-y-6">
      <PageIntro
        eyebrow="Executive Overview"
        title="Government HR operations dashboard"
        description="Monitor workforce administration, approvals, payroll readiness, and audit-sensitive activities across Nepal Government institutions from a single authoritative control panel."
        actions={
          <>
            <Button variant="secondary">Export summary</Button>
            <Button>Generate daily brief</Button>
          </>
        }
      />

      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        {data?.metrics.map((metric) => (
          <KpiCard key={metric.label} {...metric} />
        ))}
      </div>

      <div className="grid gap-6 xl:grid-cols-[1.55fr_1fr]">
        <SectionBlock title="Attendance and payroll trend" description="Six-month view of attendance compliance and payroll completion.">
          <div className="grid gap-5 xl:grid-cols-2">
            <div className="h-[280px]">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={data?.trends ?? []}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                  <XAxis dataKey="month" stroke="#64748b" fontSize={11} />
                  <YAxis stroke="#64748b" fontSize={11} />
                  <Tooltip />
                  <Line type="monotone" dataKey="attendance" stroke="#1B3A6B" strokeWidth={2} dot={false} />
                  <Line type="monotone" dataKey="payroll" stroke="#4F46E5" strokeWidth={2} dot={false} />
                </LineChart>
              </ResponsiveContainer>
            </div>
            <div className="h-[280px]">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={data?.trends ?? []}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                  <XAxis dataKey="month" stroke="#64748b" fontSize={11} />
                  <YAxis stroke="#64748b" fontSize={11} />
                  <Tooltip />
                  <Bar dataKey="leave" fill="#4F46E5" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        </SectionBlock>
        <div className="space-y-6">
          <SectionBlock title="Pending workflow" description="Approval chain visibility from employee to finance.">
            <div className="space-y-3">
              {data?.approvals.map((item) => (
                <Card key={item.id} className="border-dashed bg-[var(--surface-muted)]">
                  <CardContent className="flex items-start justify-between gap-3 px-4 py-4">
                    <div>
                      <p className="text-sm font-semibold text-[var(--text-strong)]">{item.requestType}</p>
                      <p className="text-sm text-[var(--text-muted)]">{item.employee}</p>
                      <p className="text-xs text-[var(--text-subtle)]">
                        {item.currentStage}
                        {" to "}
                        {item.nextStage}
                      </p>
                    </div>
                    <StatusBadge status={item.status} />
                  </CardContent>
                </Card>
              ))}
            </div>
          </SectionBlock>
          <SectionBlock title="Recent administrative activity" description="Most recent high-value actions across modules.">
            <ActivityList items={activities} />
          </SectionBlock>
        </div>
      </div>

      <div className="grid gap-6 xl:grid-cols-[1.2fr_1fr]">
        <QuickActionPanel />
        <SectionBlock title="Leave balance visibility" description="Leave balances remain visible to support approval and staffing decisions.">
          <div className="space-y-3">
            {[
              ["Casual Leave", "412 days available", "Department-wide balance"],
              ["Sick Leave", "388 days available", "Includes current medical cases"],
              ["Annual Leave", "724 days available", "Eligible for encashment review"],
            ].map(([title, value, caption]) => (
              <div key={title} className="rounded-[8px] border border-[var(--border-subtle)] bg-[var(--surface-muted)] px-4 py-3">
                <div className="flex items-center justify-between gap-3">
                  <div>
                    <p className="text-sm font-semibold text-[var(--text-strong)]">{title}</p>
                    <p className="text-xs text-[var(--text-muted)]">{caption}</p>
                  </div>
                  <StatusBadge status={value} />
                </div>
              </div>
            ))}
          </div>
        </SectionBlock>
      </div>
    </div>
  )
}
