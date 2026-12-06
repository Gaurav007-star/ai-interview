import { useState } from 'react'
import { Link } from 'react-router-dom'
import { useAuthStore } from '@/store/authStore'

const navLinks = [
    { href: '#features', label: 'Features' },
    { href: '#how-it-works', label: 'How it works' },
    { href: '#demo', label: 'Live demo' },
    { href: '#faq', label: 'FAQ' },
]

export default function LandingNavbar() {
    const [isOpen, setIsOpen] = useState(false)
    const token = useAuthStore((s) => s.token)

    return (
        <header className="sticky top-0 z-50">
            <div className="mx-auto max-w-7xl px-4 pt-4 sm:px-6 sm:pt-5">
                {/* Floating pill */}
                <div className="mx-auto flex max-w-5xl items-center justify-between gap-3 rounded-full border border-white/10 bg-slate-950/45 px-3.5 py-2 shadow-[0_12px_40px_-16px_rgba(0,0,0,0.9)] ring-1 ring-inset ring-white/5 backdrop-blur-2xl backdrop-saturate-150 sm:px-4">
                    {/* Brand */}
                    <Link to="/" className="group flex shrink-0 items-center gap-2.5" onClick={() => setIsOpen(false)}>
                        <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-tr from-primary-400 via-primary-500 to-primary-600 text-white shadow-lg shadow-primary-500/30 transition-transform group-hover:scale-105">
                            <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    strokeWidth="2"
                                    d="M12 18.75a6 6 0 006-6v-1.5m-6 7.5a6 6 0 01-6-6v-1.5m6 7.5v3.75m-3.75 0h7.5M12 15.75a3 3 0 01-3-3V4.5a3 3 0 116 0v8.25a3 3 0 01-3 3z"
                                />
                            </svg>
                        </div>
                        <span className="text-lg font-semibold tracking-tight text-white">
                            Interview<span className="text-primary-400">AI</span>
                        </span>
                    </Link>

                    {/* Desktop links */}
                    <nav className="hidden items-center gap-0.5 md:flex">
                        {navLinks.map((link) => (
                            <a
                                key={link.href}
                                href={link.href}
                                className="rounded-full px-3 py-2 text-sm font-medium text-slate-300 transition-colors hover:text-white"
                            >
                                {link.label}
                            </a>
                        ))}
                    </nav>

                    {/* Desktop auth actions */}
                    <div className="hidden shrink-0 items-center gap-1.5 text-sm font-semibold md:flex">
                        {token ? (
                            <Link
                                to="/dashboard"
                                className="inline-flex items-center gap-2 rounded-full bg-primary-500 px-4 py-2 text-white shadow-lg shadow-primary-500/25 transition-all hover:bg-primary-400 active:scale-[0.98]"
                            >
                                Dashboard
                                <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3" />
                                </svg>
                            </Link>
                        ) : (
                            <>
                                <Link
                                    to="/login"
                                    className="rounded-full px-4 py-2 text-slate-300 transition-colors hover:text-white"
                                >
                                    Sign in
                                </Link>
                                <Link
                                    to="/register"
                                    className="inline-flex items-center gap-2 rounded-full bg-primary-500 px-4 py-2 text-white shadow-lg shadow-primary-500/25 transition-all hover:bg-primary-400 active:scale-[0.98]"
                                >
                                    Start free
                                    <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3" />
                                    </svg>
                                </Link>
                            </>
                        )}
                    </div>

                    {/* Mobile menu trigger */}
                    <button
                        type="button"
                        onClick={() => setIsOpen((prev) => !prev)}
                        className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-white/10 text-slate-200 transition-colors hover:border-white/20 hover:text-white md:hidden"
                        aria-expanded={isOpen}
                        aria-controls="mobile-navigation"
                        aria-label="Toggle navigation menu"
                    >
                        {isOpen ? (
                            <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                            </svg>
                        ) : (
                            <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" />
                            </svg>
                        )}
                    </button>
                </div>

                {/* Mobile menu — floating panel under the pill */}
                {isOpen && (
                    <div
                        id="mobile-navigation"
                        className="mx-auto mt-2 max-w-5xl rounded-3xl border border-white/10 bg-slate-950/60 p-3 shadow-[0_20px_50px_-20px_rgba(0,0,0,0.9)] backdrop-blur-2xl backdrop-saturate-150 md:hidden"
                    >
                        <nav className="flex flex-col">
                            {navLinks.map((link) => (
                                <a
                                    key={link.href}
                                    href={link.href}
                                    onClick={() => setIsOpen(false)}
                                    className="rounded-full px-4 py-3 text-sm font-medium text-slate-300 transition-colors hover:text-white"
                                >
                                    {link.label}
                                </a>
                            ))}
                        </nav>

                        <div className="mt-2 flex flex-col gap-2 border-t border-white/10 pt-3">
                            {token ? (
                                <Link
                                    to="/dashboard"
                                    onClick={() => setIsOpen(false)}
                                    className="inline-flex items-center justify-center gap-2 rounded-full bg-primary-500 px-4 py-3 text-sm font-semibold text-white"
                                >
                                    Go to dashboard
                                </Link>
                            ) : (
                                <>
                                    <Link
                                        to="/login"
                                        onClick={() => setIsOpen(false)}
                                        className="inline-flex items-center justify-center rounded-full border border-white/15 px-4 py-3 text-sm font-semibold text-slate-200"
                                    >
                                        Sign in
                                    </Link>
                                    <Link
                                        to="/register"
                                        onClick={() => setIsOpen(false)}
                                        className="inline-flex items-center justify-center gap-2 rounded-full bg-primary-500 px-4 py-3 text-sm font-semibold text-white"
                                    >
                                        Start free
                                    </Link>
                                </>
                            )}
                        </div>
                    </div>
                )}
            </div>
        </header>
    )
}
