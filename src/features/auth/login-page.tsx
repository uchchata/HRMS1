import { zodResolver } from "@hookform/resolvers/zod"
import { useForm } from "react-hook-form"
import { useLocation, useNavigate } from "react-router-dom"
import { z } from "zod"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { sampleAccounts } from "@/data/mock/hrms-data"
import { useAuth } from "@/features/auth/auth-context"

const schema = z.object({
  email: z.email({ message: "Enter the official email address." }),
  password: z.string().min(6, "Enter the assigned password."),
})

type LoginForm = z.infer<typeof schema>

export function LoginPage() {
  const navigate = useNavigate()
  const location = useLocation()
  const { login } = useAuth()

  const {
    register,
    handleSubmit,
    setValue,
    formState: { errors, isSubmitting },
  } = useForm<LoginForm>({
    resolver: zodResolver(schema),
    defaultValues: {
      email: "superadmin@ghrms.gov.np",
      password: "Gov@123",
    },
  })

  const onSubmit = async (values: LoginForm) => {
    await login(values.email, values.password)
    navigate((location.state as { from?: string } | null)?.from ?? "/dashboard", { replace: true })
  }

  return (
    <div className="min-h-screen bg-[var(--surface-app)] px-4 py-10">
      <div className="mx-auto grid max-w-[1320px] gap-6 lg:grid-cols-[1.2fr_0.95fr]">
        <div className="rounded-[8px] border border-[var(--border-subtle)] bg-[var(--brand-navy)] px-8 py-10 text-white shadow-[var(--shadow-soft)]">
          <div className="flex items-center gap-4">
            <img src="/nepal-emblem.svg" alt="Emblem of Nepal" className="h-20 w-20 object-contain" />
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-slate-300">Nepal Government</p>
              <h1 className="mt-2 text-3xl font-bold leading-tight">Government Human Resource Management System</h1>
            </div>
          </div>
          <div className="mt-10 grid gap-4 md:grid-cols-2">
            {[
              "Role-based administrative control for ministries, municipalities, and departments.",
              "Secure workflow for employee records, service books, approvals, and payroll.",
              "Accessible interface with keyboard navigation and visible focus states.",
              "Audit-ready data history across HR, finance, and governance modules.",
            ].map((item) => (
              <div key={item} className="rounded-[8px] border border-white/10 bg-white/5 p-4 text-sm leading-6 text-slate-200">
                {item}
              </div>
            ))}
          </div>
          <div className="mt-8 rounded-[8px] border border-white/10 bg-white/5 p-4 text-sm leading-6 text-slate-200">
            <p className="font-semibold">Authorized sample credentials</p>
            <p>Default password for demonstration: <span className="font-mono">Gov@123</span></p>
          </div>
        </div>

        <Card>
          <CardHeader>
            <div>
              <CardTitle>Secure sign-in</CardTitle>
              <CardDescription>Use an authorized government account to access assigned modules.</CardDescription>
            </div>
          </CardHeader>
          <CardContent className="space-y-6">
            <form className="space-y-4" onSubmit={handleSubmit(onSubmit)}>
              <div className="space-y-2">
                <label htmlFor="email" className="text-[12px] font-semibold uppercase tracking-[0.12em] text-[var(--text-muted)]">
                  Official email
                </label>
                <Input id="email" {...register("email")} />
                {errors.email ? <p className="text-sm text-rose-600">{errors.email.message}</p> : null}
              </div>
              <div className="space-y-2">
                <label htmlFor="password" className="text-[12px] font-semibold uppercase tracking-[0.12em] text-[var(--text-muted)]">
                  Password
                </label>
                <Input id="password" type="password" {...register("password")} />
                {errors.password ? <p className="text-sm text-rose-600">{errors.password.message}</p> : null}
              </div>
              <Button className="w-full" type="submit" disabled={isSubmitting}>
                {isSubmitting ? "Establishing session..." : "Sign in"}
              </Button>
            </form>
            <div className="space-y-3">
              <p className="text-[12px] font-semibold uppercase tracking-[0.12em] text-[var(--text-muted)]">Quick role access</p>
              <div className="grid gap-2">
                {sampleAccounts.map((account) => (
                  <button
                    key={account.id}
                    type="button"
                    onClick={() => {
                      setValue("email", account.email)
                      setValue("password", "Gov@123")
                    }}
                    className="flex items-center justify-between rounded-[8px] border border-[var(--border-subtle)] px-3 py-3 text-left transition-colors hover:bg-[var(--surface-muted)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ring)]"
                  >
                    <div>
                      <p className="text-sm font-semibold text-[var(--text-strong)]">{account.name}</p>
                      <p className="text-xs text-[var(--text-muted)]">{account.role.replaceAll("_", " ")}</p>
                    </div>
                    <p className="text-xs font-mono text-[var(--text-subtle)]">{account.email}</p>
                  </button>
                ))}
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
