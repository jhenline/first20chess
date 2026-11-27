interface DifficultySliderProps {
  elo: number
  onChange: (elo: number) => void
}

function label(elo: number): string {
  if (elo < 900) return 'Beginner'
  if (elo < 1300) return 'Casual'
  if (elo < 1700) return 'Club'
  if (elo < 2100) return 'Strong'
  if (elo < 2500) return 'Expert'
  return 'Master'
}

export function DifficultySlider({ elo, onChange }: DifficultySliderProps) {
  return (
    <div className="rounded-lg bg-slate-800/60 p-3">
      <div className="mb-2 flex items-center justify-between">
        <span className="text-sm font-semibold text-slate-300">Opponent strength</span>
        <span className="text-sm text-emerald-300">
          {label(elo)} · {elo}
        </span>
      </div>
      <input
        type="range"
        min={600}
        max={2850}
        step={50}
        value={elo}
        onChange={(e) => onChange(Number(e.target.value))}
        className="w-full accent-emerald-500"
      />
    </div>
  )
}
