import { useState } from 'react'
import { todayKey } from '../useStore'
import { TrendingDown, TrendingUp, Minus, Scale } from 'lucide-react'

const START_WEIGHT = 67
const START_DATE = new Date('2024-12-14')

function WeekChart({ entries }) {
  if (entries.length < 2) return null
  const last14 = entries.slice(-14)
  const weights = last14.map(e => e.weight)
  const min = Math.floor(Math.min(...weights)) - 1
  const max = Math.ceil(Math.max(...weights)) + 1
  const range = max - min || 1
  const W = 300
  const H = 80
  const pts = last14.map((e, i) => {
    const x = (i / (last14.length - 1)) * (W - 20) + 10
    const y = H - ((e.weight - min) / range) * (H - 10) - 5
    return `${x},${y}`
  })

  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="w-full" preserveAspectRatio="none">
      <polyline
        points={pts.join(' ')}
        fill="none"
        stroke="#f97316"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {last14.map((e, i) => {
        const [x, y] = pts[i].split(',')
        return <circle key={i} cx={x} cy={y} r="3" fill="#f97316" />
      })}
    </svg>
  )
}

export default function Progress({ weightLog, setWeightLog, workoutLog }) {
  const [input, setInput] = useState('')
  const dateKey = todayKey()

  const entries = Object.entries(weightLog)
    .map(([date, weight]) => ({ date, weight }))
    .sort((a, b) => a.date.localeCompare(b.date))

  const latest = entries[entries.length - 1]
  const diff = latest ? +(latest.weight - START_WEIGHT).toFixed(1) : 0

  function logWeight() {
    const val = parseFloat(input)
    if (!val || val < 30 || val > 200) return
    setWeightLog(prev => ({ ...prev, [dateKey]: val }))
    setInput('')
  }

  // workout streak count
  const workoutDays = Object.keys(workoutLog).filter(k => Object.keys(workoutLog[k]).length > 0)

  // days since start
  const daysSinceStart = Math.floor((new Date() - START_DATE) / 86400000)

  function trendIcon() {
    if (diff < -0.5) return <TrendingDown size={20} className="text-green-400" />
    if (diff > 0.5) return <TrendingUp size={20} className="text-red-400" />
    return <Minus size={20} className="text-gray-400" />
  }

  function trendColor() {
    if (diff < -0.5) return 'text-green-400'
    if (diff > 0.5) return 'text-red-400'
    return 'text-gray-400'
  }

  return (
    <div className="p-4 space-y-4">
      <div>
        <p className="text-xs text-gray-400 uppercase tracking-widest">Progress</p>
        <h2 className="text-xl font-bold text-white">Your Journey</h2>
        <p className="text-xs text-gray-400 mt-0.5">Day {daysSinceStart > 0 ? daysSinceStart : 1} of your 60-day goal</p>
      </div>

      {/* stats row */}
      <div className="grid grid-cols-3 gap-2">
        <div className="bg-gray-800 rounded-2xl p-3 text-center">
          <p className="text-xl font-bold text-white">{latest?.weight ?? START_WEIGHT}</p>
          <p className="text-xs text-gray-400">kg now</p>
        </div>
        <div className="bg-gray-800 rounded-2xl p-3 text-center">
          <div className="flex items-center justify-center gap-1">
            {trendIcon()}
            <p className={`text-xl font-bold ${trendColor()}`}>
              {diff > 0 ? '+' : ''}{diff}
            </p>
          </div>
          <p className="text-xs text-gray-400">kg change</p>
        </div>
        <div className="bg-gray-800 rounded-2xl p-3 text-center">
          <p className="text-xl font-bold text-orange-400">{workoutDays.length}</p>
          <p className="text-xs text-gray-400">workouts</p>
        </div>
      </div>

      {/* log weight */}
      <div className="bg-gray-800 rounded-2xl p-4 space-y-3">
        <div className="flex items-center gap-2">
          <Scale size={16} className="text-orange-400" />
          <p className="text-sm font-medium text-white">Log today's weight</p>
        </div>
        <div className="flex gap-2">
          <input
            type="number"
            value={input}
            onChange={e => setInput(e.target.value)}
            placeholder="e.g. 66.5"
            inputMode="decimal"
            step="0.1"
            className="flex-1 bg-gray-700 text-white rounded-xl px-3 py-2 outline-none focus:ring-1 focus:ring-orange-500"
            onKeyDown={e => e.key === 'Enter' && logWeight()}
          />
          <span className="flex items-center text-sm text-gray-400">kg</span>
          <button
            onClick={logWeight}
            disabled={!input}
            className="bg-orange-600 text-white px-4 py-2 rounded-xl text-sm font-medium disabled:opacity-40"
          >
            Log
          </button>
        </div>
        {weightLog[dateKey] && (
          <p className="text-xs text-green-400">✓ Logged {weightLog[dateKey]} kg today</p>
        )}
      </div>

      {/* chart */}
      {entries.length >= 2 && (
        <div className="bg-gray-800 rounded-2xl p-4">
          <p className="text-xs text-gray-400 mb-3">Weight trend (last 14 days)</p>
          <WeekChart entries={entries} />
          <div className="flex justify-between mt-2">
            <span className="text-xs text-gray-500">{entries.slice(-14)[0]?.date?.slice(5)}</span>
            <span className="text-xs text-gray-500">{entries[entries.length - 1]?.date?.slice(5)}</span>
          </div>
        </div>
      )}

      {/* history */}
      {entries.length > 0 && (
        <div className="bg-gray-800 rounded-2xl p-4 space-y-1">
          <p className="text-xs text-gray-400 mb-2">History</p>
          {[...entries].reverse().slice(0, 10).map((e, i) => (
            <div key={i} className="flex justify-between py-1.5 border-b border-gray-700 last:border-0">
              <span className="text-sm text-gray-400">
                {new Date(e.date).toLocaleDateString('en-IN', { day: 'numeric', month: 'short' })}
              </span>
              <span className="text-sm text-white font-medium">{e.weight} kg</span>
            </div>
          ))}
        </div>
      )}

      {entries.length === 0 && (
        <div className="text-center py-8 text-gray-500 text-sm">
          Log your first weight to start tracking progress
        </div>
      )}
    </div>
  )
}
