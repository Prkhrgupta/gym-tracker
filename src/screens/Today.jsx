import { WEEKLY_PLAN, CALORIE_GOAL, PROTEIN_GOAL } from '../data'
import { todayKey } from '../useStore'
import { Dumbbell, Bike, Moon, Flame, Zap, ChevronRight } from 'lucide-react'

const DAY_NAMES = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat']

function typeIcon(type) {
  if (type === 'gym') return <Dumbbell size={14} />
  if (type === 'cardio') return <Bike size={14} />
  return <Moon size={14} />
}

function typeColor(type) {
  if (type === 'gym') return 'text-orange-400'
  if (type === 'cardio') return 'text-blue-400'
  return 'text-gray-500'
}

export default function Today({ foodLog, workoutLog, onNavigate, onDaySelect }) {
  const todayName = DAY_NAMES[new Date().getDay()]
  const plan = WEEKLY_PLAN.find(p => p.day === todayName) || WEEKLY_PLAN[0]
  const dateKey = todayKey()

  const todayFood = foodLog[dateKey] || []
  const totalCal = todayFood.reduce((s, f) => s + f.cal * (f.qty || 1), 0)
  const totalProtein = todayFood.reduce((s, f) => s + (f.protein || 0) * (f.qty || 1), 0)
  const calPct = Math.min((totalCal / CALORIE_GOAL) * 100, 100)
  const protPct = Math.min((totalProtein / PROTEIN_GOAL) * 100, 100)

  const todayWorkout = workoutLog[dateKey]
  const workoutDone = todayWorkout && Object.keys(todayWorkout).length > 0

  function calColor() {
    if (calPct > 95) return 'bg-red-500'
    if (calPct > 75) return 'bg-yellow-400'
    return 'bg-green-500'
  }

  return (
    <div className="p-4 space-y-4">
      <div>
        <p className="text-xs text-gray-400 uppercase tracking-widest">Today</p>
        <h1 className="text-2xl font-bold text-white">
          {new Date().toLocaleDateString('en-IN', { weekday: 'long', day: 'numeric', month: 'short' })}
        </h1>
      </div>

      {/* today's workout card */}
      <button
        onClick={() => onNavigate('workout')}
        className="w-full bg-gray-800 rounded-2xl p-4 flex items-center gap-4 text-left active:scale-95 transition-transform"
      >
        <div className={`text-3xl ${typeColor(plan.type)}`}>
          {typeIcon(plan.type)}
        </div>
        <div className="flex-1">
          <p className="text-xs text-gray-400 mb-0.5">Today's Workout</p>
          <p className="text-white font-semibold text-lg">{plan.label}</p>
          {plan.focus && <p className="text-xs text-gray-400">{plan.focus}</p>}
        </div>
        <div className="flex items-center gap-1">
          {workoutDone && <span className="text-xs bg-green-500/20 text-green-400 px-2 py-0.5 rounded-full">Done</span>}
          <ChevronRight size={18} className="text-gray-500" />
        </div>
      </button>

      {/* calorie summary */}
      <div className="bg-gray-800 rounded-2xl p-4 space-y-3">
        <div className="flex justify-between items-center">
          <div className="flex items-center gap-2">
            <Flame size={16} className="text-orange-400" />
            <span className="text-sm text-gray-300 font-medium">Calories</span>
          </div>
          <span className={`text-sm font-bold ${totalCal > CALORIE_GOAL ? 'text-red-400' : 'text-white'}`}>
            {totalCal} <span className="text-gray-400 font-normal">/ {CALORIE_GOAL} kcal</span>
          </span>
        </div>
        <div className="w-full bg-gray-700 rounded-full h-2">
          <div className={`h-2 rounded-full transition-all ${calColor()}`} style={{ width: `${calPct}%` }} />
        </div>

        <div className="flex justify-between items-center">
          <div className="flex items-center gap-2">
            <Zap size={16} className="text-blue-400" />
            <span className="text-sm text-gray-300 font-medium">Protein</span>
          </div>
          <span className="text-sm font-bold text-white">
            {Math.round(totalProtein)}g <span className="text-gray-400 font-normal">/ {PROTEIN_GOAL}g</span>
          </span>
        </div>
        <div className="w-full bg-gray-700 rounded-full h-2">
          <div className="h-2 rounded-full bg-blue-500 transition-all" style={{ width: `${protPct}%` }} />
        </div>

        <button
          onClick={() => onNavigate('journal')}
          className="w-full text-center text-xs text-orange-400 mt-1 py-1"
        >
          {todayFood.length === 0 ? 'Log your first meal →' : `${todayFood.length} items logged — tap to manage`}
        </button>
      </div>

      {/* week view — tap any day */}
      <div className="bg-gray-800 rounded-2xl p-4">
        <p className="text-xs text-gray-400 mb-3 uppercase tracking-widest">This Week — tap a day</p>
        <div className="grid grid-cols-7 gap-1">
          {WEEKLY_PLAN.map((p) => {
            const isToday = p.day === todayName
            return (
              <button
                key={p.day}
                onClick={() => onDaySelect(p.day)}
                className="flex flex-col items-center gap-1 group"
              >
                <span className={`text-xs ${isToday ? 'text-orange-400 font-bold' : 'text-gray-500 group-hover:text-gray-300'}`}>
                  {p.day}
                </span>
                <div className={`w-8 h-8 rounded-xl flex items-center justify-center transition-colors
                  ${isToday ? 'bg-orange-500 text-white' : 'bg-gray-700 group-hover:bg-gray-600'}
                  ${typeColor(p.type)}`}>
                  {typeIcon(p.type)}
                </div>
              </button>
            )
          })}
        </div>
      </div>

      {/* weight log shortcut */}
      <button
        onClick={() => onNavigate('progress')}
        className="w-full bg-gray-800 rounded-2xl p-4 flex justify-between items-center active:scale-95 transition-transform"
      >
        <span className="text-sm text-gray-300">Log today's weight</span>
        <ChevronRight size={18} className="text-gray-500" />
      </button>
    </div>
  )
}
