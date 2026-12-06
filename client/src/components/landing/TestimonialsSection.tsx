export default function TestimonialsSection() {
    return (
        <section
            id="testimonials"
            className="scroll-mt-20 bg-[#F4F5F7] pt-6 pb-24 sm:pt-8 sm:pb-28 lg:pt-10 lg:pb-32"
        >
            <div className="mx-auto max-w-7xl px-6 sm:px-8 lg:px-12">
                <div className="mx-auto max-w-2xl text-center">
                    <h2 className="text-3xl font-semibold leading-[1.12] tracking-tight text-slate-900 sm:text-4xl lg:text-5xl">
                        Your next offer, our priority
                    </h2>
                    <p className="mt-4 text-base leading-relaxed text-slate-600 sm:text-lg">
                        From resume prep to final round, every story reflects measurable progress
                        backed by real-time voice coaching.
                    </p>
                </div>

                <div className="mx-auto mt-14 grid max-w-7xl grid-cols-1 gap-6 sm:grid-cols-2 lg:mt-16 lg:grid-cols-4">
                    {/* Card 1: Editorial intro card */}
                    <div className="flex min-h-[26rem] flex-col justify-between rounded-2xl border border-slate-200/90 bg-white p-7 shadow-sm">
                        <div className="flex items-start justify-between">
                            <span className="text-xl font-semibold tracking-tight text-slate-900">
                                InterviewAI<span className="text-[#8B5CF6]">.</span>
                            </span>
                            <svg
                                className="h-4 w-4 text-[#8B5CF6]"
                                fill="none"
                                stroke="currentColor"
                                viewBox="0 0 24 24"
                                aria-hidden="true"
                            >
                                <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    strokeWidth="2"
                                    d="M7 17L17 7M9 7h8v8"
                                />
                            </svg>
                        </div>

                        <h3 className="text-3xl font-semibold leading-[1.12] tracking-tight text-slate-900">
                            Success
                            <br />
                            stories
                        </h3>

                        <p className="ml-auto max-w-[14rem] text-right text-xs leading-relaxed text-slate-500">
                            We can talk about readiness, but our engineers prove it with offers.
                        </p>
                    </div>

                    {/* Card 2: Dark card */}
                    <figure className="flex min-h-[26rem] flex-col justify-between rounded-2xl border border-slate-800/80 bg-hero-bg p-7 text-white shadow-sm">
                        <div>
                            <div className="flex gap-0.5 text-sm text-[#8B5CF6]" aria-label="5 out of 5 stars">
                                {'★★★★★'}
                            </div>
                            <blockquote className="mt-5 text-[15px] leading-relaxed text-slate-200">
                                “The real-time voice follow-ups forced me to explain my state choices
                                out loud. I passed all four rounds on my first try.”
                            </blockquote>
                        </div>

                        <div>
                            <div className="grid grid-cols-2 gap-4 pb-6">
                                <div>
                                    <p className="text-2xl font-semibold tracking-tight text-white">
                                        +34%
                                    </p>
                                    <p className="mt-1 text-xs text-slate-400">Score Improvement</p>
                                </div>
                                <div>
                                    <p className="text-2xl font-semibold tracking-tight text-white">
                                        4/4
                                    </p>
                                    <p className="mt-1 text-xs text-slate-400">Rounds Cleared</p>
                                </div>
                            </div>

                            <figcaption className="flex items-center gap-3 border-t border-white/10 pt-5">
                                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white/10 text-xs font-semibold text-white ring-1 ring-white/15">
                                    AR
                                </div>
                                <div>
                                    <p className="text-sm font-semibold text-white">Alex Rivera</p>
                                    <p className="text-xs text-slate-400">
                                        Senior Frontend · Stripe
                                    </p>
                                </div>
                            </figcaption>
                        </div>
                    </figure>

                    {/* Card 3: Accent gradient card (no background image) */}
                    <figure className="relative flex min-h-[26rem] flex-col justify-end overflow-hidden rounded-2xl bg-gradient-to-br from-indigo-600 via-[#7C3AED] to-[#8B5CF6] p-7 text-white shadow-sm">
                        <div
                            aria-hidden="true"
                            className="pointer-events-none absolute -right-12 -top-12 h-48 w-48 rounded-full bg-white/15 blur-3xl"
                        />
                        <div
                            aria-hidden="true"
                            className="pointer-events-none absolute -left-10 bottom-10 h-40 w-40 rounded-full bg-indigo-950/25 blur-3xl"
                        />

                        <div className="relative">
                            <div className="flex gap-0.5 text-sm text-white/90" aria-label="5 out of 5 stars">
                                {'★★★★★'}
                            </div>
                            <blockquote className="mt-4 text-base font-medium leading-relaxed text-white">
                                “Uploading my resume gave me questions on distributed systems that
                                came up almost word-for-word in my onsite interview.”
                            </blockquote>

                            <figcaption className="mt-6 flex items-center gap-3 border-t border-white/20 pt-5">
                                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white/15 text-xs font-semibold text-white ring-1 ring-white/25">
                                    SC
                                </div>
                                <div>
                                    <p className="text-sm font-semibold text-white">Sarah Chen</p>
                                    <p className="text-xs text-indigo-100">
                                        Backend Engineer · Datadog
                                    </p>
                                </div>
                            </figcaption>
                        </div>
                    </figure>

                    {/* Card 4: Light card */}
                    <figure className="flex min-h-[26rem] flex-col justify-between rounded-2xl border border-slate-200/90 bg-white p-7 text-slate-900 shadow-sm">
                        <div>
                            <div className="flex gap-0.5 text-sm text-indigo-600" aria-label="5 out of 5 stars">
                                {'★★★★★'}
                            </div>
                            <blockquote className="mt-5 text-[15px] leading-relaxed text-slate-700">
                                “The scorecards called out my filler words and missing edge cases.
                                That specificity is what made the difference for me.”
                            </blockquote>
                        </div>

                        <div>
                            <div className="grid grid-cols-2 gap-4 pb-6">
                                <div>
                                    <p className="text-2xl font-semibold tracking-tight text-slate-900">
                                        +41%
                                    </p>
                                    <p className="mt-1 text-xs text-slate-500">Clarity Score</p>
                                </div>
                                <div>
                                    <p className="text-2xl font-semibold tracking-tight text-slate-900">
                                        3x
                                    </p>
                                    <p className="mt-1 text-xs text-slate-500">Onsite Invites</p>
                                </div>
                            </div>

                            <figcaption className="flex items-center gap-3 border-t border-slate-200/80 pt-5">
                                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-indigo-50 text-xs font-semibold text-indigo-600 ring-1 ring-indigo-100">
                                    MV
                                </div>
                                <div>
                                    <p className="text-sm font-semibold text-slate-900">Marcus Vance</p>
                                    <p className="text-xs text-slate-500">
                                        Fullstack Dev · Vercel
                                    </p>
                                </div>
                            </figcaption>
                        </div>
                    </figure>
                </div>
            </div>
        </section>
    )
}
