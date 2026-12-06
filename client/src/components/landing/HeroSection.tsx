import { Link } from 'react-router-dom'
import { useAuthStore } from '@/store/authStore'
import heroProduct from '@/assets/hero-product.png'

const trustAvatars = [
    {
        name: 'Engineer 1',
        src: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=64&h=64&fit=crop&crop=face&auto=format&q=70',
    },
    {
        name: 'Engineer 2',
        src: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=64&h=64&fit=crop&crop=face&auto=format&q=70',
    },
    {
        name: 'Engineer 3',
        src: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=64&h=64&fit=crop&crop=face&auto=format&q=70',
    },
    {
        name: 'Engineer 4',
        src: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=64&h=64&fit=crop&crop=face&auto=format&q=70',
    },
]

export default function HeroSection() {
    const token = useAuthStore((s) => s.token);

    return (
        <section className="relative overflow-hidden bg-hero-bg pt-16 sm:pt-20 lg:pt-24">
            <div className="relative mx-auto flex max-w-7xl flex-col items-center gap-14 px-4 pb-20 sm:px-6 lg:gap-16 lg:pb-28">
                {/* Copy */}
                <div className="flex max-w-3xl flex-col items-center text-center">
                    <div className="animate-fade-up inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3.5 py-1.5 text-xs font-semibold text-slate-200 backdrop-blur">
                        <span className="relative flex h-2 w-2">
                            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                            <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
                        </span>
                        AI voice interviews · Instant scorecards
                    </div>

                    <h1 className="animate-fade-up animate-fade-up-1 mt-6 text-4xl font-medium leading-[1.06] tracking-tight text-white sm:text-5xl lg:text-6xl">
                        Practice the interview{' '}
                        <span className="font-display sm:text-5xl! lg:text-7xl! italic bg-gradient-to-r from-white to-primary bg-clip-text text-transparent">
                            before it counts.
                        </span>
                    </h1>

                    <p className="animate-fade-up animate-fade-up-2 mx-auto mt-6 max-w-2xl text-base leading-relaxed text-slate-400 sm:text-lg">
                        Realistic voice mock interviews, questions generated from your resume, and
                        hiring-manager-grade feedback in seconds — so you walk into the real call
                        already knowing what to fix.
                    </p>

                    <div className="animate-fade-up animate-fade-up-3 mt-9 flex w-full flex-col items-center justify-center gap-3 sm:w-auto sm:flex-row">
                        {token ? (
                            <Link
                                to="/dashboard"
                                className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-primary-500 px-7 py-3.5 text-sm font-semibold text-white shadow-xl shadow-primary-500/30 transition-all hover:bg-primary-400 hover:shadow-primary-500/40 active:scale-[0.98] sm:w-auto"
                            >
                                Open your dashboard
                                <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 7l5 5m0 0l-5 5m5-5H6" />
                                </svg>
                            </Link>
                        ) : (
                            <Link
                                to="/register"
                                className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-primary-500 px-7 py-3.5 text-sm font-semibold text-white shadow-xl shadow-primary-500/30 transition-all hover:bg-primary-400 hover:shadow-primary-500/40 active:scale-[0.98] sm:w-auto"
                            >
                                Start your first mock — free
                                <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 7l5 5m0 0l-5 5m5-5H6" />
                                </svg>
                            </Link>
                        )}

                        <a
                            href="#demo"
                            className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-white/15 bg-white/5 px-7 py-3.5 text-sm font-semibold text-slate-100 backdrop-blur transition-all hover:border-white/25 hover:bg-white/10 active:scale-[0.98] sm:w-auto"
                        >
                            <svg className="h-4 w-4 text-primary-300" fill="currentColor" viewBox="0 0 24 24">
                                <path d="M8 5v14l11-7z" />
                            </svg>
                            live evaluation
                        </a>
                    </div>

                    <div className="animate-fade-up animate-fade-up-4 mt-8 flex flex-wrap items-center justify-center gap-x-6 gap-y-3 text-sm text-slate-400">
                        <div className="flex items-center gap-3">
                            <div className="flex -space-x-2.5">
                                {trustAvatars.map((avatar) => (
                                    <img
                                        key={avatar.src}
                                        src={avatar.src}
                                        alt={avatar.name}
                                        className="h-8 w-8 rounded-full object-cover ring-2 ring-slate-950"
                                        loading="lazy"
                                        decoding="async"
                                    />
                                ))}
                            </div>
                            <span>
                                <span className="font-semibold text-white">12,000+</span> engineers practicing
                            </span>
                        </div>
                        <div className="flex items-center gap-2">
                            <div className="flex text-amber-400">{'★'.repeat(5)}</div>
                            <span>
                                <span className="font-semibold text-white">4.9</span> average rating
                            </span>
                        </div>
                    </div>
                </div>

                {/* Product preview */}
                <div className="relative mx-auto w-full max-w-4xl lg:max-w-5xl">
                    <div className="overflow-hidden rounded-2xl shadow-2xl shadow-black/50">
                        <img
                            src={heroProduct}
                            alt="InterviewAI live mock interview with real-time scoring and feedback"
                            className="h-auto w-full object-cover opacity-70"
                            loading="eager"
                            decoding="async"
                        />
                    </div>
                </div>
            </div>
        </section>
    )
}
