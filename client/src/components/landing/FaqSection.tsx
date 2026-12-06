import { useState } from 'react'

interface FaqItem {
    q: string
    a: string
}

const faqs: FaqItem[] = [
    {
        q: 'How realistic are the AI mock interview questions?',
        a: 'Each session is generated from your target role, seniority, and resume. The AI asks technical, system design, and behavioral questions modeled on real interview rubrics, then follows up when an answer is vague or incomplete.',
    },
    {
        q: 'Is my resume and voice data kept private?',
        a: 'Yes. Your resume and recordings are tied to your account, encrypted in transit, and never sold or shared. You can permanently delete your account and all associated data at any time from the profile menu.',
    },
    {
        q: 'Which roles and tech stacks are supported?',
        a: 'Frontend, backend, fullstack, data, DevOps, system design, and engineering leadership are all supported. You can choose your stack during setup, or let the AI infer it from your resume.',
    },
    {
        q: 'Do I need special equipment?',
        a: 'Just a browser and a microphone. The interview runs entirely in your browser, and you can re-read the transcript and feedback afterward on any device.',
    },
]

export default function FaqSection() {
    const [openIndex, setOpenIndex] = useState<number | null>(0)

    const toggle = (index: number) => setOpenIndex(openIndex === index ? null : index)

    return (
        <section id="faq" className="scroll-mt-20 bg-[#F4F5F7] pt-6 pb-24 sm:pt-8 sm:pb-28 lg:pt-10 lg:pb-32">
            <div className="mx-auto max-w-7xl px-6 sm:px-8 lg:px-12">
                <div className="mx-auto max-w-3xl text-center">
                    <h2 className="text-3xl font-semibold leading-[1.12] tracking-tight text-slate-900 sm:text-4xl lg:text-5xl">
                        Everything to know
                        <br />
                        before your first mock
                    </h2>
                    <p className="mt-4 text-base leading-relaxed text-slate-600 sm:text-lg">
                        Clear answers on voice interviews, resume privacy, supported tracks, and
                        how your feedback is scored.
                    </p>
                </div>

                <div className="mx-auto mt-12 max-w-4xl space-y-4 sm:mt-14 ">
                    {faqs.map((faq, index) => {
                        const isOpen = openIndex === index

                        return (
                            <div
                                key={faq.q}
                                className={`overflow-hidden rounded-2xl border transition-all cursor-pointer! duration-200 ${isOpen
                                    ? 'border-primary/50 bg-white shadow-sm'
                                    : 'border-primary/10 bg-primary/5 hover:border-slate-300 hover:bg-white'
                                    }`}
                            >
                                <button
                                    type="button"
                                    onClick={() => toggle(index)}
                                    className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left sm:px-7 sm:py-6"
                                    aria-expanded={isOpen}
                                >
                                    <span className="text-base font-semibold tracking-tight text-slate-900 sm:text-lg">
                                        {faq.q}
                                    </span>
                                    <span
                                        className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full transition-all duration-200 ${isOpen
                                            ? 'rotate-45 bg-primary text-white'
                                            : 'bg-white text-slate-500 ring-1 ring-slate-200'
                                            }`}
                                    >
                                        <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 4v16m8-8H4" />
                                        </svg>
                                    </span>
                                </button>

                                {isOpen && (
                                    <div className="px-6 pb-6 text-sm leading-relaxed text-slate-600 sm:px-7 sm:text-base">
                                        {faq.a}
                                    </div>
                                )}
                            </div>
                        )
                    })}
                </div>

            </div>
        </section>
    )
}
