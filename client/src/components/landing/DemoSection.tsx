import { useState } from 'react'

type DemoRoleId = 'frontend' | 'system' | 'hr'

interface DemoData {
    role: string
    question: string
    candidateAnswer: string
    score: string
    clarity: number
    depth: number
    feedback: string
    tags: string[]
}

const demoQuestions: Record<DemoRoleId, DemoData> = {
    frontend: {
        role: 'Senior Frontend Engineer',
        question:
            'How do you prevent unnecessary re-renders in a large React dashboard with live data updates?',
        candidateAnswer:
            'I colocate state near the components that use it, separate high-frequency streams from static layout, and verify bottlenecks with the React Profiler before adding useMemo or useTransition.',
        score: '9.5',
        clarity: 94,
        depth: 91,
        feedback:
            'Strong practical framing. Leading with state colocation and profiling shows senior judgment — mention list virtualization for dense data tables to make it complete.',
        tags: ['React 19', 'Rendering', 'Architecture'],
    },
    system: {
        role: 'Staff Backend Engineer',
        question:
            'How would you design a distributed rate limiter handling 100k requests per second across regions?',
        candidateAnswer:
            'I would combine regional Redis token-bucket counters with local in-memory leases for sub-millisecond checks, falling back to bounded local limits if Redis latency spikes.',
        score: '9.8',
        clarity: 96,
        depth: 97,
        feedback:
            'Clear tradeoff analysis between strict global accuracy and tail latency. Great call on graceful degradation — briefly cover clock-skew tolerance across regions next.',
        tags: ['Distributed Systems', 'Redis', 'Reliability'],
    },
    hr: {
        role: 'Engineering Manager',
        question:
            'Tell me about a time you resolved a high-stakes architecture disagreement without slowing delivery.',
        candidateAnswer:
            'I turned the debate into a one-page RFC scoring both options on latency, migration risk, and maintenance cost, then led a 30-minute review that aligned the team on a phased rollout.',
        score: '9.2',
        clarity: 92,
        depth: 89,
        feedback:
            'Structured STAR response with objective decision criteria. Add a concrete post-launch metric — such as faster release cadence or fewer incidents — to anchor the outcome.',
        tags: ['Leadership', 'Decision Making', 'STAR Method'],
    },
}

const roleButtons: { id: DemoRoleId; label: string }[] = [
    { id: 'frontend', label: 'Frontend Engineer' },
    { id: 'system', label: 'System Design' },
    { id: 'hr', label: 'Engineering Leadership' },
]

const waveform = [40, 75, 30, 90, 60, 100, 45, 80, 60, 30, 95, 70, 40, 85, 55, 92, 42, 78]

