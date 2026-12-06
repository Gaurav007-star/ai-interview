import { useState } from 'react'
import { useForm, useWatch } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { Link, useNavigate } from 'react-router-dom'
import { registerSchema, type RegisterFormValues } from '@/schemas/auth.schema'
import { useRegister } from '@/hooks/useAuth'
import { getErrorMessage } from '@/api/client'
import AuthLayout from '@/components/auth/AuthLayout'
import AuthInput from '@/components/auth/AuthInput'
import PasswordStrength from '@/components/auth/PasswordStrength'
import Spinner from '@/components/ui/Spinner'

const passwordRequirements = [
    'At least 8 characters',
    'Upper and lowercase letters',
    'At least one number',
    'At least one special character',
]

export default function Register() {
    const navigate = useNavigate()
    const registerMutation = useRegister()
    const [serverError, setServerError] = useState<string | null>(null)

    const {
        register,
        handleSubmit,
        control,
        formState: { errors },
    } = useForm<RegisterFormValues>({
        resolver: zodResolver(registerSchema),
        defaultValues: {
            name: '',
            email: '',
            password: '',
            terms: false,
        },
    })

    const passwordValue = useWatch({ control, name: 'password' })

    const onSubmit = (values: RegisterFormValues) => {
        setServerError(null)
        registerMutation.mutate(
            { name: values.name, email: values.email, password: values.password },
            {
                onSuccess: () => navigate('/dashboard'),
                onError: (error) => setServerError(getErrorMessage(error)),
            },
        )
    }

    const isPending = registerMutation.isPending

    return (
        <AuthLayout>
            <div className="mb-8">
                <h1 className="text-2xl font-semibold tracking-tight text-slate-900 sm:text-3xl">Create your account</h1>
                <p className="mt-2 text-sm text-slate-500">
                    Start running realistic AI mock interviews in minutes. No credit card required.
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
                    {...register('name')}
                    type="text"
                    autoComplete="name"
                    label="Full name"
                    placeholder="Alex Rivera"
                    disabled={isPending}
                    error={errors.name?.message}
                    icon={
                        <svg className="h-4.5 w-4.5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8" d="M15.75 6a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0zM4.501 20.118a7.5 7.5 0 0114.998 0A17.933 17.933 0 0112 21.75c-2.676 0-5.216-.584-7.499-1.632z" />
                        </svg>
                    }
                />

                <AuthInput
                    {...register('email')}
                    type="email"
                    autoComplete="email"
                    label="Work email"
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
                    autoComplete="new-password"
                    label="Password"
                    placeholder="Create a strong password"
                    disabled={isPending}
                    error={errors.password?.message}
                    hint={<PasswordStrength password={passwordValue} />}
                    labelAction={
                        <span className="group relative inline-flex items-center">
                            <button
                                type="button"
                                aria-label="View password requirements"
                                className="inline-flex h-5 w-5 items-center justify-center rounded-full border border-slate-200 text-[11px] font-semibold text-slate-400 transition-colors hover:border-primary-300 hover:text-primary-600 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-primary-500/20"
                            >
                                ?
                            </button>
                            <span
                                role="tooltip"
                                className="pointer-events-none absolute right-0 top-full z-20 mt-2 w-60 origin-top-right scale-95 rounded-xl border border-slate-200 bg-white p-3 text-left text-xs text-slate-600 opacity-0 shadow-xl transition-all duration-150 group-hover:scale-100 group-hover:opacity-100 group-focus-within:scale-100 group-focus-within:opacity-100"
                            >
                                <span className="block font-semibold text-slate-900">Password must include</span>
                                <ul className="mt-1.5 space-y-1">
                                    {passwordRequirements.map((requirement) => (
                                        <li key={requirement} className="flex items-center gap-1.5">
                                            <span className="h-1 w-1 shrink-0 rounded-full bg-primary-400" />
                                            {requirement}
                                        </li>
                                    ))}
                                </ul>
                            </span>
                        </span>
                    }
                    icon={
                        <svg className="h-4.5 w-4.5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8" d="M16.5 10.5V6.75a4.5 4.5 0 10-9 0v3.75m-.75 7.5h10.5a2.25 2.25 0 002.25-2.25v-3.75A2.25 2.25 0 0017.25 10.5H6.75A2.25 2.25 0 004.5 12.75v3.75a2.25 2.25 0 002.25 2.25z" />
                        </svg>
                    }
                />

                <div className="space-y-1.5">
                    <label className="flex cursor-pointer select-none items-start gap-2.5 text-xs leading-relaxed text-slate-600">
                        <input
                            {...register('terms')}
                            type="checkbox"
                            disabled={isPending}
                            aria-invalid={errors.terms ? true : undefined}
                            className="mt-0.5 h-4 w-4 shrink-0 rounded border-slate-300 accent-primary-600 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-primary-500/20"
                        />
                        <span>
                            I agree to the{' '}
                            <a href="#terms" className="font-semibold text-primary-600 underline-offset-4 hover:underline">
                                Terms of Service
                            </a>{' '}
                            and{' '}
                            <a href="#privacy" className="font-semibold text-primary-600 underline-offset-4 hover:underline">
                                Privacy Policy
                            </a>
                            .
                        </span>
                    </label>
                    {errors.terms && (
                        <p role="alert" className="flex items-center gap-1.5 pl-6 text-xs font-medium text-red-600 animate-fade-up">
                            <svg className="h-3.5 w-3.5 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 9v3.75m9.303 3.376c.866 1.5-.217 3.374-1.948 3.374H4.645c-1.73 0-2.813-1.874-1.948-3.374l7.108-12.32c.866-1.5 3.032-1.5 3.898 0l7.108 12.32zM12 15.75h.007v.008H12v-.008z" />
                            </svg>
                            {errors.terms.message}
                        </p>
                    )}
                </div>

                <button
                    type="submit"
                    disabled={isPending}
                    className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-primary-600 px-4 py-3 text-sm font-semibold text-white shadow-lg shadow-primary-600/20 transition-all duration-200 hover:bg-primary-500 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-primary-500/30 active:scale-[0.99] disabled:cursor-not-allowed disabled:opacity-70"
                >
                    {isPending ? (
                        <>
                            <Spinner size="sm" />
                            Creating account...
                        </>
                    ) : (
                        <>
                            Create account
                            <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 7l5 5m0 0l-5 5m5-5H6" />
                            </svg>
                        </>
                    )}
                </button>
            </form>

            <p className="mt-7 text-center text-sm text-slate-500">
                Already have an account?{' '}
                <Link to="/login" className="font-semibold text-primary-600 underline-offset-4 hover:underline">
                    Sign in
                </Link>
            </p>
        </AuthLayout>
    )
}
