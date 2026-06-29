import { lazy, Suspense, type ReactNode } from "react"
import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom"

import { AppShell } from "@/components/shell/app-shell"
import { ProtectedRoute } from "@/features/auth/protected-route"
import { LoginPage } from "@/features/auth/login-page"
import { ModuleKey } from "@/lib/types"

const DashboardPage = lazy(() => import("@/features/dashboard/dashboard-page"))
const WorkforcePages = lazy(() => import("@/features/workforce/pages"))
const OperationsPages = lazy(() => import("@/features/operations/pages"))
const GovernancePages = lazy(() => import("@/features/governance/pages"))
const AdministrationPages = lazy(() => import("@/features/administration/pages"))
const PortalPage = lazy(() => import("@/features/portal/portal-page"))

function LoadingScreen() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-[var(--surface-app)] text-sm text-[var(--text-muted)]">
      Loading government records...
    </div>
  )
}

function withModule(module: ModuleKey, element: ReactNode) {
  return <ProtectedRoute module={module}>{element}</ProtectedRoute>
}

export function AppRouter() {
  return (
    <BrowserRouter>
      <Suspense fallback={<LoadingScreen />}>
        <Routes>
          <Route path="/login" element={<LoginPage />} />
          <Route element={<ProtectedRoute><AppShell /></ProtectedRoute>}>
            <Route index element={<Navigate to="/dashboard" replace />} />
            <Route path="dashboard" element={withModule("dashboard", <DashboardPage />)} />
            <Route path="employees" element={withModule("employees", <WorkforcePages page="employees" />)} />
            <Route path="departments" element={withModule("departments", <WorkforcePages page="departments" />)} />
            <Route path="designations" element={withModule("designations", <WorkforcePages page="designations" />)} />
            <Route path="organization" element={withModule("organization", <WorkforcePages page="organization" />)} />
            <Route path="attendance" element={withModule("attendance", <OperationsPages page="attendance" />)} />
            <Route path="leave" element={withModule("leave", <OperationsPages page="leave" />)} />
            <Route path="payroll" element={withModule("payroll", <OperationsPages page="payroll" />)} />
            <Route path="recruitment" element={withModule("recruitment", <OperationsPages page="recruitment" />)} />
            <Route path="performance" element={withModule("performance", <OperationsPages page="performance" />)} />
            <Route path="approvals" element={withModule("approvals", <OperationsPages page="approvals" />)} />
            <Route path="service-book" element={withModule("serviceBook", <GovernancePages page="serviceBook" />)} />
            <Route path="documents" element={withModule("documents", <GovernancePages page="documents" />)} />
            <Route path="audit-logs" element={withModule("auditLogs", <GovernancePages page="auditLogs" />)} />
            <Route path="reports" element={withModule("reports", <GovernancePages page="reports" />)} />
            <Route path="analytics" element={withModule("analytics", <GovernancePages page="analytics" />)} />
            <Route path="notifications" element={withModule("notifications", <GovernancePages page="notifications" />)} />
            <Route path="employee-portal" element={withModule("employeePortal", <PortalPage />)} />
            <Route path="users" element={withModule("users", <AdministrationPages page="users" />)} />
            <Route path="roles" element={withModule("roles", <AdministrationPages page="roles" />)} />
            <Route path="profile" element={withModule("profile", <AdministrationPages page="profile" />)} />
            <Route path="settings" element={withModule("settings", <AdministrationPages page="settings" />)} />
          </Route>
          <Route path="*" element={<Navigate to="/dashboard" replace />} />
        </Routes>
      </Suspense>
    </BrowserRouter>
  )
}
