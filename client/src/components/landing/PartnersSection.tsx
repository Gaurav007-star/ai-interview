import type { ReactNode } from 'react'

type Company = {
    name: string
    logo: ReactNode
}

const companies: Company[] = [
    {
        name: 'Google',
        logo: (
            <svg className="h-6 w-6 shrink-0 sm:h-7 sm:w-7" viewBox="0 0 24 24" aria-hidden="true">
                <path
                    fill="currentColor"
                    d="M21.35 11.1h-9.17v2.73h6.51c-.33 3.81-3.5 5.44-6.5 5.44C8.36 19.27 5 16.25 5 12c0-4.1 3.2-7.27 7.2-7.27 3.09 0 4.9 1.97 4.9 1.97L19 4.72S16.56 2 12.1 2C6.42 2 2.03 6.8 2.03 12c0 5.05 4.13 10 10.22 10 5.35 0 9.25-3.67 9.25-9.09 0-1.15-.15-1.81-.15-1.81Z"
                />
            </svg>
        ),
    },
    {
        name: 'Meta',
        logo: (
            <svg className="h-6 w-6 shrink-0 sm:h-7 sm:w-7" viewBox="0 0 24 24" aria-hidden="true">
                <path
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.1"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M18.177 8c-2.667 0-4.614 2.75-6.177 5-1.563-2.25-3.51-5-6.177-5C3.5 8 2 9.75 2 12.25 2 14.95 3.633 17 5.823 17c2.043 0 3.745-1.855 6.177-5 2.432 3.145 4.134 5 6.177 5C20.367 17 22 14.95 22 12.25 22 9.75 20.5 8 18.177 8Z"
                />
            </svg>
        ),
    },
    {
        name: 'Stripe',
        logo: (
            <svg className="h-6 w-6 shrink-0 sm:h-7 sm:w-7" viewBox="0 0 24 24" aria-hidden="true">
                <path
                    fill="currentColor"
                    d="M13.976 9.15c-2.172-.806-3.356-1.426-3.356-2.409 0-.831.683-1.305 1.901-1.305 2.227 0 4.515.858 6.09 1.631l.89-5.494C18.252.975 15.697 0 12.165 0 9.667 0 7.589.654 6.104 1.872 4.56 3.147 3.757 4.992 3.757 7.218c0 4.039 2.467 5.76 6.476 7.219 2.585.92 3.445 1.574 3.445 2.583 0 .98-.84 1.545-2.354 1.545-1.875 0-4.965-.921-6.99-2.109l-.9 5.555C5.175 22.99 8.385 24 11.714 24c2.641 0 4.843-.624 6.328-1.813 1.664-1.305 2.525-3.236 2.525-5.732 0-4.128-2.524-5.851-6.591-7.305Z"
                />
            </svg>
        ),
    },
    {
        name: 'Vercel',
        logo: (
            <svg className="h-6 w-6 shrink-0 sm:h-7 sm:w-7" viewBox="0 0 24 24" aria-hidden="true">
                <path fill="currentColor" d="M12 3.5 22 20.5H2L12 3.5Z" />
            </svg>
        ),
    },
    {
        name: 'Datadog',
        logo: (
            <svg className="h-6 w-6 shrink-0 sm:h-7 sm:w-7" viewBox="0 0 24 24" aria-hidden="true">
                <path
                    fill="currentColor"
                    d="M19.5 6.5 16 4l-2.5 2h-3L8 4 4.5 6.5 3 11l3 8 6 2 6-2 3-8-1.5-4.5Zm-10 6.5a1.25 1.25 0 1 1 0-2.5 1.25 1.25 0 0 1 0 2.5Zm5 0a1.25 1.25 0 1 1 0-2.5 1.25 1.25 0 0 1 0 2.5Zm-2.5 4.25-1.75-1.75h3.5L12 17.25Z"
                />
            </svg>
        ),
    },
    {
        name: 'Uber',
        logo: (
            <svg className="h-6 w-6 shrink-0 sm:h-7 sm:w-7" viewBox="0 0 24 24" aria-hidden="true">
                <rect
                    x="3"
                    y="3"
                    width="18"
                    height="18"
                    rx="4"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                />
                <path fill="currentColor" d="M9.5 9.5h5v5h-5z" />
                <path stroke="currentColor" strokeWidth="2" d="M3 12h6.5" />
            </svg>
        ),
    },
    {
        name: 'Shopify',
        logo: (
            <svg className="h-6 w-6 shrink-0 sm:h-7 sm:w-7" viewBox="0 0 24 24" aria-hidden="true">
                <path
                    fill="currentColor"
                    d="M17.8 6.8a.8.8 0 0 0-.77-.6h-1.63a3.4 3.4 0 0 0-6.8 0H6.97a.8.8 0 0 0-.77.6L4.2 19.6a.8.8 0 0 0 .79.92h14.02a.8.8 0 0 0 .79-.92L17.8 6.8ZM12 4.6a1.9 1.9 0 0 1 1.84 1.6h-3.68A1.9 1.9 0 0 1 12 4.6Zm.15 11.4c-1.45 0-2.55-.65-2.78-1.72l1.46-.36c.14.52.62.82 1.32.82.73 0 1.15-.3 1.15-.74 0-.42-.33-.63-1.26-.84-1.48-.33-2.34-.93-2.34-2.16 0-1.18.98-2.02 2.4-2.02 1.32 0 2.32.6 2.57 1.56l-1.42.38c-.15-.44-.54-.7-1.15-.7-.64 0-1.02.27-1.02.67 0 .41.32.6 1.21.8 1.52.35 2.4.96 2.4 2.2 0 1.29-1.03 2.11-2.54 2.11Z"
                />
            </svg>
        ),
    },
    {
        name: 'Airbnb',
        logo: (
            <svg className="h-6 w-6 shrink-0 sm:h-7 sm:w-7" viewBox="0 0 24 24" aria-hidden="true">
                <path
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.9"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M12 3.2c-1.5 0-2.7 1.55-4.35 4.95C5.9 11.75 4.5 14.3 4.5 16.3c0 2.55 2 4.5 4.35 4.5 1.35 0 2.35-.65 3.15-1.65.8 1 1.8 1.65 3.15 1.65 2.35 0 4.35-1.95 4.35-4.5 0-2-1.4-4.55-3.15-8.15C14.7 4.75 13.5 3.2 12 3.2Zm0 12.6c-.85 0-1.55-.65-1.55-1.5 0-.8.7-1.9 1.55-2.9.85 1 1.55 2.1 1.55 2.9 0 .85-.7 1.5-1.55 1.5Z"
                />
            </svg>
        ),
    },
]

export default function PartnersSection() {
    return (
        <section className="bg-[#F4F5F7] py-16 sm:py-20">
            <div className="mx-auto max-w-7xl px-4 sm:px-6">
                <h2 className="text-center text-3xl font-semibold tracking-tight text-slate-900 sm:text-4xl">
                    Trusted by 4,000+ companies
                </h2>

                <div className="mx-auto mt-12 max-w-6xl">
                    <div className="grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-slate-200/90 bg-slate-200/90 sm:grid-cols-4">
                        {companies.map((company) => (
                            <div
                                key={company.name}
                                className="group/logo flex h-28 items-center justify-center bg-[#F9FAFB] px-6 transition-colors duration-300 hover:bg-[#F1F2F6] sm:h-32"
                            >
                                <div className="flex items-center justify-center gap-3 text-slate-600 transition-colors duration-300 group-hover/logo:text-slate-900">
                                    {company.logo}
                                    <span className="text-xl font-semibold tracking-tight sm:text-2xl">
                                        {company.name}
                                    </span>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    )
}
