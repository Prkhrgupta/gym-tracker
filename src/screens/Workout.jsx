import { useState, useEffect } from 'react'
import { GYM_A, GYM_B, WEEKLY_PLAN, PARK_LAP_KM } from '../data'
import MuscleSilhouette from '../components/MuscleSilhouette'
import { todayKey } from '../useStore'
import { Plus, Trash2, ChevronDown, ChevronUp, Bike, PersonStanding, Check, Info } from 'lucide-react'

const DAY_NAMES = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat']

function getDateForDayName(dayName) {
  const target = DAY_NAMES.indexOf(dayName)
  const today = new Date()
  let diff = today.getDay() - target
  if (diff < 0) diff += 7
  const d = new Date(today)
  d.setDate(d.getDate() - diff)
  return d.toISOString().slice(0, 10)
}

function getPlanForDay(dayName) {
  return WEEKLY_PLAN.find(p => p.day === dayName) || WEEKLY_PLAN[0]
}

function getExercises(label) {
  if (label === 'Full Body A') return GYM_A
  if (label === 'Full Body B') return GYM_B
  return []
}

function SetRow({ set, idx, onChange, onDelete }) {
  return (
    <div className="flex items-center gap-2 mt-2">
      <span className="text-xs text-gray-500 w-10">Set {idx + 1}</span>
      <input
        type="number"
        placeholder="Reps"
        value={set.reps}
        onChange={e => onChange({ ...set, reps: e.target.value })}
        className="w-16 bg-gray-700 text-white text-sm rounded-lg px-2 py-1.5 outline-none focus:ring-1 focus:ring-orange-500"
        inputMode="numeric"
      />
      <span className="text-gray-500 text-xs">×</span>
      <input
        type="number"
        placeholder="kg"
        value={set.weight}
        onChange={e => onChange({ ...set, weight: e.target.value })}
        className="w-16 bg-gray-700 text-white text-sm rounded-lg px-2 py-1.5 outline-none focus:ring-1 focus:ring-orange-500"
        inputMode="decimal"
      />
      <span className="text-xs text-gray-500">kg</span>
      <button onClick={onDelete} className="ml-auto text-gray-600 hover:text-red-400">
        <Trash2 size={14} />
      </button>
    </div>
  )
}

function ExerciseCard({ exercise, sets, onSetsChange, prevSets }) {
  const [open, setOpen] = useState(false)
  const [showTip, setShowTip] = useState(false)

  function addSet() {
    const last = sets[sets.length - 1]
    onSetsChange([...sets, { reps: last?.reps || '', weight: last?.weight || '' }])
  }

  function updateSet(i, val) {
    const next = [...sets]
    next[i] = val
    onSetsChange(next)
  }

  function deleteSet(i) {
    onSetsChange(sets.filter((_, idx) => idx !== i))
  }

  const needsFront = exercise.muscles.some(m => ['chest', 'shoulders', 'biceps', 'triceps', 'core', 'quads', 'glutes'].includes(m))
  const needsBack = exercise.muscles.some(m => ['back'].includes(m))

  return (
    <div className="bg-gray-800 rounded-2xl overflow-hidden">
      <button
        onClick={() => setOpen(o => !o)}
        className="w-full flex items-center gap-3 p-4 text-left"
      >
        <div className="flex-1">
          <p className="text-white font-medium">{exercise.name}</p>
          <p className="text-xs text-gray-400 mt-0.5">{exercise.sets} sets · {exercise.reps} reps</p>
        </div>
        {sets.length > 0 && (
          <span className="text-xs bg-orange-500/20 text-orange-400 px-2 py-0.5 rounded-full">
            {sets.length} set{sets.length !== 1 ? 's' : ''} logged
          </span>
        )}
        {open ? <ChevronUp size={16} className="text-gray-500" /> : <ChevronDown size={16} className="text-gray-500" />}
      </button>

      {open && (
        <div className="px-4 pb-4 space-y-3 border-t border-gray-700">
          <div className="flex gap-4 items-center pt-3">
            {needsFront && (
              <div className="flex flex-col items-center">
                <MuscleSilhouette muscles={exercise.muscles} side="front" />
                <span className="text-xs text-gray-500 mt-1">Front</span>
              </div>
            )}
            {needsBack && (
              <div className="flex flex-col items-center">
                <MuscleSilhouette muscles={exercise.muscles} side="back" />
                <span className="text-xs text-gray-500 mt-1">Back</span>
              </div>
            )}
            <div className="flex-1">
              <p className="text-xs text-gray-400 mb-1">Targets:</p>
              <div className="flex flex-wrap gap-1">
                {exercise.muscles.map(m => (
                  <span key={m} className="text-xs bg-orange-500/20 text-orange-300 px-2 py-0.5 rounded-full capitalize">
                    {m}
                  </span>
                ))}
              </div>
              <button
                onClick={() => setShowTip(t => !t)}
                className="flex items-center gap-1 text-xs text-blue-400 mt-2"
              >
                <Info size={12} /> Tip
              </button>
              {showTip && (
                <p className="text-xs text-gray-400 mt-1 leading-relaxed">{exercise.tip}</p>
              )}
            </div>
          </div>

          {prevSets && prevSets.length > 0 && (
            <div className="bg-gray-700/50 rounded-xl p-2">
              <p className="text-xs text-gray-500 mb-1">Last week:</p>
              <div className="flex flex-wrap gap-2">
                {prevSets.map((s, i) => (
                  <span key={i} className="text-xs text-gray-400">{s.reps} × {s.weight}kg</span>
                ))}
              </div>
            </div>
          )}

          <div>
            {sets.map((s, i) => (
              <SetRow key={i} set={s} idx={i} onChange={v => updateSet(i, v)} onDelete={() => deleteSet(i)} />
            ))}
            <button
              onClick={addSet}
              className="mt-3 flex items-center gap-1 text-sm text-orange-400 hover:text-orange-300"
            >
              <Plus size={14} /> Add Set
            </button>
          </div>
        </div>
      )}
    </div>
  )
}

