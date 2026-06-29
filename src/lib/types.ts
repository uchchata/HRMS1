export type Role =
  | "SUPER_ADMIN"
  | "HR_ADMIN"
  | "DEPARTMENT_HEAD"
  | "EMPLOYEE"
  | "FINANCE_OFFICER"
  | "GOVERNMENT_AUDITOR"

export type ModuleKey =
  | "dashboard"
  | "employees"
  | "attendance"
  | "leave"
  | "payroll"
  | "recruitment"
  | "performance"
  | "serviceBook"
  | "documents"
  | "departments"
  | "designations"
  | "organization"
  | "approvals"
  | "auditLogs"
  | "reports"
  | "analytics"
  | "notifications"
  | "employeePortal"
  | "settings"
  | "users"
  | "roles"
  | "profile"

export type Tone = "success" | "warning" | "error" | "info" | "neutral"

export interface SessionUser {
  id: string
  name: string
  email: string
  role: Role
  department: string
  designation: string
}

export interface SampleAccount extends SessionUser {
  password: string
}

export interface KpiMetric {
  label: string
  value: string
  delta: string
  tone: Tone
}

export interface EmployeeRecord {
  id: string
  employeeCode: string
  name: string
  department: string
  designation: string
  employmentType: string
  status: "Active" | "Pending" | "On Leave"
  leaveBalance: string
  approvingAuthority: string
}

export interface AttendanceRecord {
  id: string
  employee: string
  department: string
  date: string
  checkIn: string
  checkOut: string
  status: "Present" | "Late" | "Field Duty" | "Absent"
}

export interface LeaveRecord {
  id: string
  employee: string
  leaveType: string
  days: number
  status: "Approved" | "Pending" | "Rejected"
  appliedOn: string
  effectiveDate: string
}

export interface PayrollRecord {
  id: string
  employee: string
  grade: string
  month: string
  gross: number
  deductions: number
  net: number
  disbursement: string
  status: "Processed" | "Pending"
}

export interface RecruitmentRecord {
  id: string
  position: string
  department: string
  sanctionedPost: string
  applicants: number
  stage: string
  status: "Open" | "Assessment" | "Closed"
}

export interface PerformanceRecord {
  id: string
  employee: string
  cycle: string
  score: string
  reviewer: string
  status: "Completed" | "In Review" | "Pending"
}

export interface ServiceBookEntry {
  id: string
  event: string
  office: string
  effectiveDate: string
  authority: string
  remarks: string
}

export interface DocumentRecord {
  id: string
  name: string
  employee: string
  category: string
  uploadedOn: string
  retention: string
  status: "Verified" | "Pending Review"
}

export interface ApprovalRecord {
  id: string
  requestType: string
  employee: string
  fromRole: string
  currentStage: string
  nextStage: string
  status: "Approved" | "Pending" | "Rejected"
}

export interface AuditRecord {
  id: string
  action: string
  actor: string
  module: string
  timestamp: string
  ipAddress: string
  status: "Recorded" | "Escalated"
}

export interface NotificationRecord {
  id: string
  title: string
  message: string
  timestamp: string
  tone: Tone
}

export interface DepartmentRecord {
  id: string
  name: string
  officeCode: string
  sanctioned: number
  filled: number
  vacant: number
  head: string
}

export interface DesignationRecord {
  id: string
  title: string
  serviceGroup: string
  level: string
  sanctioned: number
}

export interface ReportDefinition {
  id: string
  title: string
  description: string
  format: string
  owner: string
}

export interface TrendPoint {
  month: string
  attendance: number
  leave: number
  payroll: number
}
