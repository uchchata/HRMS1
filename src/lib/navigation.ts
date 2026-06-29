import {
  Bell,
  BookUser,
  Building2,
  ChartColumn,
  ClipboardCheck,
  ClipboardList,
  FileCheck,
  FileClock,
  FileSpreadsheet,
  Fingerprint,
  LayoutDashboard,
  Network,
  ReceiptText,
  ShieldCheck,
  SquareUser,
  Users,
  UserSquare2,
  Wallet,
} from "lucide-react"

import { ModuleKey, Role } from "@/lib/types"
import { hasPermission } from "@/lib/permissions"

export interface NavigationItem {
  label: string
  path: string
  module: ModuleKey
  icon: typeof LayoutDashboard
}

export const navigationGroups: Array<{ title: string; items: NavigationItem[] }> = [
  {
    title: "Operations",
    items: [
      { label: "Dashboard", path: "/dashboard", module: "dashboard", icon: LayoutDashboard },
      { label: "Employee Management", path: "/employees", module: "employees", icon: Users },
      { label: "Attendance", path: "/attendance", module: "attendance", icon: ClipboardCheck },
      { label: "Leave Management", path: "/leave", module: "leave", icon: FileClock },
      { label: "Payroll", path: "/payroll", module: "payroll", icon: Wallet },
      { label: "Recruitment", path: "/recruitment", module: "recruitment", icon: UserSquare2 },
      { label: "Performance", path: "/performance", module: "performance", icon: ChartColumn },
      { label: "Approval Workflow", path: "/approvals", module: "approvals", icon: ShieldCheck },
    ],
  },
  {
    title: "Governance",
    items: [
      { label: "Service Book", path: "/service-book", module: "serviceBook", icon: BookUser },
      { label: "Document Management", path: "/documents", module: "documents", icon: FileCheck },
      { label: "Department Management", path: "/departments", module: "departments", icon: Building2 },
      { label: "Designation Management", path: "/designations", module: "designations", icon: ClipboardList },
      { label: "Organization Structure", path: "/organization", module: "organization", icon: Network },
      { label: "Audit Logs", path: "/audit-logs", module: "auditLogs", icon: Fingerprint },
      { label: "Reports", path: "/reports", module: "reports", icon: FileSpreadsheet },
      { label: "Analytics", path: "/analytics", module: "analytics", icon: ChartColumn },
      { label: "Notifications", path: "/notifications", module: "notifications", icon: Bell },
    ],
  },
  {
    title: "Administration",
    items: [
      { label: "Employee Portal", path: "/employee-portal", module: "employeePortal", icon: SquareUser },
      { label: "User Management", path: "/users", module: "users", icon: Users },
      { label: "Role Management", path: "/roles", module: "roles", icon: ShieldCheck },
      { label: "Profile", path: "/profile", module: "profile", icon: SquareUser },
      { label: "Settings", path: "/settings", module: "settings", icon: ReceiptText },
    ],
  },
]

export function getNavigationForRole(role: Role) {
  return navigationGroups
    .map((group) => ({
      ...group,
      items: group.items.filter((item) => hasPermission(role, item.module)),
    }))
    .filter((group) => group.items.length > 0)
}
