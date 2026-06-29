import { zodResolver } from "@hookform/resolvers/zod"
import { useQuery } from "@tanstack/react-query"
import { useForm } from "react-hook-form"
import { toast } from "sonner"
import { z } from "zod"

import { DataTable } from "@/components/shared/data-table"
import { PageIntro, SectionBlock, StatusBadge } from "@/components/shared/enterprise-blocks"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { mockService } from "@/lib/api/mock-service"
import { formatCurrency } from "@/lib/utils"

interface OperationsPagesProps {
  page: "attendance" | "leave" | "payroll" | "recruitment" | "performance" | "approvals"
}

const leaveSchema = z.object({
  leaveType: z.string().min(1, "Select leave type."),
  startDate: z.string().min(1, "Select start date."),
  days: z.number().min(1, "Days must be at least 1."),
  reason: z.string().min(10, "Provide an official reason."),
})

type LeaveFormValues = z.infer<typeof leaveSchema>

export default function OperationsPages({ page }: OperationsPagesProps) {
  const attendanceQuery = useQuery({ queryKey: ["attendance"], queryFn: mockService.getAttendance })
  const leaveQuery = useQuery({ queryKey: ["leave"], queryFn: mockService.getLeave })
  const payrollQuery = useQuery({ queryKey: ["payroll"], queryFn: mockService.getPayroll })
  const recruitmentQuery = useQuery({ queryKey: ["recruitment"], queryFn: mockService.getRecruitment })
  const performanceQuery = useQuery({ queryKey: ["performance"], queryFn: mockService.getPerformance })
  const approvalQuery = useQuery({ queryKey: ["approvals"], queryFn: mockService.getApprovals })

  const leaveForm = useForm<LeaveFormValues>({
    resolver: zodResolver(leaveSchema),
    defaultValues: {
      leaveType: "Casual Leave",
      startDate: "",
      days: 1,
      reason: "",
    },
  })

  const submitLeave = leaveForm.handleSubmit(async (values) => {
    await mockService.submitLeaveRequest(values)
    toast.success("Leave request submitted for approval.")
    leaveForm.reset({ leaveType: "Casual Leave", startDate: "", days: 1, reason: "" })
  })

  if (page === "attendance") {
    return (
      <div className="space-y-6">
        <PageIntro eyebrow="Attendance Control" title="Attendance and muster roll" description="Track attendance, late arrivals, field duty, and muster roll compliance by office and date." actions={<Button>Record attendance exception</Button>} />
        <SectionBlock title="Attendance register" description="Daily employee attendance and duty status.">
          <DataTable
            data={attendanceQuery.data ?? []}
            searchKeys={["employee", "department", "status", "date"]}
            statusKey="status"
            columns={[
              { key: "employee", header: "Employee", cell: (row) => row.employee, accessor: (row) => row.employee },
              { key: "department", header: "Department", cell: (row) => row.department, accessor: (row) => row.department },
              { key: "date", header: "Date", cell: (row) => row.date, accessor: (row) => row.date },
              { key: "checkIn", header: "Check In", cell: (row) => row.checkIn, accessor: (row) => row.checkIn },
              { key: "checkOut", header: "Check Out", cell: (row) => row.checkOut, accessor: (row) => row.checkOut },
              { key: "status", header: "Status", cell: (row) => <StatusBadge status={row.status} />, accessor: (row) => row.status },
            ]}
          />
        </SectionBlock>
      </div>
    )
  }

  if (page === "leave") {
    return (
      <div className="space-y-6">
        <PageIntro eyebrow="Leave Administration" title="Leave management" description="Process leave applications, maintain leave balance visibility, and ensure formal approval routing." actions={<Button variant="secondary">Leave policy</Button>} />
        <div className="grid gap-6 xl:grid-cols-[1.1fr_1.4fr]">
          <SectionBlock title="Apply for leave" description="Employee to finance workflow uses structured review stages.">
            <form className="space-y-4" onSubmit={submitLeave}>
              <div className="space-y-2">
                <label className="text-[12px] font-semibold uppercase tracking-[0.12em] text-[var(--text-muted)]">Leave type</label>
                <select {...leaveForm.register("leaveType")} className="h-10 w-full rounded-[8px] border border-[var(--border-input)] bg-white px-3 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ring)]">
                  <option>Casual Leave</option>
                  <option>Sick Leave</option>
                  <option>Annual Leave</option>
                </select>
                {leaveForm.formState.errors.leaveType ? <p className="text-sm text-rose-600">{leaveForm.formState.errors.leaveType.message}</p> : null}
              </div>
              <div className="grid gap-4 md:grid-cols-2">
                <div className="space-y-2">
                  <label className="text-[12px] font-semibold uppercase tracking-[0.12em] text-[var(--text-muted)]">Effective date</label>
                  <Input type="date" {...leaveForm.register("startDate")} />
                </div>
                <div className="space-y-2">
                  <label className="text-[12px] font-semibold uppercase tracking-[0.12em] text-[var(--text-muted)]">Days</label>
                  <Input type="number" {...leaveForm.register("days", { valueAsNumber: true })} />
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-[12px] font-semibold uppercase tracking-[0.12em] text-[var(--text-muted)]">Official reason</label>
                <Textarea {...leaveForm.register("reason")} />
              </div>
              <div className="rounded-[8px] border border-[var(--border-subtle)] bg-[var(--surface-muted)] px-4 py-3 text-sm text-[var(--text-muted)]">
                Leave balance visible at submission: <span className="font-semibold text-[var(--text-strong)]">CL 9 | SL 12 | AL 18</span>
              </div>
              <Button type="submit">Submit for approval</Button>
            </form>
          </SectionBlock>
          <SectionBlock title="Leave register" description="Track leave requests and their current approval status.">
            <DataTable
              data={leaveQuery.data ?? []}
              searchKeys={["employee", "leaveType", "status"]}
              statusKey="status"
              columns={[
                { key: "employee", header: "Employee", cell: (row) => row.employee, accessor: (row) => row.employee },
                { key: "leaveType", header: "Leave Type", cell: (row) => row.leaveType, accessor: (row) => row.leaveType },
                { key: "days", header: "Days", cell: (row) => row.days, accessor: (row) => row.days },
                { key: "appliedOn", header: "Applied On", cell: (row) => row.appliedOn, accessor: (row) => row.appliedOn },
                { key: "effectiveDate", header: "Effective Date", cell: (row) => row.effectiveDate, accessor: (row) => row.effectiveDate },
                { key: "status", header: "Status", cell: (row) => <StatusBadge status={row.status} />, accessor: (row) => row.status },
              ]}
            />
          </SectionBlock>
        </div>
      </div>
    )
  }

  if (page === "payroll") {
    return (
      <div className="space-y-6">
        <PageIntro eyebrow="Finance Operations" title="Payroll processing" description="Process monthly payroll, monitor deductions, and manage disbursement readiness for treasury transfer." actions={<Button>Process payroll run</Button>} />
        <SectionBlock title="Payroll disbursement register" description="Monthly gross, deduction, and net amounts by employee.">
          <DataTable
            data={payrollQuery.data ?? []}
            searchKeys={["employee", "grade", "month", "status"]}
            statusKey="status"
            columns={[
              { key: "employee", header: "Employee", cell: (row) => row.employee, accessor: (row) => row.employee },
              { key: "grade", header: "Grade", cell: (row) => row.grade, accessor: (row) => row.grade },
              { key: "month", header: "Month", cell: (row) => row.month, accessor: (row) => row.month },
              { key: "gross", header: "Gross", cell: (row) => formatCurrency(row.gross), accessor: (row) => row.gross },
              { key: "net", header: "Net", cell: (row) => formatCurrency(row.net), accessor: (row) => row.net },
              { key: "disbursement", header: "Disbursement", cell: (row) => row.disbursement, accessor: (row) => row.disbursement },
              { key: "status", header: "Status", cell: (row) => <StatusBadge status={row.status} />, accessor: (row) => row.status },
            ]}
          />
        </SectionBlock>
      </div>
    )
  }

  if (page === "recruitment") {
    return (
      <div className="space-y-6">
        <PageIntro eyebrow="Recruitment" title="Recruitment management" description="Track sanctioned posts, applicant volumes, and recruitment stages for open positions." actions={<Button>Open vacancy</Button>} />
        <SectionBlock title="Recruitment pipeline" description="Vacancy movement from sanctioned post to closure.">
          <DataTable
            data={recruitmentQuery.data ?? []}
            searchKeys={["position", "department", "stage", "status"]}
            statusKey="status"
            columns={[
              { key: "position", header: "Position", cell: (row) => row.position, accessor: (row) => row.position },
              { key: "department", header: "Department", cell: (row) => row.department, accessor: (row) => row.department },
              { key: "sanctionedPost", header: "Sanctioned Post", cell: (row) => row.sanctionedPost, accessor: (row) => row.sanctionedPost },
              { key: "applicants", header: "Applicants", cell: (row) => row.applicants, accessor: (row) => row.applicants },
              { key: "stage", header: "Stage", cell: (row) => row.stage, accessor: (row) => row.stage },
              { key: "status", header: "Status", cell: (row) => <StatusBadge status={row.status} />, accessor: (row) => row.status },
            ]}
          />
        </SectionBlock>
      </div>
    )
  }

  if (page === "performance") {
    return (
      <div className="space-y-6">
        <PageIntro eyebrow="Performance" title="Performance management" description="Review annual appraisal cycles, reviewer assignments, and completion status across employees." actions={<Button>Launch appraisal cycle</Button>} />
        <SectionBlock title="Performance review register" description="Score and reviewer information for each cycle.">
          <DataTable
            data={performanceQuery.data ?? []}
            searchKeys={["employee", "cycle", "status", "reviewer"]}
            statusKey="status"
            columns={[
              { key: "employee", header: "Employee", cell: (row) => row.employee, accessor: (row) => row.employee },
              { key: "cycle", header: "Cycle", cell: (row) => row.cycle, accessor: (row) => row.cycle },
              { key: "score", header: "Score", cell: (row) => row.score, accessor: (row) => row.score },
              { key: "reviewer", header: "Reviewer", cell: (row) => row.reviewer, accessor: (row) => row.reviewer },
              { key: "status", header: "Status", cell: (row) => <StatusBadge status={row.status} />, accessor: (row) => row.status },
            ]}
          />
        </SectionBlock>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      <PageIntro eyebrow="Workflow Governance" title="Multi-level approval workflow" description="Track approvals through Employee -> Supervisor -> Department Head -> HR -> Finance with clear current and next stages." actions={<Button variant="secondary">Workflow matrix</Button>} />
      <SectionBlock title="Approval queue" description="Formal movement of approvals across designated reviewing authorities.">
        <DataTable
          data={approvalQuery.data ?? []}
          searchKeys={["requestType", "employee", "currentStage", "status"]}
          statusKey="status"
          columns={[
            { key: "requestType", header: "Request Type", cell: (row) => row.requestType, accessor: (row) => row.requestType },
            { key: "employee", header: "Employee", cell: (row) => row.employee, accessor: (row) => row.employee },
            { key: "fromRole", header: "From Role", cell: (row) => row.fromRole, accessor: (row) => row.fromRole },
            { key: "currentStage", header: "Current Stage", cell: (row) => row.currentStage, accessor: (row) => row.currentStage },
            { key: "nextStage", header: "Next Stage", cell: (row) => row.nextStage, accessor: (row) => row.nextStage },
            { key: "status", header: "Status", cell: (row) => <StatusBadge status={row.status} />, accessor: (row) => row.status },
          ]}
        />
      </SectionBlock>
    </div>
  )
}
