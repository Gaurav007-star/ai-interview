import { useEffect, useState } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { Link } from 'react-router-dom'
import { forgotPasswordSchema, type ForgotPasswordFormValues } from '@/schemas/auth.schema'
import AuthLayout from '@/components/auth/AuthLayout'
import AuthInput from '@/components/auth/AuthInput'
import Spinner from '@/components/ui/Spinner'

export default function ForgotPassword() {
    const [sentTo, setSentTo] = useState<string | null>(null)
    const [pendingEmail, setPendingEmail] = useState<string | null>(null)

    const {
        register,
        handleSubmit,
        formState: { errors },
    } = useForm<ForgotPasswordFormValues>({
        resolver: zodResolver(forgotPasswordSchema),
        defaultValues: { email: '' },
    })

    useEffect(() => {
        if (!pendingEmail) {
            return
        }

        const timer = setTimeout(() => {
            setSentTo(pendingEmail)
            setPendingEmail(null)
        }, 900)

        return () => clearTimeout(timer)
    }, [pendingEmail])

    const onSubmit = (values: ForgotPasswordFormValues) => {
        // Password reset emails are not wired to the backend yet. Simulate the
        // request so the UI (loading + success) can be reviewed end to end.
        setPendingEmail(values.email)
    }

    const isSubmitting = pendingEmail !== null

    return (
        <AuthLayout>
            <div className="mb-8">
                <Link
                    to="/login"
                    className="mb-6 inline-flex items-center gap-1.5 text-xs font-semibold text-slate-500 transition-colors hover:text-slate-900"
                >
                    <svg className="h-3.5 w-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 19l-7-7 7-7" />
                    </svg>
                    Back to login
                </Link>

                <h1 className="text-2xl font-semibold tracking-tight text-slate-900 sm:text-3xl">Reset your password</h1>
                <p className="mt-2 text-sm leading-relaxed text-slate-500">
                    Enter your email and we&apos;ll send you a reset link. It only takes a minute to get back in.
                </p>
            </div>

            {sentTo ? (
                <div className="space-y-6 animate-fade-up">
                    <div
                        role="status"
                        className="rounded-2xl border border-emerald-200 bg-emerald-50 p-5 text-emerald-800"
                    >
                        <div className="flex items-start gap-3">
                            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-emerald-100 text-emerald-600 ring-1 ring-inset ring-emerald-200">
                                <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4.5 12.75l6 6 9-13.5" />
                                </svg>
                            </span>
                            <div>
                                <p className="text-sm font-semibold text-emerald-900">Check your inbox</p>
                                <p className="mt-1 text-sm leading-relaxed text-emerald-700">
                                    If an account exists for <span className="font-semibold break-all">{sentTo}</span>,
                                    we&apos;ve sent a password reset link. The link expires in 30 minutes.
                                </p>
                            </div>
                        </div>
                    </div>

                    <div className="rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-xs leading-relaxed text-slate-500">
                        Didn&apos;t get the email? Check your spam folder, or{' '}
                        <button
                            type="button"
                            onClick={() => setSentTo(null)}
                            className="font-semibold text-primary-600 underline-offset-4 hover:underline"
                        >
                            try another email
                        </button>
                        .
                    </div>

                    <Link
                        to="/login"
                        className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-primary-600 px-4 py-3 text-sm font-semibold text-white shadow-lg shadow-primary-600/20 transition-all duration-200 hover:bg-primary-500 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-primary-500/30 active:scale-[0.99]"
                    >
                        Back to login
                        <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 7l5 5m0 0l-5 5m5-5H6" />
                        </svg>
                    </Link>
                </div>
            ) : (
                <form onSubmit={handleSubmit(onSubmit)} className="space-y-5" noValidate>
                    <AuthInput
                        {...register('email')}
                        type="email"
                        autoComplete="email"
                        label="Email"
                        placeholder="you@company.com"
                        disabled={isSubmitting}
                        error={errors.email?.message}
                        icon={
                            <svg className="h-4.5 w-4.5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8" d="M21.75 6.75v10.5a2.25 2.25 0 01-2.25 2.25h-15a2.25 2.25 0 01-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25m19.5 0v.243a2.25 2.25 0 01-1.07 1.916l-7.5 4.615a2.25 2.25 0 01-2.36 0L3.32 8.91a2.25 2.25 0 01-1.07-1.916V6.75" />
                            </svg>
                        }
                    />

                    <button
                        type="submit"
                        disabled={isSubmitting}
                        className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-primary-600 px-4 py-3 text-sm font-semibold text-white shadow-lg shadow-primary-600/20 transition-all duration-200 hover:bg-primary-500 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-primary-500/30 active:scale-[0.99] disabled:cursor-not-allowed disabled:opacity-70"
                    >
                        {isSubmitting ? (
                            <>
                                <Spinner size="sm" />
                                Sending reset link...
                            </>
                        ) : (
                            <>
                                Send reset link
                                <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8" d="M6 12L3.269 3.126A59.768 59.768 0 0121.485 12 59.77 59.77 0 013.27 20.876L5.999 12zm0 0h7.5" />
                                </svg>
                            </>
                        )}
                    </button>

                    <div className="flex items-start gap-2 rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-xs leading-relaxed text-slate-500">
                        <svg className="mt-0.5 h-4 w-4 shrink-0 text-emerald-500" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8" d="M16.5 10.5V6.75a4.5 4.5 0 10-9 0v3.75m-.75 7.5h10.5a2.25 2.25 0 002.25-2.25v-3.75A2.25 2.25 0 0017.25 10.5H6.75A2.25 2.25 0 004.5 12.75v3.75a2.25 2.25 0 002.25 2.25z" />
                        </svg>
                        <span>
                            For your security, we only send a link if an account exists for that email. We never
                            reveal whether an address is registered.
                        </span>
                    </div>
                </form>
            )}

            <p className="mt-7 text-center text-sm text-slate-500">
                Remembered it?{' '}
                <Link to="/login" className="font-semibold text-primary-600 underline-offset-4 hover:underline">
                    Sign in
                </Link>
            </p>
        </AuthLayout>
    )
}
