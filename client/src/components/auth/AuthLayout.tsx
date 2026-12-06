import { Link } from 'react-router-dom'
import type { ReactNode } from 'react'
import AuthLogo from '@/components/auth/AuthLogo'

interface AuthLayoutProps {
    children: ReactNode
}

const securityBadges = ['AES-256 encryption', 'SOC 2 ready', 'GDPR compliant']

/**
 * Shared split-screen shell for every auth page.
 * Desktop: dark branding panel on the left, form on the right.
 * Mobile: compact brand header with the form underneath.
 */
export default function AuthLayout({ children }: AuthLayoutProps) {
    return (
        <div className="min-h-screen bg-white font-sans text-slate-900 selection:bg-primary-500 selection:text-white lg:grid lg:grid-cols-[1.05fr_1fr] xl:grid-cols-[1.15fr_1fr]">
            {/* ── Left: branding ─────────────────────────────────────── */}
            <aside className="relative hidden overflow-hidden bg-slate-950 text-white lg:flex lg:min-h-screen lg:flex-col lg:justify-between lg:p-12 xl:p-16">
                {/* Decorative layers */}
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-primary-600/30 via-primary-600/10 to-primary-500/20" />
                <div className="pointer-events-none absolute inset-0 bg-grid-dark [mask-image:radial-gradient(ellipse_at_top_left,black,transparent_72%)]" />
                <div className="pointer-events-none absolute -left-24 top-1/3 h-96 w-96 rounded-full bg-primary-600/30 blur-[120px]" />
                <div className="pointer-events-none absolute -right-32 bottom-0 h-96 w-96 rounded-full bg-primary-500/20 blur-[120px]" />

                <div className="relative">
                    <Link to="/" className="inline-flex rounded-xl focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-primary-400/40">
                        <AuthLogo tone="dark" />
                    </Link>
                </div>

                <div className="relative my-10 max-w-lg animate-fade-up">
                    <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3.5 py-1.5 text-xs font-semibold text-slate-200 backdrop-blur">
                        <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                        AI interview practice that feels real
                    </span>

                    <h1 className="mt-6 text-4xl font-semibold leading-[1.1] tracking-tight xl:text-5xl">
                        Walk into your next interview{' '}
                        <span className="bg-gradient-to-r from-primary-300 via-primary-400 to-primary-600 bg-clip-text text-transparent">
                            already prepared.
                        </span>
                    </h1>

                    <p className="mt-5 max-w-md text-base leading-relaxed text-slate-400">
                        Run realistic mock interviews, get a per-question scorecard, and know exactly
                        what to fix before the real call.
                    </p>

                    <figure className="mt-10 max-w-md rounded-2xl border border-white/10 bg-white/[0.04] p-5 shadow-2xl shadow-black/20 backdrop-blur-sm">
                        <div className="flex items-center gap-1 text-amber-400" aria-label="5 out of 5 stars">
                            {Array.from({ length: 5 }).map((_, i) => (
                                <svg key={i} className="h-3.5 w-3.5 fill-current" viewBox="0 0 20 20" aria-hidden="true">
                                    <path d="M10 1.5l2.6 5.3 5.9.9-4.3 4.1 1 5.8L10 14.8l-5.2 2.8 1-5.8L1.5 7.7l5.9-.9L10 1.5z" />
                                </svg>
                            ))}
                        </div>
                        <blockquote className="mt-3 text-sm leading-relaxed text-slate-200">
                            “The scorecard told me exactly what to fix. I walked into my onsite the most
                            confident I've ever been.”
                        </blockquote>
                        <figcaption className="mt-4 flex items-center gap-3">
                            <span className="flex h-9 w-9 items-center justify-center rounded-full bg-gradient-to-br from-primary-400 to-primary-600 text-xs font-semibold text-white">
                                PS
                            </span>
                            <span className="min-w-0">
                                <span className="block truncate text-sm font-semibold text-white">Priya Sharma</span>
                                <span className="block truncate text-xs text-slate-400">Senior Frontend Engineer</span>
                            </span>
                            <span className="ml-auto shrink-0 rounded-full bg-emerald-500/10 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wide text-emerald-300 ring-1 ring-inset ring-emerald-400/20">
                                Hired
                            </span>
                        </figcaption>
                    </figure>
                </div>

                <div className="relative space-y-5">
                    <div className="flex flex-wrap gap-x-6 gap-y-2 text-xs font-medium text-slate-300">
                        <span className="inline-flex items-center gap-1.5">
                            <svg className="h-4 w-4 text-emerald-400" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8" d="M16.5 10.5V6.75a4.5 4.5 0 10-9 0v3.75m-.75 7.5h10.5a2.25 2.25 0 002.25-2.25v-3.75A2.25 2.25 0 0017.25 10.5H6.75A2.25 2.25 0 004.5 12.75v3.75a2.25 2.25 0 002.25 2.25z" />
                            </svg>
                            Your data is encrypted
                        </span>
                        <span className="inline-flex items-center gap-1.5">
                            <svg className="h-4 w-4 text-emerald-400" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8" d="M9 12.75L11.25 15 15 9.75m-3-7.036A11.959 11.959 0 013.598 6 11.99 11.99 0 003 9.749c0 5.592 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.285z" />
                            </svg>
                            We never share your information
                        </span>
                    </div>

                    <div className="flex flex-wrap gap-2">
                        {securityBadges.map((badge) => (
                            <span
                                key={badge}
                                className="inline-flex items-center gap-1.5 rounded-lg border border-white/10 bg-white/5 px-2.5 py-1.5 text-[11px] font-medium text-slate-400"
                            >
                                <span className="h-1.5 w-1.5 rounded-full bg-primary-400" />
                                {badge}
                            </span>
                        ))}
                    </div>

                    <p className="text-xs text-slate-600">
                        © {new Date().getFullYear()} InterviewAI. All rights reserved.
                    </p>
                </div>
            </aside>

            {/* ── Right: form ────────────────────────────────────────── */}
            <main className="flex min-h-screen flex-col bg-white">
                {/* Mobile brand header */}
                <div className="flex items-center justify-between border-b border-slate-100 px-5 py-4 sm:px-8 lg:hidden">
                    <Link
                        to="/"
                        className="inline-flex rounded-lg focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-primary-500/20"
                    >
                        <AuthLogo tone="light" />
                    </Link>
                    <Link
                        to="/"
                        className="inline-flex items-center gap-1 text-xs font-semibold text-slate-500 transition-colors hover:text-slate-900"
                    >
                        Back to site
                        <svg className="h-3.5 w-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7" />
                        </svg>
                    </Link>
                </div>

                <div className="relative flex flex-1 items-center justify-center px-5 py-10 sm:px-8 sm:py-14">
                    <div className="pointer-events-none absolute inset-0 overflow-hidden">
                        <div className="absolute -right-24 -top-24 h-72 w-72 rounded-full bg-primary-100/60 blur-3xl" />
                        <div className="absolute -bottom-28 -left-24 h-72 w-72 rounded-full bg-primary-100/50 blur-3xl" />
                    </div>
                    <div className="relative w-full max-w-md animate-fade-up">{children}</div>
                </div>

                {/* Mobile security strip */}
                <div className="border-t border-slate-100 px-5 py-4 lg:hidden">
                    <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-1.5 text-[11px] font-medium text-slate-400">
                        <span className="inline-flex items-center gap-1">
                            <svg className="h-3.5 w-3.5 text-emerald-500" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16.5 10.5V6.75a4.5 4.5 0 10-9 0v3.75m-.75 7.5h10.5a2.25 2.25 0 002.25-2.25v-3.75A2.25 2.25 0 0017.25 10.5H6.75A2.25 2.25 0 004.5 12.75v3.75a2.25 2.25 0 002.25 2.25z" />
                            </svg>
                            Encrypted &amp; private
                        </span>
                        <span className="inline-flex items-center gap-1">
                            <svg className="h-3.5 w-3.5 text-emerald-500" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12.75L11.25 15 15 9.75m-3-7.036A11.959 11.959 0 013.598 6 11.99 11.99 0 003 9.749c0 5.592 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.285z" />
                            </svg>
                            Never shared
                        </span>
                    </div>
                </div>
            </main>
        </div>
    )
}
