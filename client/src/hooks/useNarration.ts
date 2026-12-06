import { useCallback, useEffect, useMemo, useRef, useState } from 'react'

const VOICE_STORAGE_KEY = 'ai_interviewer_voice_uri'

export interface VoiceOption {
    uri: string
    name: string
    lang: string
    isNatural: boolean
    displayName: string
}

// ~130 words/minute reading pace, clamped so short lines don't flash by
// and long ones don't stall forever when voice is off/unsupported.
function estimateReadingMs(text: string): number {
    const words = text.trim().split(/\s+/).filter(Boolean).length
    const msPerWord = 60000 / 130
    return Math.min(Math.max(words * msPerWord, 1800), 7000)
}

function scoreVoice(voice: SpeechSynthesisVoice): number {
    let score = 0
    const name = voice.name.toLowerCase()
    const lang = voice.lang.toLowerCase()

    // Prefer English voices for technical mock interviews
    if (lang.startsWith('en')) score += 40
    if (lang === 'en-us' || lang === 'en-gb') score += 15

    // Top tier: Natural / Neural / Online natural voices (Edge, Chrome, Safari, macOS)
    if (name.includes('natural')) score += 120
    if (name.includes('neural')) score += 120
    if (name.includes('online')) score += 60

    // Second tier: Google / Enhanced / Premium voices
    if (name.includes('google')) score += 80
    if (name.includes('enhanced')) score += 70
    if (name.includes('premium')) score += 70

    // Popular high-fidelity natural interviewer voices
    if (
        name.includes('aria') ||
        name.includes('guy') ||
        name.includes('jenny') ||
        name.includes('samantha') ||
        name.includes('ava') ||
        name.includes('christopher') ||
        name.includes('sonora') ||
        name.includes('serena')
    ) {
        score += 50
    }

    // Penalize legacy offline robotic SAPI voices (e.g., standard Microsoft David Desktop or eSpeak)
    if (name.includes('desktop') || name.includes('espeak')) {
        score -= 60
    }

    return score
}

function cleanVoiceDisplayName(rawName: string): string {
    let cleaned = rawName
        .replace(/^Microsoft\s+/i, '')
        .replace(/\s+- English \([^)]+\)/i, '')
        .replace(/\s+\(United States\)/i, '')
        .replace(/\s+\(United Kingdom\)/i, '')
        .trim()

    if (rawName.toLowerCase().includes('natural') || rawName.toLowerCase().includes('neural')) {
        if (!cleaned.toLowerCase().includes('natural') && !cleaned.toLowerCase().includes('neural')) {
            cleaned += ' (Natural)'
        }
    }
    return cleaned
}

interface UseNarrationReturn {
    isNarrating: boolean
    isVoiceSupported: boolean
    availableVoices: VoiceOption[]
    selectedVoiceUri: string | null
    selectedVoiceName: string | null
    setSelectedVoiceUri: (uri: string) => void
    narrate: (text: string | null, onDone: () => void) => void
    skip: () => void
    previewVoice: (uri?: string, sampleText?: string) => void
}

