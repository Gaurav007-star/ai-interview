import type { ReactNode } from 'react'

type Step = {
    number: string
    title: string
    description: string
    visual: ReactNode
}

const steps: Step[] = [
    {
        number: '1',
        title: 'Set up your session',
        description:
            'Pick your target role, seniority, and difficulty. Upload your resume in seconds — no manual configuration needed.',
        visual: (
            <div className="relative flex h-full w-full items-center justify-center p-6">
                <div
                    aria-hidden="true"
                    className="pointer-events-none absolute -bottom-10 -right-10 h-44 w-44 rounded-full bg-indigo-500/30 blur-3xl"
                />
                <div
                    aria-hidden="true"
                    className="pointer-events-none absolute -left-8 top-6 h-36 w-36 rounded-full bg-[#8B5CF6]/25 blur-3xl"
                />
                <div className="relative rounded-xl border border-white/20 bg-white/[0.08] px-6 py-3 text-sm font-medium tracking-tight text-white shadow-lg backdrop-blur-md">
                    Configure your interview
                </div>
            </div>
        ),
    },
    {
        number: '2',
        title: 'Take the voice interview',
        description:
            'Speak naturally like a real call. The AI connects your resume, role track, and live voice follow-ups automatically.',
        visual: (
            <div className="relative flex h-full w-full flex-col items-center justify-center p-6">
                <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-10 top-6 h-36 rounded-full bg-indigo-500/25 blur-3xl"
                />

                <div className="relative flex flex-col items-center">
                    {/* 3 connected source nodes */}
                    <div className="flex items-center gap-6">
                        <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-white/15 bg-white/[0.08] text-indigo-200 backdrop-blur-md">
                            <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    strokeWidth="1.75"
                                    d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
                                />
                            </svg>
                        </div>
                        <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-white/15 bg-white/[0.08] text-indigo-200 backdrop-blur-md">
                            <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    strokeWidth="1.75"
                                    d="M12 18.75a6 6 0 006-6v-1.5m-6 7.5a6 6 0 01-6-6v-1.5m6 7.5v3.75m-3.75 0h7.5M12 15.75a3 3 0 01-3-3V4.5a3 3 0 116 0v8.25a3 3 0 01-3 3z"
                                />
                            </svg>
                        </div>
                        <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-white/15 bg-white/[0.08] text-indigo-200 backdrop-blur-md">
                            <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    strokeWidth="1.75"
                                    d="M17 20h5v-2a4 4 0 00-3-3.87M9 20H4v-2a4 4 0 013-3.87m6-1.13a4 4 0 10-4-4 4 4 0 004 4z"
                                />
                            </svg>
                        </div>
                    </div>

                    {/* Dashed connector lines */}
                    <div className="relative h-8 w-36" aria-hidden="true">
                        <div className="absolute left-0 top-0 h-4 w-px border-l border-dashed border-white/25" />
                        <div className="absolute left-1/2 top-0 h-8 w-px -translate-x-1/2 border-l border-dashed border-white/25" />
                        <div className="absolute right-0 top-0 h-4 w-px border-l border-dashed border-white/25" />
                        <div className="absolute inset-x-0 top-4 h-px border-t border-dashed border-white/25" />
                    </div>

                    {/* Target AI interviewer pill */}
                    <div className="inline-flex items-center gap-2.5 rounded-xl border border-white/20 bg-white/[0.1] px-5 py-2.5 text-sm font-medium text-white shadow-lg backdrop-blur-md">
                        <span className="h-2 w-2 rounded-full bg-[#8B5CF6]" />
                        AI Voice Session
                    </div>
                </div>
            </div>
        ),
    },
    {
        number: '3',
        title: 'Review your scorecard',
        description:
            'Once you finish, your breakdown arrives instantly with model answers and clear next steps.',
        visual: (
            <div className="relative flex h-full w-full items-end justify-center p-6 pb-8">
                <div
                    aria-hidden="true"
                    className="pointer-events-none absolute -top-6 left-1/2 h-44 w-44 -translate-x-1/2 rounded-full bg-[#8B5CF6]/30 blur-3xl"
                />

                <div className="relative w-full rounded-xl border border-white/15 bg-white/[0.08] p-5 shadow-lg backdrop-blur-md">
                    <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-slate-300">
                        Readiness score this week
                    </p>

                    <div className="mt-4 flex items-end justify-between gap-3">
                        <div>
                            <p className="text-3xl font-semibold leading-none tracking-tight text-white">
                                94%
                            </p>
                            <p className="mt-1.5 text-[11px] font-medium text-emerald-400">
                                +18% vs. last mock
                            </p>
                        </div>

                        <svg className="h-12 w-28 shrink-0" viewBox="0 0 112 48" fill="none" aria-hidden="true">
                            <defs>
                                <linearGradient id="how-score-fill" x1="0" y1="0" x2="0" y2="1">
                                    <stop offset="0%" stopColor="#8B5CF6" stopOpacity="0.35" />
                                    <stop offset="100%" stopColor="#8B5CF6" stopOpacity="0" />
                                </linearGradient>
                            </defs>
                            <path
                                d="M2 40C18 38 24 24 40 26C56 28 62 34 76 22C90 10 98 12 110 6V48H2V40Z"
                                fill="url(#how-score-fill)"
                            />
                            <path
                                d="M2 40C18 38 24 24 40 26C56 28 62 34 76 22C90 10 98 12 110 6"
                                stroke="#A78BFA"
                                strokeWidth="1.75"
                                strokeLinecap="round"
                            />
                        </svg>
                    </div>
                </div>
            </div>
        ),
    },
]

export default function HowItWorksSection() {
    return (
        <section id="how-it-works" className="scroll-mt-20 bg-[#F4F5F7] pt-4 pb-24 sm:pt-6 sm:pb-28 lg:pt-8 lg:pb-32">
            <div className="mx-auto max-w-7xl px-6 sm:px-8 lg:px-12">
                <h2 className="mx-auto max-w-3xl text-center text-3xl font-semibold leading-[1.15] tracking-tight text-slate-900 sm:text-4xl lg:text-5xl">
                    Simpler than you think,
                    <br />
                    ready in three quick steps
                </h2>

                <div className="mx-auto mt-14 grid max-w-6xl grid-cols-1 gap-8 sm:mt-16 md:grid-cols-3 lg:gap-10">
                    {steps.map((step) => (
                        <div key={step.number} className="flex flex-col">
                            <div className="relative aspect-[4/3.6] w-full overflow-hidden rounded-2xl border border-slate-800/80 bg-hero-bg shadow-sm">
                                <span className="absolute left-4 top-4 z-10 flex h-8 w-8 items-center justify-center rounded-full border border-white/15 bg-white/10 text-xs font-semibold text-white backdrop-blur-md">
                                    {step.number}
                                </span>
                                {step.visual}
                            </div>

                            <h3 className="mt-6 text-xl font-semibold tracking-tight text-slate-900 sm:text-2xl">
                                {step.title}
                            </h3>
                            <p className="mt-2.5 text-sm leading-relaxed text-slate-600 sm:text-base">
                                {step.description}
                            </p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    )
}