export default function DemoSection() {
    const [selectedRole, setSelectedRole] = useState<DemoRoleId>('frontend')
    const demo = demoQuestions[selectedRole]

    return (
        <section id="demo" className="scroll-mt-20 bg-[#F4F5F7] pt-6 pb-24 text-slate-900 sm:pt-8 sm:pb-28 lg:pt-10 lg:pb-32">
            <div className="mx-auto max-w-7xl px-6 sm:px-8 lg:px-12">
                <div className="mx-auto max-w-3xl text-center">
                    <h2 className="text-3xl font-semibold leading-[1.15] tracking-tight text-slate-900 sm:text-4xl lg:text-5xl">
                        See how every answer gets scored
                    </h2>
                    <p className="mt-4 text-base leading-relaxed text-slate-600 sm:text-lg">
                        Switch tracks to inspect a real prompt, voice transcript, and hiring-grade
                        rubric breakdown.
                    </p>
                </div>

                {/* SaaS segmented track selector */}
                <div className="mt-10 flex justify-center sm:mt-12">
                    <div className="inline-flex flex-wrap justify-center gap-1.5 rounded-2xl border border-slate-200/90 bg-white p-1.5 shadow-sm">
                        {roleButtons.map((role) => (
                            <button
                                key={role.id}
                                type="button"
                                onClick={() => setSelectedRole(role.id)}
                                className={`rounded-xl px-5 py-2.5 text-sm font-semibold transition-all ${selectedRole === role.id
                                    ? 'bg-primary text-white shadow-sm shadow-indigo-600/20'
                                    : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
                                    }`}
                            >
                                {role.label}
                            </button>
                        ))}
                    </div>
                </div>

                {/* SaaS product workspace frame */}
                <div className="mx-auto mt-8 max-w-5xl overflow-hidden rounded-2xl border border-slate-200/90 bg-white shadow-xl shadow-slate-900/[0.05]">
                    {/* Window chrome */}
                    <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200/80 bg-[#F9FAFB] px-6 py-4">
                        <div className="flex items-center gap-3">
                            <div className="flex items-center gap-1.5" aria-hidden="true">
                                <span className="h-2.5 w-2.5 rounded-full bg-slate-300" />
                                <span className="h-2.5 w-2.5 rounded-full bg-slate-300" />
                                <span className="h-2.5 w-2.5 rounded-full bg-slate-300" />
                            </div>
                            <span className="text-xs font-medium text-slate-500">
                                InterviewAI Studio <span className="text-slate-300">/</span> Live Evaluation
                            </span>
                        </div>
                        <span className="inline-flex items-center gap-2 rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1 text-xs font-medium text-emerald-700">
                            <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                            Scorecard ready
                        </span>
                    </div>

                    <div className="space-y-5 bg-white p-6 sm:p-8">
                        {/* Header */}
                        <div className="flex flex-wrap items-start justify-between gap-4 border-b border-slate-200/80 pb-6">
                            <div>
                                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-indigo-600">
                                    Interview track
                                </p>
                                <h3 className="mt-1.5 text-xl font-semibold tracking-tight text-slate-900 sm:text-2xl">
                                    {demo.role}
                                </h3>
                            </div>
                            <div className="flex flex-wrap gap-2">
                                {demo.tags.map((tag) => (
                                    <span
                                        key={tag}
                                        className="rounded-full border border-slate-200 bg-[#F9FAFB] px-3.5 py-1 text-xs font-medium text-slate-600"
                                    >
                                        {tag}
                                    </span>
                                ))}
                            </div>
                        </div>

                        {/* Question */}
                        <div className="rounded-2xl border border-slate-200/80 bg-[#F9FAFB] p-5 sm:p-6">
                            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-indigo-600">
                                AI Interviewer Prompt
                            </p>
                            <p className="mt-2.5 text-base font-medium leading-relaxed text-slate-900 sm:text-lg">
                                {demo.question}
                            </p>
                        </div>

                        {/* Recording strip */}
                        <div className="flex flex-col items-start justify-between gap-4 rounded-2xl border border-indigo-200/80 bg-indigo-50/70 p-4 sm:flex-row sm:items-center sm:px-5">
                            <div className="flex items-center gap-3.5">
                                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-primary text-white shadow-sm shadow-primary/25">
                                    <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24">
                                        <path d="M12 14a3 3 0 003-3V5a3 3 0 00-6 0v6a3 3 0 003 3zm5-3a5 5 0 01-10 0H5a7 7 0 006 6.92V21h2v-3.08A7 7 0 0019 11h-2z" />
                                    </svg>
                                </div>
                                <div>
                                    <p className="text-sm font-semibold text-slate-900">Voice response captured</p>
                                    <p className="text-xs text-slate-500">0:45 duration · 142 words / min</p>
                                </div>
                            </div>
                            <div className="flex h-10 w-full items-center gap-[3px] rounded-xl border border-indigo-100 bg-white px-3 sm:w-56">
                                {waveform.map((height, index) => (
                                    <span
                                        key={index}
                                        className="w-full animate-pulse rounded-full bg-gradient-to-t from-indigo-500 to-[#8B5CF6]"
                                        style={{
                                            height: `${height}%`,
                                            animationDelay: `${index * 90}ms`,
                                            animationDuration: '1.4s',
                                        }}
                                    />
                                ))}
                            </div>
                        </div>

                        {/* Transcript + score */}
                        <div className="grid grid-cols-1 gap-5 md:grid-cols-12">
                            <div className="md:col-span-8">
                                <div className="h-full rounded-2xl border border-slate-200/80 bg-[#F9FAFB] p-5 sm:p-6">
                                    <p className="text-xs font-semibold uppercase tracking-[0.18em] text-slate-500">
                                        Candidate transcript
                                    </p>
                                    <p className="mt-3 text-sm italic leading-relaxed text-slate-700 sm:text-base">
                                        “{demo.candidateAnswer}”
                                    </p>
                                </div>
                            </div>

                            <div className="md:col-span-4">
                                <div className="h-full rounded-2xl border border-slate-200/80 bg-[#F9FAFB] p-5 sm:p-6">
                                    <p className="text-xs font-semibold uppercase tracking-[0.18em] text-slate-500">
                                        Overall score
                                    </p>
                                    <p className="mt-1.5 text-4xl font-semibold tracking-tight text-slate-900">
                                        {demo.score}
                                        <span className="text-base font-semibold text-slate-400">/10</span>
                                    </p>

                                    <div className="mt-5 space-y-3.5">
                                        {[
                                            { label: 'Clarity', value: demo.clarity },
                                            { label: 'Technical depth', value: demo.depth },
                                        ].map((metric) => (
                                            <div key={metric.label}>
                                                <div className="flex items-center justify-between text-xs text-slate-500">
                                                    <span>{metric.label}</span>
                                                    <span className="font-semibold text-slate-800">{metric.value}%</span>
                                                </div>
                                                <div className="mt-1.5 h-1.5 overflow-hidden rounded-full bg-slate-200/80">
                                                    <div
                                                        className="h-full rounded-full bg-gradient-to-r from-indigo-500 to-[#8B5CF6]"
                                                        style={{ width: `${metric.value}%` }}
                                                    />
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Feedback */}
                        <div className="rounded-2xl border border-emerald-200/80 bg-emerald-50/60 p-5 sm:p-6">
                            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-emerald-700">
                                Actionable feedback
                            </p>
                            <p className="mt-2.5 text-sm leading-relaxed text-slate-700 sm:text-base">
                                {demo.feedback}
                            </p>
                        </div>
                    </div>
                </div>

                <p className="mt-6 text-center text-sm text-slate-500">
                    Sample evaluation. Real sessions adapt live to your resume and target role.
                </p>
            </div>
        </section>
    )
}
