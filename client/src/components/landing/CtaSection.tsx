import { Link } from 'react-router-dom'
import { useAuthStore } from '@/store/authStore'

const assurances = ['No credit card required', 'Instant scorecard', 'Cancel anytime']

export default function CtaSection() {
    const token = useAuthStore((s) => s.token)

    return (
        <section className="bg-[#F4F5F7] pt-20 pb-40 text-hero-bg">
            <div className="mx-auto max-w-3xl px-4 text-center sm:px-6">
                <span className="inline-flex items-center gap-2 rounded-full bg-white px-3.5 py-1.5 text-xs font-semibold text-slate-600 shadow-sm">
                    <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                    Your next interview is the one that counts
                </span>

                <h2 className="mt-6 text-3xl font-semibold leading-tight tracking-tight sm:text-4xl lg:text-5xl">
                    Stop rehearsing in your head.{' '}
                    <span className="text-primary-600">Start practicing out loud.</span>
                </h2>

                <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-slate-600 sm:text-lg">
                    Run your first AI mock interview today. Get a scorecard before you close the tab,
                    and walk into the real call with a plan.
                </p>

                <div className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row">
                    {token ? (
                        <Link
                            to="/dashboard"
                            className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-primary-500 px-7 py-3.5 text-sm font-semibold text-white shadow-xl shadow-primary-500/30 transition-all hover:bg-primary-400 active:scale-[0.98] sm:w-auto"
                        >
                            Go to your dashboard
                            <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 7l5 5m0 0l-5 5m5-5H6" />
                            </svg>
                        </Link>
                    ) : (
                        <Link
                            to="/register"
                            className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-primary-500 px-7 py-3.5 text-sm font-semibold text-white shadow-xl shadow-primary-500/30 transition-all hover:bg-primary-400 active:scale-[0.98] sm:w-auto"
                        >
                            Create your free account
                            <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 7l5 5m0 0l-5 5m5-5H6" />
                            </svg>
                        </Link>
                    )}

                    <a
                        href="#how-it-works"
                        className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-white px-7 py-3.5 text-sm font-semibold text-slate-700 shadow-sm transition-all hover:bg-slate-100 active:scale-[0.98] sm:w-auto"
                    >
                        See how it works
                    </a>
                </div>

                <ul className="mt-7 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-xs text-slate-500">
                    {assurances.map((item) => (
                        <li key={item} className="inline-flex items-center gap-1.5">
                            <svg className="h-3.5 w-3.5 text-emerald-600" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M4.5 12.75l6 6 9-13.5" />
                            </svg>
                            {item}
                        </li>
                    ))}
                </ul>
            </div>
        </section>
    )
}
