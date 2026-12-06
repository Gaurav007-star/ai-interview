const scorecardRows = [
    [
        { width: '10%', tone: 'bg-slate-200/70' },
        { width: '6%', tone: 'bg-indigo-950' },
        { width: '16%', tone: 'bg-slate-200/70' },
        { width: '8%', tone: 'bg-indigo-950' },
        { width: '12%', tone: 'bg-indigo-400' },
        { width: '28%', tone: 'bg-slate-200/70' },
        { width: '5%', tone: 'bg-indigo-950' },
        { width: '15%', tone: 'bg-slate-200/70' },
    ],
    [
        { width: '22%', tone: 'bg-slate-200/70' },
        { width: '10%', tone: 'bg-indigo-400' },
        { width: '18%', tone: 'bg-slate-200/70' },
        { width: '11%', tone: 'bg-indigo-950' },
        { width: '8%', tone: 'bg-indigo-300' },
        { width: '31%', tone: 'bg-slate-200/70' },
    ],
    [
        { width: '8%', tone: 'bg-indigo-500' },
        { width: '10%', tone: 'bg-slate-200/70' },
        { width: '18%', tone: 'bg-[#8B5CF6]' },
        { width: '12%', tone: 'bg-slate-200/70' },
        { width: '16%', tone: 'bg-indigo-500' },
        { width: '12%', tone: 'bg-slate-200/70' },
        { width: '14%', tone: 'bg-[#8B5CF6]' },
        { width: '10%', tone: 'bg-slate-200/70' },
    ],
    [
        { width: '6%', tone: 'bg-indigo-950' },
        { width: '18%', tone: 'bg-slate-200/70' },
        { width: '14%', tone: 'bg-indigo-950' },
        { width: '9%', tone: 'bg-indigo-400' },
        { width: '15%', tone: 'bg-slate-200/70' },
        { width: '7%', tone: 'bg-indigo-950' },
        { width: '12%', tone: 'bg-indigo-950' },
        { width: '19%', tone: 'bg-slate-200/70' },
    ],
]

const resumeTicks = Array.from({ length: 14 })

