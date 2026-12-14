import { useState } from 'react'
import { FOOD_GUIDE, CALORIE_GOAL, PROTEIN_GOAL } from '../data'
import { todayKey } from '../useStore'
import FoodSearch from '../components/FoodSearch'
import { Plus, Minus, Trash2, Flame, Zap, ChevronDown, ChevronUp } from 'lucide-react'

const CATEGORIES = ['breakfast', 'lunch', 'snack', 'dinner']
const CAT_LABELS = { breakfast: 'Breakfast', lunch: 'Lunch', snack: 'Snack', dinner: 'Dinner' }

export default function Journal({ foodLog, setFoodLog }) {
  const dateKey = todayKey()
  const todayFood = foodLog[dateKey] || []
  const [expandCat, setExpandCat] = useState(null)
  const [showCustom, setShowCustom] = useState(false)

  // custom form state
  const [customName, setCustomName] = useState('')
  const [customCal, setCustomCal] = useState('')
  const [customProtein, setCustomProtein] = useState('')

  const totalCal = todayFood.reduce((s, f) => s + f.cal * (f.qty || 1), 0)
  const totalProtein = todayFood.reduce((s, f) => s + (f.protein || 0) * (f.qty || 1), 0)
  const calPct = Math.min((totalCal / CALORIE_GOAL) * 100, 100)
  const protPct = Math.min((totalProtein / PROTEIN_GOAL) * 100, 100)
  const remaining = CALORIE_GOAL - totalCal

  function addFood(item) {
    setFoodLog(prev => {
      const existing = prev[dateKey] || []
      // if preset item already logged today, increment qty
      const idx = item.id ? existing.findIndex(f => f.id === item.id) : -1
      if (idx >= 0) {
        const updated = [...existing]
        updated[idx] = { ...updated[idx], qty: (updated[idx].qty || 1) + 1 }
        return { ...prev, [dateKey]: updated }
      }
      return { ...prev, [dateKey]: [...existing, { ...item, qty: 1, loggedAt: Date.now() }] }
    })
  }

  function changeQty(idx, delta) {
    setFoodLog(prev => {
      const existing = [...(prev[dateKey] || [])]
      const newQty = (existing[idx].qty || 1) + delta
      if (newQty <= 0) {
        existing.splice(idx, 1)
      } else {
        existing[idx] = { ...existing[idx], qty: newQty }
      }
      return { ...prev, [dateKey]: existing }
    })
  }

  function submitCustom(e) {
    e.preventDefault()
    if (!customName || !customCal) return
    addFood({
      id: null,
      name: customName,
      cal: Number(customCal),
      protein: Number(customProtein) || 0,
      emoji: '🍽️',
    })
    setCustomName('')
    setCustomCal('')
    setCustomProtein('')
  }

  function handleSearchSelect(item) {
    setCustomName(item.name)
    setCustomCal(item.cal > 0 ? String(item.cal) : '')
    setCustomProtein(item.protein > 0 ? String(item.protein) : '')
    setShowCustom(true)
  }

  function calBarColor() {
    if (totalCal > CALORIE_GOAL) return 'bg-red-500'
    if (calPct > 80) return 'bg-yellow-400'
    return 'bg-green-500'
  }

  return (
    <div className="p-4 space-y-4">
      <div>
        <p className="text-xs text-gray-400 uppercase tracking-widest">Food Journal</p>
        <h2 className="text-xl font-bold text-white">
          {new Date().toLocaleDateString('en-IN', { weekday: 'long', day: 'numeric', month: 'short' })}
        </h2>
      </div>

      {/* summary */}
      <div className="bg-gray-800 rounded-2xl p-4 space-y-3">
        <div className="flex justify-between">
          <div className="text-center">
            <p className="text-2xl font-bold text-white">{totalCal}</p>
            <p className="text-xs text-gray-400">eaten</p>
          </div>
          <div className="text-center">
            <p className="text-2xl font-bold text-orange-400">{CALORIE_GOAL}</p>
            <p className="text-xs text-gray-400">goal</p>
          </div>
          <div className="text-center">
            <p className={`text-2xl font-bold ${remaining < 0 ? 'text-red-400' : 'text-green-400'}`}>
              {Math.abs(remaining)}
            </p>
            <p className="text-xs text-gray-400">{remaining < 0 ? 'over' : 'left'}</p>
          </div>
        </div>
        <div className="w-full bg-gray-700 rounded-full h-2">
          <div className={`h-2 rounded-full transition-all ${calBarColor()}`} style={{ width: `${calPct}%` }} />
        </div>
        <div className="flex justify-between items-center">
          <div className="flex items-center gap-1">
            <Zap size={14} className="text-blue-400" />
            <span className="text-xs text-gray-400">Protein</span>
          </div>
          <span className="text-xs text-white">{Math.round(totalProtein)}g / {PROTEIN_GOAL}g</span>
        </div>
        <div className="w-full bg-gray-700 rounded-full h-1.5">
          <div className="h-1.5 rounded-full bg-blue-500 transition-all" style={{ width: `${protPct}%` }} />
        </div>
      </div>

      {/* logged items with +/- */}
      {todayFood.length > 0 && (
        <div className="bg-gray-800 rounded-2xl p-4">
          <p className="text-xs text-gray-400 mb-3">Logged today</p>
          <div className="space-y-2">
            {todayFood.map((item, i) => {
              const qty = item.qty || 1
              return (
                <div key={i} className="flex items-center gap-2">
                  <span className="text-xl w-8 text-center">{item.emoji}</span>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm text-white truncate">{item.name}</p>
                    <p className="text-xs text-gray-400">
                      {item.cal * qty} kcal · {((item.protein || 0) * qty).toFixed(1)}g protein
                      {qty > 1 && <span className="text-gray-500"> ({qty}×)</span>}
                    </p>
                  </div>
                  {/* +/- controls */}
                  <div className="flex items-center gap-1 shrink-0">
                    <button
                      onClick={() => changeQty(i, -1)}
                      className="w-7 h-7 rounded-lg bg-gray-700 hover:bg-gray-600 flex items-center justify-center text-gray-300"
                    >
                      <Minus size={12} />
                    </button>
                    <span className="text-sm text-white w-5 text-center font-medium">{qty}</span>
                    <button
                      onClick={() => changeQty(i, +1)}
                      className="w-7 h-7 rounded-lg bg-gray-700 hover:bg-gray-600 flex items-center justify-center text-gray-300"
                    >
                      <Plus size={12} />
                    </button>
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      )}

      {/* add from guide */}
      <div className="space-y-2">
        <p className="text-xs text-gray-400 uppercase tracking-widest px-1">Add from guide</p>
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
              <div className="px-2 pb-2 border-t border-gray-700">
                {FOOD_GUIDE.filter(f => f.category === cat).map(item => (
                  <button
                    key={item.id}
                    onClick={() => addFood(item)}
                    className="flex items-center gap-3 w-full py-2.5 text-left hover:bg-gray-700/50 rounded-xl px-2 active:scale-95 transition-transform"
                  >
                    <span className="text-xl w-8 text-center">{item.emoji}</span>
                    <div className="flex-1">
                      <p className="text-sm text-white">{item.name}</p>
                      <p className="text-xs text-gray-400">{item.cal} kcal · {item.protein}g protein</p>
                    </div>
                    <Plus size={16} className="text-orange-400 shrink-0" />
                  </button>
                ))}
              </div>
            )}
          </div>
        ))}
      </div>

      {/* custom add with search */}
      <div className="bg-gray-800 rounded-2xl p-4 space-y-3">
        <button
          onClick={() => setShowCustom(o => !o)}
          className="w-full flex justify-between items-center"
        >
          <p className="text-sm text-gray-300 font-medium">Add custom food</p>
          {showCustom
            ? <ChevronUp size={16} className="text-gray-500" />
            : <ChevronDown size={16} className="text-gray-500" />}
        </button>

        {showCustom && (
          <div className="space-y-3">
            {/* search */}
            <FoodSearch onSelect={handleSearchSelect} />

            {/* manual form */}
            <form onSubmit={submitCustom} className="space-y-2">
              <p className="text-xs text-gray-500">Or fill in manually:</p>
              <input
                value={customName}
                onChange={e => setCustomName(e.target.value)}
                placeholder="Food name"
                className="w-full bg-gray-700 text-white text-sm rounded-xl px-3 py-2 outline-none focus:ring-1 focus:ring-orange-500"
              />
              <div className="grid grid-cols-2 gap-2">
                <input
                  value={customCal}
                  onChange={e => setCustomCal(e.target.value)}
                  placeholder="Calories"
                  type="number"
                  inputMode="numeric"
                  className="bg-gray-700 text-white text-sm rounded-xl px-3 py-2 outline-none focus:ring-1 focus:ring-orange-500"
                />
                <input
                  value={customProtein}
                  onChange={e => setCustomProtein(e.target.value)}
                  placeholder="Protein (g)"
                  type="number"
                  inputMode="decimal"
                  className="bg-gray-700 text-white text-sm rounded-xl px-3 py-2 outline-none focus:ring-1 focus:ring-orange-500"
                />
              </div>
              <button
                type="submit"
                disabled={!customName || !customCal}
                className="w-full bg-orange-600 text-white py-2 rounded-xl text-sm font-medium disabled:opacity-40"
              >
                Add to log
              </button>
            </form>
          </div>
        )}
      </div>
    </div>
  )
}