function ActivityLogger({ log, onSave, type }) {
  const [laps, setLaps] = useState(log?.laps ?? '')
  const [minutes, setMinutes] = useState(log?.minutes ?? '')
  const [saved, setSaved] = useState(!!log?.laps)

  useEffect(() => {
    setLaps(log?.laps ?? '')
    setMinutes(log?.minutes ?? '')
    setSaved(!!log?.laps)
  }, [log])

  const isCycle = type === 'cycle'
  const km = Number(laps) * PARK_LAP_KM
  const speed = minutes > 0 && km > 0
    ? isCycle
      ? ((km / minutes) * 60).toFixed(1) + ' km/h'
      : (minutes / km).toFixed(1) + ' min/km pace'
    : null

  function handleSave() {
    onSave({ laps: Number(laps), minutes: Number(minutes), km })
    setSaved(true)
  }

  return (
    <div className="bg-gray-800 rounded-2xl p-4 space-y-4">
      <div className="flex items-center gap-3">
        {isCycle
          ? <Bike size={22} className="text-blue-400" />
          : <PersonStanding size={22} className="text-green-400" />}
        <div>
          <p className="text-white font-semibold">{isCycle ? 'Cycling' : 'Running'} Session</p>
          <p className="text-xs text-gray-400">Park loop = {PARK_LAP_KM} km per lap</p>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-3">
        <div>
          <label className="text-xs text-gray-400 mb-1 block">Laps completed</label>
          <input
            type="number"
            value={laps}
            onChange={e => { setLaps(e.target.value); setSaved(false) }}
            placeholder="e.g. 3"
            className="w-full bg-gray-700 text-white rounded-xl px-3 py-2 outline-none focus:ring-1 focus:ring-blue-500"
            inputMode="numeric"
          />
        </div>
        <div>
          <label className="text-xs text-gray-400 mb-1 block">Time (minutes)</label>
          <input
            type="number"
            value={minutes}
            onChange={e => { setMinutes(e.target.value); setSaved(false) }}
            placeholder="e.g. 25"
            className="w-full bg-gray-700 text-white rounded-xl px-3 py-2 outline-none focus:ring-1 focus:ring-blue-500"
            inputMode="numeric"
          />
        </div>
      </div>

      {laps > 0 && (
        <div className="flex gap-3">
          <div className="flex-1 bg-gray-700 rounded-xl p-3 text-center">
            <p className="text-2xl font-bold text-blue-400">{km.toFixed(1)}</p>
            <p className="text-xs text-gray-400">km</p>
          </div>
          {speed && (
            <div className="flex-1 bg-gray-700 rounded-xl p-3 text-center">
              <p className="text-lg font-bold text-blue-400">{speed}</p>
              <p className="text-xs text-gray-400">{isCycle ? 'avg speed' : 'pace'}</p>
            </div>
          )}
        </div>
      )}

      <button
        onClick={handleSave}
        disabled={!laps || !minutes}
        className={`w-full py-3 rounded-xl font-semibold flex items-center justify-center gap-2 transition-colors
          ${saved ? 'bg-green-600 text-white' : 'bg-blue-600 text-white disabled:opacity-40 disabled:cursor-not-allowed'}`}
      >
        {saved ? <><Check size={16} /> Saved!</> : 'Save Session'}
      </button>
    </div>
  )
}

