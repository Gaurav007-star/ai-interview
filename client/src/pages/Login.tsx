import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { Link, useNavigate } from 'react-router-dom'
import { loginSchema, type LoginFormValues } from '@/schemas/auth.schema'
import { useLogin } from '@/hooks/useAuth'
import { getErrorMessage } from '@/api/client'
import AuthLayout from '@/components/auth/AuthLayout'
import AuthInput from '@/components/auth/AuthInput'
import Spinner from '@/components/ui/Spinner'

export default function Login() {
    const navigate = useNavigate()
    const loginMutation = useLogin()
    const [serverError, setServerError] = useState<string | null>(null)

    const {
        register,
        handleSubmit,
        formState: { errors },
    } = useForm<LoginFormValues>({
        resolver: zodResolver(loginSchema),
        defaultValues: { email: '', password: '', remember: true },
    })

    const onSubmit = (values: LoginFormValues) => {
        setServerError(null)
        loginMutation.mutate(
            { email: values.email, password: values.password },
            {
                onSuccess: () => navigate('/dashboard'),
                onError: (error) => setServerError(getErrorMessage(error)),
            },
        )
    }

    const isPending = loginMutation.isPending

    return (
        <AuthLayout>
            <div className="mb-8">
                <h1 className="text-2xl font-semibold tracking-tight text-slate-900 sm:text-3xl">Welcome back</h1>
                <p className="mt-2 text-sm text-slate-500">
                    Sign in to pick up where you left off and keep practicing for the real thing.
                </p>
            </div>

            {serverError && (
                <div
                    role="alert"
                    className="mb-5 flex items-start gap-2.5 rounded-xl border border-red-200 bg-red-50 px-3.5 py-3 text-xs font-medium text-red-700 animate-fade-up"
                >
                    <svg className="mt-0.5 h-4 w-4 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 9v3.75m9.303 3.376c.866 1.5-.217 3.374-1.948 3.374H4.645c-1.73 0-2.813-1.874-1.948-3.374l7.108-12.32c.866-1.5 3.032-1.5 3.898 0l7.108 12.32zM12 15.75h.007v.008H12v-.008z" />
                    </svg>
                    <span>{serverError}</span>
                </div>
            )}

            <form onSubmit={handleSubmit(onSubmit)} className="space-y-5" noValidate>
                <AuthInput
                    {...register('email')}
                    type="email"
                    autoComplete="email"
                    label="Email"
                    placeholder="you@company.com"
                    disabled={isPending}
                    error={errors.email?.message}
                    icon={
                        <svg className="h-4.5 w-4.5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8" d="M21.75 6.75v10.5a2.25 2.25 0 01-2.25 2.25h-15a2.25 2.25 0 01-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25m19.5 0v.243a2.25 2.25 0 01-1.07 1.916l-7.5 4.615a2.25 2.25 0 01-2.36 0L3.32 8.91a2.25 2.25 0 01-1.07-1.916V6.75" />
                        </svg>
                    }
                />

                <AuthInput
                    {...register('password')}
                    type="password"
                    autoComplete="current-password"
                    label="Password"
                    placeholder="Enter your password"
                    disabled={isPending}
                    error={errors.password?.message}
                    icon={
                        <svg className="h-4.5 w-4.5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8" d="M16.5 10.5V6.75a4.5 4.5 0 10-9 0v3.75m-.75 7.5h10.5a2.25 2.25 0 002.25-2.25v-3.75A2.25 2.25 0 0017.25 10.5H6.75A2.25 2.25 0 004.5 12.75v3.75a2.25 2.25 0 002.25 2.25z" />
                        </svg>
                    }
                />

                <div className="flex flex-wrap items-center justify-between gap-3">
                    <label className="inline-flex cursor-pointer select-none items-center gap-2 text-sm text-slate-600">
                        <input
                            {...register('remember')}
                            type="checkbox"
                            disabled={isPending}
                            className="h-4 w-4 rounded border-slate-300 accent-primary-600 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-primary-500/20"
                        />
                        Remember me
                    </label>

                    <Link
                        to="/forgot-password"
                        className="text-sm font-semibold text-primary-600 underline-offset-4 transition-colors hover:text-primary-700 hover:underline"
                    >
                        Forgot password?
                    </Link>
                </div>

                <button
                    type="submit"
                    disabled={isPending}
                    className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-primary-600 px-4 py-3 text-sm font-semibold text-white shadow-lg shadow-primary-600/20 transition-all duration-200 hover:bg-primary-500 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-primary-500/30 active:scale-[0.99] disabled:cursor-not-allowed disabled:opacity-70"
                >
                    {isPending ? (
                        <>
                            <Spinner size="sm" />
                            Signing in...
                        </>
                    ) : (
                        <>
                            Sign in
                            <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 7l5 5m0 0l-5 5m5-5H6" />
                            </svg>
                        </>
                    )}
                </button>
            </form>

            <p className="mt-7 text-center text-sm text-slate-500">
                Don&apos;t have an account?{' '}
                <Link to="/register" className="font-semibold text-primary-600 underline-offset-4 hover:underline">
                    Sign up
                </Link>
            </p>
        </AuthLayout>
    )
}
