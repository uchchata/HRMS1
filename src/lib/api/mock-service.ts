import {
  approvalRecords,
  attendanceRecords,
  auditRecords,
  dashboardMetrics,
  departments,
  designations,
  documentRecords,
  employees,
  leaveRecords,
  notifications,
  payrollRecords,
  performanceRecords,
  recruitmentRecords,
  reports,
  sampleAccounts,
  serviceBookEntries,
  trendData,
} from "@/data/mock/hrms-data"
import { SampleAccount } from "@/lib/types"

function withDelay<T>(payload: T) {
  return new Promise<T>((resolve) => {
    window.setTimeout(() => resolve(payload), 250)
  })
}

export const mockService = {
  authenticate(email: string, password: string) {
    const account = sampleAccounts.find(
      (user) => user.email.toLowerCase() === email.toLowerCase() && user.password === password,
    )

    if (!account) {
      throw new Error("Invalid government user credentials.")
    }

    const { password: _password, ...session } = account
    return withDelay(session)
  },
  getAccounts: () => withDelay(sampleAccounts.map(({ password: _password, ...user }) => user)),
  getDashboardBundle: () => withDelay({ metrics: dashboardMetrics, trends: trendData, approvals: approvalRecords, notifications }),
  getEmployees: () => withDelay(employees),
  getAttendance: () => withDelay(attendanceRecords),
  getLeave: () => withDelay(leaveRecords),
  getPayroll: () => withDelay(payrollRecords),
  getRecruitment: () => withDelay(recruitmentRecords),
  getPerformance: () => withDelay(performanceRecords),
  getServiceBook: () => withDelay(serviceBookEntries),
  getDocuments: () => withDelay(documentRecords),
  getApprovals: () => withDelay(approvalRecords),
  getAuditLogs: () => withDelay(auditRecords),
  getReports: () => withDelay(reports),
  getDepartments: () => withDelay(departments),
  getDesignations: () => withDelay(designations),
  getNotifications: () => withDelay(notifications),
  submitLeaveRequest: (payload: { leaveType: string; startDate: string; days: number; reason: string }) => withDelay(payload),
  uploadDocument: (payload: { documentName: string; category: string; notes: string }) => withDelay(payload),
}

export type AccountsResponse = Omit<SampleAccount, "password">[]
