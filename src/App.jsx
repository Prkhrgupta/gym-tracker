import { useState } from 'react'
import { useLocalState } from './useStore'
import Today from './screens/Today'
import Workout from './screens/Workout'
import Journal from './screens/Journal'
import Guide from './screens/Guide'
import Progress from './screens/Progress'
import { Home, Dumbbell, UtensilsCrossed, BookOpen, TrendingUp } from 'lucide-react'

const NAV = [
  { id: 'today', label: 'Today', icon: Home },
  { id: 'workout', label: 'Workout', icon: Dumbbell },
  { id: 'journal', label: 'Journal', icon: UtensilsCrossed },
  { id: 'guide', label: 'Guide', icon: BookOpen },
  { id: 'progress', label: 'Progress', icon: TrendingUp },
]

export default function App() {
  const [screen, setScreen] = useState('today')
  const [workoutDay, setWorkoutDay] = useState(null) // day name like 'Mon'
  const [foodLog, setFoodLog] = useLocalState('foodLog', {})
  const [workoutLog, setWorkoutLog] = useLocalState('workoutLog', {})
  const [weightLog, setWeightLog] = useLocalState('weightLog', {})

  function goToWorkoutDay(day) {
    setWorkoutDay(day)
    setScreen('workout')
  }

  function renderScreen() {
    switch (screen) {
      case 'today':
        return (
          <Today
            foodLog={foodLog}
            workoutLog={workoutLog}
            onNavigate={setScreen}
            onDaySelect={goToWorkoutDay}
          />
        )
      case 'workout':
        return (
          <Workout
            workoutLog={workoutLog}
            setWorkoutLog={setWorkoutLog}
            initialDay={workoutDay}
          />
        )
      case 'journal':
        return <Journal foodLog={foodLog} setFoodLog={setFoodLog} />
      case 'guide':
        return <Guide />
      case 'progress':
        return <Progress weightLog={weightLog} setWeightLog={setWeightLog} workoutLog={workoutLog} />
      default:
        return null
    }
  }

  return (
    <div className="bg-gray-900 min-h-screen text-white flex flex-col max-w-md mx-auto relative">
      <div className="flex-1 overflow-y-auto pb-20">
        {renderScreen()}
      </div>

      <nav className="fixed bottom-0 left-0 right-0 max-w-md mx-auto bg-gray-900 border-t border-gray-800 px-2 py-2 z-50">
        <div className="flex">
          {NAV.map(({ id, label, icon: Icon }) => {
            const active = screen === id
            return (
              <button
                key={id}
                onClick={() => { setScreen(id); if (id === 'workout') setWorkoutDay(null) }}
                className={`flex-1 flex flex-col items-center gap-0.5 py-1 rounded-xl transition-colors
                  ${active ? 'text-orange-400' : 'text-gray-500 hover:text-gray-300'}`}
              >
                <Icon size={20} strokeWidth={active ? 2.5 : 1.5} />
                <span className="text-xs">{label}</span>
              </button>
            )
          })}
        </div>
      </nav>
    </div>
  )
}
