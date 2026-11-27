interface MistakeBannerProps {
  played: string
  expected: string
  explanation?: string
  onDismiss: () => void
}

export function MistakeBanner({ played, expected, explanation, onDismiss }: MistakeBannerProps) {
  return (
    <div className="rounded-lg border border-red-500/40 bg-red-500/10 p-3">
      <p className="text-sm text-red-300">
        <span className="font-semibold">Not quite.</span> You played{' '}
        <span className="font-mono font-semibold">{played}</span>, but the book move is{' '}
        <span className="font-mono font-semibold text-emerald-300">{expected}</span>.
      </p>
      {explanation && (
        <p className="mt-1.5 text-sm leading-snug text-slate-300">
          <span className="font-semibold text-emerald-300/90">Why {expected}?</span> {explanation}
        </p>
      )}
      <p className="mt-1 text-xs text-red-200/70">Try again to reinforce the correct move.</p>
      <button
        onClick={onDismiss}
        className="mt-2 text-xs font-medium text-red-200 underline underline-offset-2 hover:text-white"
      >
        Dismiss
      </button>
    </div>
  )
}