export default function FeaturesSection() {
    return (
        <section id="features" className="scroll-mt-20 bg-[#F4F5F7] pt-8 pb-24 sm:pt-10 sm:pb-28 lg:pt-12 lg:pb-32">
            <div className="mx-auto max-w-7xl px-6 sm:px-8 lg:px-12">
                <h2 className="mx-auto max-w-3xl text-center text-3xl font-semibold leading-[1.12] tracking-tight text-slate-900 sm:text-4xl lg:text-5xl">
                    Five features.
                    <br />
                    One place to prepare.
                </h2>

                <div className="mx-auto mt-14 grid max-w-6xl grid-cols-1 gap-6 sm:mt-16 md:grid-cols-2 lg:grid-cols-3 lg:grid-rows-2 lg:gap-7">
                    {/* Top-Left: Voice-first interviews */}
                    <div className="flex flex-col justify-between rounded-2xl border border-slate-200/90 bg-[#F9FAFB] p-7 transition-colors duration-300 hover:bg-white sm:p-8 lg:col-start-1 lg:row-start-1">
                        <div>
                            <div className="text-indigo-600">
                                <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        strokeWidth="1.75"
                                        d="M3 12h3l2.5-6 4 12 2.5-6h6"
                                    />
                                </svg>
                            </div>
                            <h3 className="mt-5 text-xl font-semibold tracking-tight text-slate-900 sm:text-2xl">
                                Voice-first interviews
                            </h3>
                            <p className="mt-2.5 text-sm leading-relaxed text-slate-600 sm:text-base">
                                Speak naturally while the AI probes vague points in real time.
                            </p>
                        </div>

                        <div className="mt-10 flex items-end justify-between gap-4">
                            <div className="flex items-baseline gap-1.5">
                                <span className="text-3xl font-semibold leading-none tracking-tight text-slate-900 sm:text-4xl">
                                    142
                                </span>
                                <span className="text-xs font-medium uppercase tracking-wider text-slate-500">
                                    wpm
                                </span>
                            </div>

                            <svg className="h-10 w-36 shrink-0" viewBox="0 0 144 40" fill="none" aria-hidden="true">
                                <defs>
                                    <linearGradient id="voice-wave-fade" x1="0" y1="0" x2="0" y2="1">
                                        <stop offset="0%" stopColor="#6366F1" stopOpacity="0.22" />
                                        <stop offset="100%" stopColor="#6366F1" stopOpacity="0" />
                                    </linearGradient>
                                </defs>
                                <path
                                    d="M2 22h24l8-7 7 15 8-22 7 24 7-10h16l7-8 7 14 7-18 8 20 6-10h28"
                                    stroke="#6366F1"
                                    strokeWidth="1.6"
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                />
                                <path
                                    d="M2 22h24l8-7 7 15 8-22 7 24 7-10h16l7-8 7 14 7-18 8 20 6-10h28V40H2V22Z"
                                    fill="url(#voice-wave-fade)"
                                />
                            </svg>
                        </div>
                    </div>

                    {/* Bottom-Left: Progress you can see */}
                    <div className="flex flex-col justify-between rounded-2xl border border-slate-200/90 bg-[#F9FAFB] p-7 transition-colors duration-300 hover:bg-white sm:p-8 lg:col-start-1 lg:row-start-2">
                        <div>
                            <div className="text-indigo-600">
                                <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        strokeWidth="1.75"
                                        d="M3 17l6-6 4 4 8-8m0 0h-5m5 0v5"
                                    />
                                </svg>
                            </div>
                            <h3 className="mt-5 text-xl font-semibold tracking-tight text-slate-900 sm:text-2xl">
                                Progress you can see
                            </h3>
                            <p className="mt-2.5 text-sm leading-relaxed text-slate-600 sm:text-base">
                                Track scores over sessions and spot weak areas before the real call.
                            </p>
                        </div>

                        <div className="mt-10 flex items-end justify-between gap-4">
                            <div className="flex items-baseline gap-1.5">
                                <span className="text-3xl font-semibold leading-none tracking-tight text-slate-900 sm:text-4xl">
                                    +28
                                </span>
                                <span className="text-xs font-medium uppercase tracking-wider text-slate-500">
                                    pct
                                </span>
                            </div>

                            <svg className="h-11 w-36 shrink-0" viewBox="0 0 144 44" fill="none" aria-hidden="true">
                                <defs>
                                    <linearGradient id="progress-area-fade" x1="0" y1="0" x2="0" y2="1">
                                        <stop offset="0%" stopColor="#8B5CF6" stopOpacity="0.24" />
                                        <stop offset="100%" stopColor="#8B5CF6" stopOpacity="0" />
                                    </linearGradient>
                                </defs>
                                <path
                                    d="M2 34L24 14L40 24L58 19L74 28L94 20L108 16L116 22L130 12L142 20"
                                    stroke="#8B5CF6"
                                    strokeWidth="1.7"
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                />
                                <path
                                    d="M2 34L24 14L40 24L58 19L74 28L94 20L108 16L116 22L130 12L142 20V44H2V34Z"
                                    fill="url(#progress-area-fade)"
                                />
                                <circle cx="130" cy="12" r="3" fill="#6366F1" />
                            </svg>
                        </div>
                    </div>

                    {/* Center Tall: Scorecards in seconds */}
                    <div className="flex flex-col justify-between rounded-2xl border border-slate-200/90 bg-[#F9FAFB] p-7 transition-colors duration-300 hover:bg-white sm:p-8 md:col-span-2 lg:col-span-1 lg:col-start-2 lg:row-span-2 lg:row-start-1">
                        <div>
                            <div className="text-indigo-600">
                                <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        strokeWidth="1.75"
                                        d="M9 17v-2m3 2v-4m3 4v-6m2 10H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
                                    />
                                </svg>
                            </div>
                            <h3 className="mt-5 text-xl font-semibold tracking-tight text-slate-900 sm:text-2xl">
                                Scorecards in seconds
                            </h3>
                            <p className="mt-2.5 text-sm leading-relaxed text-slate-600 sm:text-base">
                                Measured across depth, structure, and clarity — with model answers and concrete next steps.
                            </p>
                        </div>

                        <div className="my-10 space-y-5">
                            {scorecardRows.map((row, rowIndex) => (
                                <div key={rowIndex} className="flex h-3.5 w-full overflow-hidden rounded-sm">
                                    {row.map((segment, segIndex) => (
                                        <span
                                            key={segIndex}
                                            className={`h-full border-r border-[#F9FAFB]/70 last:border-r-0 ${segment.tone}`}
                                            style={{ width: segment.width }}
                                        />
                                    ))}
                                </div>
                            ))}
                        </div>

                        <div className="border-t border-slate-200/80 pt-6">
                            <div className="flex items-baseline gap-4">
                                <div className="flex items-baseline gap-1.5">
                                    <span className="text-3xl font-semibold leading-none tracking-tight text-slate-900 sm:text-4xl">
                                        94
                                    </span>
                                    <span className="text-xs font-medium uppercase tracking-wider text-slate-500">
                                        pts
                                    </span>
                                </div>
                                <div className="flex items-baseline gap-1.5">
                                    <span className="text-3xl font-semibold leading-none tracking-tight text-slate-900 sm:text-4xl">
                                        18
                                    </span>
                                    <span className="text-xs font-medium uppercase tracking-wider text-slate-500">
                                        sec
                                    </span>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Top-Right: Resume-aware questions */}
                    <div className="flex flex-col justify-between rounded-2xl border border-slate-200/90 bg-[#F9FAFB] p-7 transition-colors duration-300 hover:bg-white sm:p-8 lg:col-start-3 lg:row-start-1">
                        <div>
                            <div className="text-indigo-600">
                                <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        strokeWidth="1.75"
                                        d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
                                    />
                                </svg>
                            </div>
                            <h3 className="mt-5 text-xl font-semibold tracking-tight text-slate-900 sm:text-2xl">
                                Resume-aware questions
                            </h3>
                            <p className="mt-2.5 text-sm leading-relaxed text-slate-600 sm:text-base">
                                Built directly around your projects, stack, and seniority level.
                            </p>
                        </div>

                        <div className="mt-10 flex items-center justify-between gap-4">
                            <div className="flex flex-1 items-center gap-2">
                                <div className="h-3.5 w-20 rounded-full bg-gradient-to-r from-indigo-500 to-[#8B5CF6] p-0.5 shadow-sm">
                                    <div className="h-full w-full rounded-full bg-white/30" />
                                </div>
                                <div className="flex flex-1 items-center gap-1">
                                    {resumeTicks.map((_, index) => (
                                        <span
                                            key={index}
                                            className="h-3 flex-1 rounded-[2px] bg-slate-200/80"
                                        />
                                    ))}
                                </div>
                            </div>

                            <div className="flex shrink-0 items-baseline gap-1">
                                <span className="text-3xl font-semibold leading-none tracking-tight text-slate-900 sm:text-4xl">
                                    98
                                </span>
                                <span className="text-xs font-medium uppercase tracking-wider text-slate-500">
                                    %
                                </span>
                            </div>
                        </div>
                    </div>

                    {/* Bottom-Right: Role-specific tracks */}
                    <div className="flex flex-col justify-between rounded-2xl border border-slate-200/90 bg-[#F9FAFB] p-7 transition-colors duration-300 hover:bg-white sm:p-8 lg:col-start-3 lg:row-start-2">
                        <div>
                            <div className="text-indigo-600">
                                <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        strokeWidth="1.75"
                                        d="M17 20h5v-2a4 4 0 00-3-3.87M9 20H4v-2a4 4 0 013-3.87m6-1.13a4 4 0 10-4-4 4 4 0 004 4zm6-4a3 3 0 11-6 0 3 3 0 016 0z"
                                    />
                                </svg>
                            </div>
                            <h3 className="mt-5 text-xl font-semibold tracking-tight text-slate-900 sm:text-2xl">
                                Role-specific tracks
                            </h3>
                            <p className="mt-2.5 text-sm leading-relaxed text-slate-600 sm:text-base">
                                Configure frontend, backend, system design, or leadership rounds.
                            </p>
                        </div>

                        <div className="mt-10 flex items-end justify-between gap-4">
                            <svg className="h-14 w-36 shrink-0" viewBox="0 0 144 56" fill="none" aria-hidden="true">
                                <defs>
                                    <linearGradient id="track-arc-fill" x1="0" y1="0" x2="0" y2="1">
                                        <stop offset="0%" stopColor="#6366F1" stopOpacity="0.2" />
                                        <stop offset="100%" stopColor="#6366F1" stopOpacity="0" />
                                    </linearGradient>
                                </defs>
                                <path
                                    d="M12 52C26 24 56 14 72 14C88 14 118 24 132 52Z"
                                    fill="url(#track-arc-fill)"
                                />
                                <path
                                    d="M12 52C26 24 56 14 72 14"
                                    stroke="#6366F1"
                                    strokeWidth="1.75"
                                    strokeLinecap="round"
                                />
                                <line x1="72" y1="14" x2="72" y2="52" stroke="#CBD5E1" strokeWidth="1" strokeDasharray="2 2" />
                                <rect x="57" y="5" width="30" height="16" rx="8" fill="#EEF2FF" stroke="#C7D2FE" />
                                <text
                                    x="72"
                                    y="16"
                                    textAnchor="middle"
                                    fill="#4F46E5"
                                    fontSize="9"
                                    fontWeight="600"
                                >
                                    PRO
                                </text>
                            </svg>

                            <div className="flex shrink-0 items-baseline gap-1.5">
                                <span className="text-3xl font-semibold leading-none tracking-tight text-slate-900 sm:text-4xl">
                                    120
                                </span>
                                <span className="text-xs font-medium uppercase tracking-wider text-slate-500">
                                    roles
                                </span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}
