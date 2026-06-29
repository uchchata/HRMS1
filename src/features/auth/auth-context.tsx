import { createContext, ReactNode, useContext, useEffect, useMemo, useState } from "react"
import { toast } from "sonner"

import { mockService } from "@/lib/api/mock-service"
import { hasPermission } from "@/lib/permissions"
import { ModuleKey, SessionUser } from "@/lib/types"

interface AuthContextValue {
  user: SessionUser | null
  login: (email: string, password: string) => Promise<void>
  logout: () => void
  canAccess: (module: ModuleKey) => boolean
}

const AuthContext = createContext<AuthContextValue | undefined>(undefined)
const STORAGE_KEY = "ghrms-session"

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<SessionUser | null>(null)

  useEffect(() => {
    const raw = window.localStorage.getItem(STORAGE_KEY)
    if (raw) {
      setUser(JSON.parse(raw) as SessionUser)
    }
  }, [])

  const value = useMemo<AuthContextValue>(
    () => ({
      user,
      async login(email, password) {
        const session = await mockService.authenticate(email, password)
        window.localStorage.setItem(STORAGE_KEY, JSON.stringify(session))
        setUser(session)
        toast.success("Government session established.")
      },
      logout() {
        window.localStorage.removeItem(STORAGE_KEY)
        setUser(null)
        toast.info("Session closed.")
      },
      canAccess(module) {
        return user ? hasPermission(user.role, module) : false
      },
    }),
    [user],
  )

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export function useAuth() {
  const context = useContext(AuthContext)
  if (!context) {
    throw new Error("useAuth must be used within AuthProvider")
  }
  return context
}
