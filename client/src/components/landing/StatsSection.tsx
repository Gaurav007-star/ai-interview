import { useEffect, useMemo, useRef } from 'react'
import {
    animate,
    motion,
    useInView,
    useMotionValue,
    useReducedMotion,
    useTransform,
} from 'motion/react'

type Stat = {
    value: number
    decimals?: number
    prefix?: string
    suffix?: string
    label: string
}

const stats: Stat[] = [
    { value: 50000, suffix: '+', label: 'Mock interviews completed' },
    { value: 94, suffix: '%', label: 'Report better interview performance' },
    { value: 30, prefix: '< ', suffix: 's', label: 'Average scorecard turnaround' },
    { value: 120, suffix: '+', label: 'Roles and tech stacks covered' },
]

const COUNT_DURATION = 1.8
const EASE_OUT = [0.16, 1, 0.3, 1] as const

function CountUp({ stat, play }: { stat: Stat; play: boolean }) {
    const reduceMotion = useReducedMotion()
    const value = useMotionValue(0)
    const decimals = stat.decimals ?? 0

    const formatter = useMemo(
        () =>
            new Intl.NumberFormat('en-US', {
                minimumFractionDigits: decimals,
                maximumFractionDigits: decimals,
            }),
        [decimals],
    )

    const display = useTransform(
        value,
        (latest) => `${stat.prefix ?? ''}${formatter.format(latest)}${stat.suffix ?? ''}`,
    )

    useEffect(() => {
        if (!play) {
            return
        }

        if (reduceMotion) {
            value.set(stat.value)
            return
        }

        const controls = animate(value, stat.value, {
            duration: COUNT_DURATION,
            ease: EASE_OUT,
        })

        return () => controls.stop()
    }, [play, reduceMotion, stat.value, value])

    return (
        <motion.span
            className="inline-block tabular-nums"
            data-target={stat.value}
            data-decimals={decimals}
            data-prefix={stat.prefix ?? ''}
            data-suffix={stat.suffix ?? ''}
            aria-label={`${stat.prefix ?? ''}${formatter.format(stat.value)}${stat.suffix ?? ''}`}
        >
            {display}
        </motion.span>
    )
}

export default function StatsSection() {
    const rowRef = useRef<HTMLDivElement>(null)
    const isInView = useInView(rowRef, { once: true, amount: 0.4 })

    return (
        <section className="bg-[#F4F5F7] py-24 sm:py-28 lg:py-32">
            <div className="mx-auto max-w-7xl px-6 sm:px-8 lg:px-12">
                <h2 className="text-center text-3xl font-semibold tracking-tight text-slate-900 sm:text-4xl">
                    A proven track record of interview success
                </h2>

                <div
                    ref={rowRef}
                    className="mx-auto mt-16 grid max-w-6xl grid-cols-2 gap-x-8 gap-y-16 sm:mt-20 lg:grid-cols-4 lg:gap-x-0 lg:gap-y-0 lg:divide-x lg:divide-slate-200/80"
                >
                    {stats.map((stat) => (
                        <div
                            key={stat.label}
                            className="flex flex-col items-center justify-center px-4 py-4 text-center sm:px-6 lg:px-10"
                        >
                            <p className="text-4xl font-semibold leading-none tracking-tight text-slate-900 sm:text-5xl lg:text-6xl">
                                <CountUp stat={stat} play={isInView} />
                            </p>
                            <p className="mt-5 max-w-[14rem] text-sm font-medium leading-relaxed text-slate-600 sm:text-base">
                                {stat.label}
                            </p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    )
}
