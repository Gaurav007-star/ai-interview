interface PasswordStrengthProps {
    password: string
}

interface StrengthResult {
    score: number
    label: string
    barClassName: string
    textClassName: string
}

function getStrength(password: string): StrengthResult {
    const checks = [
        password.length >= 8,
        /[a-z]/.test(password) && /[A-Z]/.test(password),
        /\d/.test(password),
        /[^A-Za-z0-9]/.test(password),
    ]
    const score = checks.filter(Boolean).length

    if (score <= 1) {
        return { score, label: 'Weak password', barClassName: 'bg-red-500', textClassName: 'text-red-600' }
    }
    if (score === 2) {
        return { score, label: 'Fair password', barClassName: 'bg-amber-500', textClassName: 'text-amber-600' }
    }
    if (score === 3) {
        return { score, label: 'Good password', barClassName: 'bg-primary-500', textClassName: 'text-primary-600' }
    }
    return { score, label: 'Strong password', barClassName: 'bg-emerald-500', textClassName: 'text-emerald-600' }
}

/**
 * Four-segment meter that reacts as the user types a new password.
 * It stays hidden until there is something to measure.
 */
export default function PasswordStrength({ password }: PasswordStrengthProps) {
    if (!password) {
        return null
    }

    const { score, label, barClassName, textClassName } = getStrength(password)

    return (
        <div className="mt-2 space-y-1.5">
            <div className="flex items-center gap-1.5" aria-hidden="true">
                {[1, 2, 3, 4].map((segment) => (
                    <span
                        key={segment}
                        className={`h-1 flex-1 rounded-full transition-colors duration-300 ${
                            segment <= score ? barClassName : 'bg-slate-200'
                        }`}
                    />
                ))}
            </div>
            <p className={`text-xs font-medium ${textClassName}`} aria-live="polite">
                {label}
            </p>
        </div>
    )
}
