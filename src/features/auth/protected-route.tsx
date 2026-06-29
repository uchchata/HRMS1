import { ReactNode } from "react"
import { Navigate, useLocation } from "react-router-dom"

import { useAuth } from "@/features/auth/auth-context"
import { ModuleKey } from "@/lib/types"

interface ProtectedRouteProps {
  children: ReactNode
  module?: ModuleKey
}

export function ProtectedRoute({ children, module }: ProtectedRouteProps) {
  const { user, canAccess } = useAuth()
  const location = useLocation()

  if (!user) {
    return <Navigate to="/login" replace state={{ from: location.pathname }} />
  }

  if (module && !canAccess(module)) {
    return <Navigate to="/dashboard" replace />
  }

  return <>{children}</>
}
