import { useState } from 'react'
import { FOOD_GUIDE, AVOID_FOODS, CALORIE_GOAL, PROTEIN_GOAL } from '../data'
import { GYM_A, GYM_B } from '../data'
import MuscleSilhouette from '../components/MuscleSilhouette'
import { ChevronDown, ChevronUp } from 'lucide-react'

const CATEGORIES = ['breakfast', 'lunch', 'snack', 'dinner']
const CAT_LABELS = { breakfast: 'Breakfast', lunch: 'Lunch', snack: 'Snack', dinner: 'Dinner' }

function FoodCard({ item }) {
  return (
    <div className="flex items-center gap-3 py-2.5 border-b border-gray-700 last:border-0">
      <span className="text-2xl w-9 text-center">{item.emoji}</span>
      <div className="flex-1">
        <p className="text-sm text-white font-medium">{item.name}</p>
        <p className="text-xs text-gray-500">{item.serving}</p>
        <div className="flex gap-3 mt-0.5">
          <span className="text-xs text-orange-400">{item.cal} kcal</span>
          <span className="text-xs text-blue-400">{item.protein}g protein</span>
        </div>
      </div>
    </div>
  )
}

function ExerciseGuideCard({ exercise }) {
  const [open, setOpen] = useState(false)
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
          <div className="flex flex-wrap gap-1 mt-1">
            {exercise.muscles.map(m => (
              <span key={m} className="text-xs bg-orange-500/20 text-orange-300 px-2 py-0.5 rounded-full capitalize">{m}</span>
            ))}
          </div>
        </div>
        {open ? <ChevronUp size={16} className="text-gray-500" /> : <ChevronDown size={16} className="text-gray-500" />}
      </button>
      {open && (
        <div className="px-4 pb-4 border-t border-gray-700 pt-3">
          <div className="flex gap-4 items-center mb-3">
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
            <div>
              <p className="text-xs text-gray-400">{exercise.sets} sets · {exercise.reps} reps</p>
              <p className="text-xs text-gray-300 mt-2 leading-relaxed">{exercise.tip}</p>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default function Guide() {
  const [tab, setTab] = useState('food')
  const [expandCat, setExpandCat] = useState('breakfast')

  return (
    <div className="p-4 space-y-4">
      <div>
        <p className="text-xs text-gray-400 uppercase tracking-widest">Guide</p>
        <h2 className="text-xl font-bold text-white">Diet & Exercise</h2>
      </div>

      <div className="flex bg-gray-800 rounded-xl p-1 gap-1">
        {[['food', 'Food'], ['exercises', 'Exercises'], ['avoid', 'Avoid']].map(([key, label]) => (
          <button
            key={key}
            onClick={() => setTab(key)}
            className={`flex-1 py-2 rounded-lg text-sm font-medium transition-colors
              ${tab === key ? 'bg-orange-600 text-white' : 'text-gray-400 hover:text-white'}`}
          >
            {label}
          </button>
        ))}
      </div>

      {tab === 'food' && (
        <div className="space-y-3">
          <div className="bg-gray-800 rounded-2xl p-3 flex justify-between">
            <div className="text-center">
              <p className="text-lg font-bold text-orange-400">{CALORIE_GOAL}</p>
              <p className="text-xs text-gray-400">kcal/day</p>
            </div>
            <div className="text-center">
              <p className="text-lg font-bold text-blue-400">{PROTEIN_GOAL}g</p>
              <p className="text-xs text-gray-400">protein/day</p>
            </div>
            <div className="text-center">
              <p className="text-lg font-bold text-green-400">5–6</p>
              <p className="text-xs text-gray-400">meals/day</p>
            </div>
          </div>

          {CATEGORIES.map(cat => (
            <div key={cat} className="bg-gray-800 rounded-2xl overflow-hidden">
              <button
                onClick={() => setExpandCat(expandCat === cat ? null : cat)}
                className="w-full flex justify-between items-center px-4 py-3"
              >
                <span className="text-sm font-medium text-white">{CAT_LABELS[cat]}</span>
                {expandCat === cat
                  ? <ChevronUp size={16} className="text-gray-500" />
                  : <ChevronDown size={16} className="text-gray-500" />}
              </button>
              {expandCat === cat && (
                <div className="px-4 pb-2 border-t border-gray-700">
                  {FOOD_GUIDE.filter(f => f.category === cat).map(item => (
                    <FoodCard key={item.id} item={item} />
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>
      )}

      {tab === 'exercises' && (
        <div className="space-y-3">
          <p className="text-xs text-gray-400 px-1">Full Body A (Mon) — Push focus</p>
          {GYM_A.map(ex => <ExerciseGuideCard key={ex.id} exercise={ex} />)}
          <p className="text-xs text-gray-400 px-1 pt-2">Full Body B (Thu) — Pull focus</p>
          {GYM_B.map(ex => <ExerciseGuideCard key={ex.id} exercise={ex} />)}
        </div>
      )}

      {tab === 'avoid' && (
        <div className="space-y-2">
          <p className="text-xs text-gray-400 px-1 mb-3">These are the main things slowing your progress.</p>
          {AVOID_FOODS.map((item, i) => (
            <div key={i} className="bg-gray-800 rounded-2xl p-4 flex gap-3">
              <span className="text-2xl">{item.emoji}</span>
              <div>
                <p className="text-sm text-white font-medium">{item.name}</p>
                <p className="text-xs text-gray-400 mt-0.5 leading-relaxed">{item.reason}</p>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