function CardioDay({ dateLog, onSave }) {
  const [tab, setTab] = useState('cycle')
  return (
    <div className="space-y-3">
      <div className="flex bg-gray-800 rounded-xl p-1 gap-1">
        {[['cycle', <Bike size={14} />, 'Cycling'], ['run', <PersonStanding size={14} />, 'Running']].map(([key, icon, label]) => (
          <button
            key={key}
            onClick={() => setTab(key)}
            className={`flex-1 flex items-center justify-center gap-1.5 py-2 rounded-lg text-sm font-medium transition-colors
              ${tab === key ? 'bg-blue-600 text-white' : 'text-gray-400 hover:text-white'}`}
          >
            {icon} {label}
          </button>
        ))}
      </div>
      <ActivityLogger
        key={tab}
        type={tab}
        log={dateLog?.[tab]}
        onSave={data => onSave(tab, data)}
      />
    </div>
  )
}

export default function Workout({ workoutLog, setWorkoutLog, initialDay }) {
  const todayName = DAY_NAMES[new Date().getDay()]
  const [selectedDay, setSelectedDay] = useState(initialDay || todayName)

  useEffect(() => {
    if (initialDay) setSelectedDay(initialDay)
  }, [initialDay])

  const dateKey = getDateForDayName(selectedDay)
  const plan = getPlanForDay(selectedDay)
  const exercises = getExercises(plan.label)

  const prevDate = (() => {
    const d = new Date(dateKey)
    d.setDate(d.getDate() - 7)
    return d.toISOString().slice(0, 10)
  })()

  const dateLog = workoutLog[dateKey] || {}
  const prevLog = workoutLog[prevDate] || {}

  function setSets(exerciseId, sets) {
    setWorkoutLog(prev => ({
      ...prev,
      [dateKey]: { ...prev[dateKey], [exerciseId]: sets }
    }))
  }

  function saveActivity(type, data) {
    setWorkoutLog(prev => ({
      ...prev,
      [dateKey]: { ...prev[dateKey], [type]: data }
    }))
  }

  const isToday = selectedDay === todayName

  return (
    <div className="p-4 space-y-3">
      {/* day picker */}
      <div>
        <p className="text-xs text-gray-400 uppercase tracking-widest mb-2">Workout</p>
        <div className="flex gap-1 overflow-x-auto pb-1 scrollbar-hide">
          {WEEKLY_PLAN.map(p => {
            const active = p.day === selectedDay
            const isT = p.day === todayName
            return (
              <button
                key={p.day}
                onClick={() => setSelectedDay(p.day)}
                className={`flex-shrink-0 flex flex-col items-center gap-0.5 px-3 py-2 rounded-xl text-xs font-medium transition-colors
                  ${active ? 'bg-orange-500 text-white' : isT ? 'bg-gray-700 text-orange-400 ring-1 ring-orange-500/50' : 'bg-gray-800 text-gray-400 hover:bg-gray-700'}`}
              >
                <span>{p.day}</span>
                <span className="text-xs opacity-70">{p.type === 'gym' ? '💪' : p.type === 'cardio' ? '🚴' : '😴'}</span>
              </button>
            )
          })}
        </div>
      </div>

      <div className="flex items-baseline justify-between">
        <h2 className="text-xl font-bold text-white">{plan.label}</h2>
        {!isToday && (
          <span className="text-xs text-gray-500">
            {new Date(dateKey).toLocaleDateString('en-IN', { day: 'numeric', month: 'short' })}
          </span>
        )}
      </div>

      {plan.type === 'rest' && (
        <div className="flex flex-col items-center justify-center py-12 gap-3">
          <span className="text-5xl">😴</span>
          <p className="text-white font-semibold text-lg">Rest Day</p>
          <p className="text-gray-400 text-sm text-center">Muscles grow during rest. Take it easy.</p>
        </div>
      )}

      {plan.type === 'cardio' && (
        <CardioDay
          dateLog={dateLog}
          onSave={saveActivity}
        />
      )}

      {plan.type === 'gym' && (
        <>
          <p className="text-xs text-gray-400">~45 min · Tap each exercise to log sets</p>
          {exercises.map(ex => (
            <ExerciseCard
              key={ex.id}
              exercise={ex}
              sets={dateLog[ex.id] || []}
              onSetsChange={sets => setSets(ex.id, sets)}
              prevSets={prevLog[ex.id]}
            />
          ))}
        </>
      )}
    </div>
  )
}
