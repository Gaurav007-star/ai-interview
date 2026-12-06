import { useState } from 'react'
import type { VoiceOption } from '@/hooks/useNarration'

interface VoiceSelectorModalProps {
    isOpen: boolean
    onClose: () => void
    voices: VoiceOption[]
    selectedVoiceUri: string | null
    onSelectVoice: (uri: string) => void
    onPreviewVoice: (uri: string) => void
    isNarrating: boolean
}

export default function VoiceSelectorModal({
    isOpen,
    onClose,
    voices,
    selectedVoiceUri,
    onSelectVoice,
    onPreviewVoice,
    isNarrating,
}: VoiceSelectorModalProps) {
    const [previewingUri, setPreviewingUri] = useState<string | null>(null)

    if (!isOpen) return null

    // Display at most 3 curated voice options
    const displayVoices = voices.slice(0, 3)

    const handlePreview = (uri: string, e: React.MouseEvent) => {
        e.stopPropagation()
        setPreviewingUri(uri)
        onPreviewVoice(uri)
    }

    return (
        <div
            className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 backdrop-blur-xs p-4 sm:p-6 animate-fadeIn"
            onClick={onClose}
        >
            <div
                className="bg-white border border-slate-200 rounded-3xl shadow-2xl w-full max-w-md overflow-hidden flex flex-col animate-scaleUp"
                onClick={(e) => e.stopPropagation()}
            >
                {/* Header */}
                <div className="p-5 sm:p-6 border-b border-slate-100 flex items-center justify-between bg-gradient-to-r from-primary-50/60 via-white to-white shrink-0">
                    <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-2xl bg-primary-600 text-white flex items-center justify-center text-lg shadow-md shadow-primary-200">
                            🎙️
                        </div>
                        <div>
                            <h3 className="font-semibold text-slate-900 text-base sm:text-lg">Select AI Voice</h3>
                            <p className="text-xs text-slate-500">Pick your preferred interviewer persona</p>
                        </div>
                    </div>
                    <button
                        type="button"
                        onClick={onClose}
                        className="text-slate-400 hover:text-slate-600 p-1.5 rounded-full hover:bg-slate-100 transition-colors"
                    >
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                        </svg>
                    </button>
                </div>

                {/* Curated Voice Options List (2-3 options) */}
                <div className="p-5 space-y-3">
                    {displayVoices.map((voice, index) => {
                        const isSelected = voice.uri === selectedVoiceUri
                        const isCurrentlyTesting = isNarrating && previewingUri === voice.uri

                        return (
                            <div
                                key={voice.uri}
                                onClick={() => onSelectVoice(voice.uri)}
                                className={`group p-4 rounded-2xl border transition-all cursor-pointer flex items-center justify-between ${
                                    isSelected
                                        ? 'bg-primary-50/80 border-primary-400 shadow-xs'
                                        : 'bg-white hover:bg-slate-50 border-slate-200 hover:border-slate-300'
                                }`}
                            >
                                <div className="flex items-center gap-3.5 min-w-0">
                                    <div
                                        className={`w-5 h-5 rounded-full border flex items-center justify-center shrink-0 transition-colors ${
                                            isSelected
                                                ? 'border-primary-600 bg-primary-600 text-white'
                                                : 'border-slate-300 group-hover:border-primary-400'
                                        }`}
                                    >
                                        {isSelected && <div className="w-2 h-2 rounded-full bg-white" />}
                                    </div>
                                    <div className="min-w-0">
                                        <div className="flex items-center gap-2">
                                            <span className="font-semibold text-slate-900 text-sm truncate">
                                                {voice.displayName}
                                            </span>
                                            {voice.isNatural && (
                                                <span className="px-2 py-0.5 rounded-md text-[10px] font-semibold bg-emerald-100 text-emerald-800 border border-emerald-200 shrink-0">
                                                    Neural
                                                </span>
                                            )}
                                        </div>
                                        <p className="text-xs text-slate-500 mt-0.5">
                                            Option {index + 1} • {voice.lang}
                                        </p>
                                    </div>
                                </div>

                                <button
                                    type="button"
                                    onClick={(e) => handlePreview(voice.uri, e)}
                                    title="Listen to sample voice"
                                    className={`px-3 py-1.5 rounded-xl text-xs font-semibold flex items-center gap-1.5 transition-all shrink-0 ${
                                        isCurrentlyTesting
                                            ? 'bg-primary-600 text-white animate-pulse shadow-xs'
                                            : 'bg-slate-100 hover:bg-primary-100 text-slate-700 hover:text-primary-700'
                                    }`}
                                >
                                    <span>{isCurrentlyTesting ? '🔊 Playing...' : '▶ Sample'}</span>
                                </button>
                            </div>
                        )
                    })}

                    {displayVoices.length === 0 && (
                        <div className="py-6 text-center text-slate-500 text-sm">
                            Loading speech voices...
                        </div>
                    )}
                </div>

                {/* Footer */}
                <div className="p-4 border-t border-slate-100 bg-slate-50/50 flex items-center justify-end">
                    <button
                        type="button"
                        onClick={onClose}
                        className="px-5 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-semibold text-xs sm:text-sm shadow-md transition-all active:scale-95"
                    >
                        Done
                    </button>
                </div>
            </div>
        </div>
    )
}
