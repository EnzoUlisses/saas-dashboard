interface BarraProgressoProps {
  progresso: number
  showLabel?: boolean
  height?: 'sm' | 'md'
}

export default function BarraProgresso({
  progresso,
  showLabel = true,
  height = 'sm',
}: BarraProgressoProps) {
  const pct = Math.min(100, Math.max(0, Number(progresso) || 0))
  const h = height === 'md' ? 'h-3' : 'h-2'

  return (
    <div className="w-full">
      {showLabel && (
        <div className="flex justify-between mb-1.5">
          <span className="text-xs text-slate-400 font-medium">Progresso geral</span>
          <span className="text-xs text-slate-600 font-semibold tabular-nums">{pct.toFixed(1)}%</span>
        </div>
      )}
      <div className={`w-full bg-slate-100 rounded-full ${h} overflow-hidden`}>
        <div
          className={`${h} rounded-full transition-all duration-700 ease-out`}
          style={{
            width: `${pct}%`,
            background:
              pct === 0
                ? '#e2e8f0'
                : 'linear-gradient(90deg, #4ade80 0%, #16a34a 100%)',
          }}
        />
      </div>
    </div>
  )
}
