interface AuthLogoProps {
    tone?: 'light' | 'dark'
}

/**
 * Brand mark used across the auth screens.
 * `tone="dark"` is for dark backgrounds, `tone="light"` for white backgrounds.
 */
export default function AuthLogo({ tone = 'light' }: AuthLogoProps) {
    const isDark = tone === 'dark'

    return (
        <span className="inline-flex items-center gap-2.5">
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-tr from-primary-400 via-primary-500 to-primary-600 text-white shadow-lg shadow-primary-500/30">
                <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                    <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth="2"
                        d="M12 18.75a6 6 0 006-6v-1.5m-6 7.5a6 6 0 01-6-6v-1.5m6 7.5v3.75m-3.75 0h7.5M12 15.75a3 3 0 01-3-3V4.5a3 3 0 116 0v8.25a3 3 0 01-3 3z"
                    />
                </svg>
            </span>
            <span className={`text-xl font-semibold tracking-tight ${isDark ? 'text-white' : 'text-slate-900'}`}>
                Interview<span className={isDark ? 'text-primary-300' : 'text-primary-600'}>AI</span>
            </span>
        </span>
    )
}
