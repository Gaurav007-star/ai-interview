import { Link } from 'react-router-dom'

const productLinks = [
    { label: 'Features', href: '#features' },
    { label: 'How it works', href: '#how-it-works' },
    { label: 'Live demo', href: '#demo' },
]

const resourceLinks = [
    { label: 'Success stories', href: '#testimonials' },
    { label: 'FAQ', href: '#faq' },
    { label: 'Contact support', href: 'mailto:hello@interviewai.app' },
]

export default function LandingFooter() {
    return (
        <footer className="bg-hero-bg text-slate-400">
            <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 sm:py-[15vh]">
                <div className="flex flex-col gap-12 lg:flex-row lg:items-start lg:justify-between">
                    {/* Brand */}
                    <div className="max-w-md">
                        <Link to="/" className="inline-flex items-center gap-2.5">
                            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-tr from-primary-400 via-primary-500 to-primary-600 text-white shadow-lg shadow-primary-500/30">
                                <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        strokeWidth="2"
                                        d="M12 18.75a6 6 0 006-6v-1.5m-6 7.5a6 6 0 01-6-6v-1.5m6 7.5v3.75m-3.75 0h7.5M12 15.75a3 3 0 01-3-3V4.5a3 3 0 116 0v8.25a3 3 0 01-3 3z"
                                    />
                                </svg>
                            </div>
                            <span className="text-2xl font-semibold tracking-tight text-white">
                                Interview<span className="text-primary-400">AI</span>
                            </span>
                        </Link>

                        <p className="mt-5 text-base leading-relaxed text-slate-400 max-w-[350px]">
                            AI-powered mock interviews and scorecards for software engineers who want
                            to walk into the real thing already prepared.
                        </p>

                    </div>

                    <div className="grid grid-cols-2 gap-10 sm:grid-cols-3 sm:gap-12 lg:gap-16">
                        {/* Product */}
                        <div>
                            <h3 className="text-sm font-semibold uppercase tracking-wider text-white">Product</h3>
                            <ul className="mt-5 space-y-1 text-base">
                                {productLinks.map((link) => (
                                    <li key={link.label}>
                                        <a href={link.href} className="transition-colors hover:text-white">
                                            {link.label}
                                        </a>
                                    </li>
                                ))}
                            </ul>
                        </div>

                        {/* Resources */}
                        <div>
                            <h3 className="text-sm font-semibold uppercase tracking-wider text-white">Resources</h3>
                            <ul className="mt-5 space-y-1 text-base">
                                {resourceLinks.map((link) => (
                                    <li key={link.label}>
                                        <a href={link.href} className="transition-colors hover:text-white">
                                            {link.label}
                                        </a>
                                    </li>
                                ))}
                            </ul>
                        </div>

                        {/* Account */}
                        <div>
                            <h3 className="text-sm font-semibold uppercase tracking-wider text-white">Account</h3>
                            <ul className="mt-5 space-y-1 text-base">
                                <li>
                                    <Link to="/login" className="transition-colors hover:text-white">
                                        Sign in
                                    </Link>
                                </li>
                                <li>
                                    <Link to="/register" className="transition-colors hover:text-white">
                                        Create account
                                    </Link>
                                </li>
                                <li>
                                    <Link to="/dashboard" className="transition-colors hover:text-white">
                                        Dashboard
                                    </Link>
                                </li>
                            </ul>
                        </div>
                    </div>
                </div>

                {/* Bottom bar */}
                <div className="mt-24 flex flex-col items-center justify-between gap-6 border-t border-white/10 pt-8 sm:flex-row">
                    <p className="text-sm text-slate-500">
                        © {new Date().getFullYear()} InterviewAI. All rights reserved.
                    </p>

                    <div className="flex items-center gap-6 text-sm text-slate-500">
                        <a href="#" className="transition-colors hover:text-white">
                            Privacy
                        </a>
                        <a href="#" className="transition-colors hover:text-white">
                            Terms
                        </a>
                        <a href="mailto:hello@interviewai.app" className="transition-colors hover:text-white">
                            Contact
                        </a>
                    </div>
                </div>
            </div>
        </footer>
    )
}