export function useNarration(voiceEnabled: boolean): UseNarrationReturn {
    const isVoiceSupported = typeof window !== 'undefined' && 'speechSynthesis' in window
    const [isNarrating, setIsNarrating] = useState(false)
    const [voicesList, setVoicesList] = useState<SpeechSynthesisVoice[]>([])
    const [selectedVoiceUri, setSelectedVoiceUriState] = useState<string | null>(() => {
        if (typeof window !== 'undefined') {
            return localStorage.getItem(VOICE_STORAGE_KEY)
        }
        return null
    })

    const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null)
    const onDoneRef = useRef<(() => void) | null>(null)

    // Load available voices asynchronously from browser SpeechSynthesis
    useEffect(() => {
        if (!isVoiceSupported) return

        const updateVoices = () => {
            const rawVoices = window.speechSynthesis.getVoices()
            if (!rawVoices || rawVoices.length === 0) return

            // Sort voices by quality score descending
            const sorted = [...rawVoices].sort((a, b) => scoreVoice(b) - scoreVoice(a))
            setVoicesList(sorted)

            // If no voice is saved yet, pick top scored natural voice automatically
            const savedUri = localStorage.getItem(VOICE_STORAGE_KEY)
            const matchedSaved = savedUri ? sorted.find((v) => v.voiceURI === savedUri) : null

            if (matchedSaved) {
                setSelectedVoiceUriState(matchedSaved.voiceURI)
            } else if (sorted.length > 0) {
                const bestDefault = sorted[0].voiceURI
                setSelectedVoiceUriState(bestDefault)
                localStorage.setItem(VOICE_STORAGE_KEY, bestDefault)
            }
        }

        updateVoices()

        if ('onvoiceschanged' in window.speechSynthesis) {
            window.speechSynthesis.onvoiceschanged = updateVoices
        }

        return () => {
            if ('onvoiceschanged' in window.speechSynthesis) {
                window.speechSynthesis.onvoiceschanged = null
            }
        }
    }, [isVoiceSupported])

    const setSelectedVoiceUri = useCallback((uri: string) => {
        setSelectedVoiceUriState(uri)
        if (typeof window !== 'undefined') {
            localStorage.setItem(VOICE_STORAGE_KEY, uri)
        }
    }, [])

    const activeSpeechVoice = useMemo(() => {
        if (!voicesList.length) return null
        if (selectedVoiceUri) {
            const found = voicesList.find((v) => v.voiceURI === selectedVoiceUri)
            if (found) return found
        }
        return voicesList[0] || null
    }, [voicesList, selectedVoiceUri])

    const availableVoices: VoiceOption[] = useMemo(() => {
        if (!voicesList.length) return []

        // Pick top 3 highest quality distinct natural voices
        const selected: SpeechSynthesisVoice[] = []
        const naturalOnly = voicesList.filter(
            (v) =>
                v.name.toLowerCase().includes('natural') ||
                v.name.toLowerCase().includes('neural') ||
                v.name.toLowerCase().includes('google') ||
                v.name.toLowerCase().includes('enhanced') ||
                v.name.toLowerCase().includes('premium'),
        )

        const pool = naturalOnly.length > 0 ? naturalOnly : voicesList

        for (const voice of pool) {
            if (selected.length >= 3) break
            const isDuplicate = selected.some(
                (s) => s.name === voice.name || cleanVoiceDisplayName(s.name) === cleanVoiceDisplayName(voice.name),
            )
            if (!isDuplicate) {
                selected.push(voice)
            }
        }

        // Ensure current selected voice is included if valid
        if (selectedVoiceUri) {
            const currentlySaved = voicesList.find((v) => v.voiceURI === selectedVoiceUri)
            if (currentlySaved && !selected.some((s) => s.voiceURI === currentlySaved.voiceURI)) {
                if (selected.length >= 3) selected.pop()
                selected.push(currentlySaved)
            }
        }

        return selected.map((v) => ({
            uri: v.voiceURI,
            name: v.name,
            lang: v.lang,
            isNatural:
                v.name.toLowerCase().includes('natural') ||
                v.name.toLowerCase().includes('neural') ||
                v.name.toLowerCase().includes('google') ||
                v.name.toLowerCase().includes('enhanced') ||
                v.name.toLowerCase().includes('premium'),
            displayName: cleanVoiceDisplayName(v.name),
        }))
    }, [voicesList, selectedVoiceUri])

    const clearPending = useCallback(() => {
        onDoneRef.current = null
        if (timeoutRef.current) {
            clearTimeout(timeoutRef.current)
            timeoutRef.current = null
        }
        if (isVoiceSupported) {
            window.speechSynthesis.cancel()
        }
    }, [isVoiceSupported])

    const narrate = useCallback(
        (text: string | null, onDone: () => void) => {
            clearPending()

            if (!text) {
                onDone()
                return
            }

            onDoneRef.current = onDone

            const finish = () => {
                setIsNarrating(false)
                const done = onDoneRef.current
                onDoneRef.current = null
                done?.()
            }

            if (voiceEnabled && isVoiceSupported) {
                const utterance = new SpeechSynthesisUtterance(text)

                if (activeSpeechVoice) {
                    utterance.voice = activeSpeechVoice
                }

                // Fine-tuned cadence and warm pitch for realistic interviewer persona
                utterance.rate = 0.96
                utterance.pitch = 0.98
                utterance.volume = 1.0

                utterance.onstart = () => setIsNarrating(true)
                utterance.onend = finish
                utterance.onerror = finish
                window.speechSynthesis.speak(utterance)
            } else {
                setIsNarrating(true)
                timeoutRef.current = setTimeout(finish, estimateReadingMs(text))
            }
        },
        [voiceEnabled, isVoiceSupported, activeSpeechVoice, clearPending],
    )

    const skip = useCallback(() => {
        const done = onDoneRef.current
        onDoneRef.current = null
        clearPending()
        setIsNarrating(false)
        done?.()
    }, [clearPending])

    const previewVoice = useCallback(
        (targetUri?: string, sampleText?: string) => {
            if (!isVoiceSupported) return
            clearPending()

            const uriToPlay = targetUri || selectedVoiceUri
            const targetVoice = uriToPlay ? voicesList.find((v) => v.voiceURI === uriToPlay) : activeSpeechVoice

            const text = sampleText || "Hello! I am your AI interviewer. I'll be guiding your technical evaluation session today."
            const utterance = new SpeechSynthesisUtterance(text)

            if (targetVoice) {
                utterance.voice = targetVoice
            }

            utterance.rate = 0.96
            utterance.pitch = 0.98
            utterance.volume = 1.0

            utterance.onstart = () => setIsNarrating(true)
            utterance.onend = () => setIsNarrating(false)
            utterance.onerror = () => setIsNarrating(false)

            window.speechSynthesis.speak(utterance)
        },
        [isVoiceSupported, clearPending, selectedVoiceUri, voicesList, activeSpeechVoice],
    )

    useEffect(() => {
        return () => clearPending()
    }, [clearPending])

    return useMemo(
        () => ({
            isNarrating,
            isVoiceSupported,
            availableVoices,
            selectedVoiceUri: activeSpeechVoice?.voiceURI || null,
            selectedVoiceName: activeSpeechVoice ? cleanVoiceDisplayName(activeSpeechVoice.name) : null,
            setSelectedVoiceUri,
            narrate,
            skip,
            previewVoice,
        }),
        [
            isNarrating,
            isVoiceSupported,
            availableVoices,
            activeSpeechVoice,
            setSelectedVoiceUri,
            narrate,
            skip,
            previewVoice,
        ],
    )
}
