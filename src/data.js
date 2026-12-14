export const WEEKLY_PLAN = [
  { day: 'Mon', type: 'gym', label: 'Full Body A', focus: 'Push' },
  { day: 'Tue', type: 'rest', label: 'Rest', focus: null },
  { day: 'Wed', type: 'cardio', label: 'Cardio', focus: 'Cycle / Run' },
  { day: 'Thu', type: 'gym', label: 'Full Body B', focus: 'Pull' },
  { day: 'Fri', type: 'rest', label: 'Rest', focus: null },
  { day: 'Sat', type: 'cardio', label: 'Cardio', focus: 'Cycle / Run' },
  { day: 'Sun', type: 'rest', label: 'Rest', focus: null },
]

export const GYM_A = [
  {
    id: 'chest-press',
    name: 'Chest Press',
    sets: 3, reps: '10–12',
    muscles: ['chest'],
    tip: 'Keep your back flat, squeeze chest at the top.',
  },
  {
    id: 'shoulder-press',
    name: 'Shoulder Press',
    sets: 3, reps: '10–12',
    muscles: ['shoulders'],
    tip: "Don't lock elbows at the top. Control the descent.",
  },
  {
    id: 'incline-dumbbell',
    name: 'Incline Dumbbell Press',
    sets: 3, reps: '10',
    muscles: ['chest', 'shoulders'],
    tip: 'Set bench at 30–45°. Focus on upper chest stretch.',
  },
  {
    id: 'tricep-pushdown',
    name: 'Tricep Pushdown',
    sets: 3, reps: '12',
    muscles: ['triceps'],
    tip: 'Keep elbows pinned to your sides throughout.',
  },
  {
    id: 'leg-press',
    name: 'Leg Press',
    sets: 3, reps: '12',
    muscles: ['quads', 'glutes'],
    tip: "Don't lock knees at the top. Feet shoulder-width.",
  },
  {
    id: 'plank',
    name: 'Plank',
    sets: 3, reps: '30 sec',
    muscles: ['core'],
    tip: "Squeeze glutes and abs. Don't let hips sag.",
  },
]

export const GYM_B = [
  {
    id: 'lat-pulldown',
    name: 'Lat Pulldown',
    sets: 3, reps: '10–12',
    muscles: ['back'],
    tip: 'Pull to your upper chest. Lead with elbows.',
  },
  {
    id: 'seated-row',
    name: 'Seated Cable Row',
    sets: 3, reps: '10–12',
    muscles: ['back'],
    tip: 'Sit tall, pull to your belly. Squeeze shoulder blades.',
  },
  {
    id: 'dumbbell-row',
    name: 'Dumbbell Row',
    sets: 3, reps: '10 each',
    muscles: ['back', 'biceps'],
    tip: 'Support on bench. Row to your hip, not your chest.',
  },
  {
    id: 'bicep-curl',
    name: 'Bicep Curl',
    sets: 3, reps: '12',
    muscles: ['biceps'],
    tip: "Don't swing. Full range — all the way down.",
  },
  {
    id: 'goblet-squat',
    name: 'Goblet Squat',
    sets: 3, reps: '12',
    muscles: ['quads', 'glutes'],
    tip: 'Hold dumbbell at chest. Chest up, knees over toes.',
  },
  {
    id: 'leg-raises',
    name: 'Leg Raises',
    sets: 3, reps: '15',
    muscles: ['core'],
    tip: "Lower slowly. Don't let feet touch the floor.",
  },
]

export const FOOD_GUIDE = [
  // Breakfast
  { id: 'boiled-egg', name: 'Boiled Egg', cal: 70, protein: 6, category: 'breakfast', emoji: '🥚', serving: '1 egg' },
  { id: 'roti', name: 'Wheat Roti', cal: 80, protein: 2.5, category: 'breakfast', emoji: '🫓', serving: '1 roti (40g)' },
  { id: 'banana', name: 'Banana', cal: 90, protein: 1, category: 'breakfast', emoji: '🍌', serving: '1 medium' },
  { id: 'curd', name: 'Curd', cal: 60, protein: 3.5, category: 'breakfast', emoji: '🥛', serving: '100g' },
  { id: 'oats', name: 'Oats', cal: 150, protein: 5, category: 'breakfast', emoji: '🥣', serving: '50g dry' },
  { id: 'apple', name: 'Apple', cal: 80, protein: 0.5, category: 'breakfast', emoji: '🍎', serving: '1 medium' },

  // Lunch
  { id: 'dal', name: 'Dal', cal: 150, protein: 9, category: 'lunch', emoji: '🍲', serving: '1 cup cooked' },
  { id: 'rice', name: 'Rice', cal: 200, protein: 4, category: 'lunch', emoji: '🍚', serving: '1 cup cooked' },
  { id: 'sabzi', name: 'Sabzi', cal: 100, protein: 3, category: 'lunch', emoji: '🥦', serving: '1 serving' },
  { id: 'paneer', name: 'Paneer', cal: 265, protein: 18, category: 'lunch', emoji: '🧀', serving: '100g' },
  { id: 'tofu', name: 'Tofu', cal: 76, protein: 8, category: 'lunch', emoji: '🟨', serving: '100g' },
  { id: 'rajma', name: 'Rajma', cal: 215, protein: 13, category: 'lunch', emoji: '🫘', serving: '1 cup cooked' },
  { id: 'chana', name: 'Chana Curry', cal: 180, protein: 10, category: 'lunch', emoji: '🟤', serving: '1 cup cooked' },

  // Snacks
  { id: 'peanuts', name: 'Peanuts', cal: 115, protein: 5, category: 'snack', emoji: '🥜', serving: '20g handful' },
  { id: 'chana-dry', name: 'Roasted Chana', cal: 100, protein: 5, category: 'snack', emoji: '🟤', serving: '30g' },
  { id: 'mixed-nuts', name: 'Mixed Nuts', cal: 145, protein: 4, category: 'snack', emoji: '🌰', serving: '25g' },
  { id: 'orange', name: 'Orange', cal: 60, protein: 1, category: 'snack', emoji: '🍊', serving: '1 medium' },
  { id: 'cucumber', name: 'Cucumber', cal: 15, protein: 0.5, category: 'snack', emoji: '🥒', serving: '1 cup sliced' },

  // Dinner
  { id: 'chicken-breast', name: 'Chicken Breast', cal: 165, protein: 31, category: 'dinner', emoji: '🍗', serving: '150g cooked' },
  { id: 'chicken-curry', name: 'Chicken Curry', cal: 350, protein: 28, category: 'dinner', emoji: '🍛', serving: '1 serving' },
  { id: 'egg-curry', name: 'Egg Curry', cal: 220, protein: 14, category: 'dinner', emoji: '🥚', serving: '2 eggs' },
  { id: 'green-salad', name: 'Green Salad', cal: 30, protein: 1.5, category: 'dinner', emoji: '🥗', serving: '1 bowl' },
]

export const AVOID_FOODS = [
  { name: 'Vada Pav / Samosa', reason: 'Deep fried, 300–400 empty cal per piece', emoji: '🚫' },
  { name: 'Cold Drinks / Soda', reason: '~150 cal of pure sugar, no nutrition', emoji: '🥤' },
  { name: 'Biscuits & Cookies', reason: 'Maida + sugar + hidden fat, easy to overeat', emoji: '🍪' },
  { name: 'Chai (>1 tsp sugar)', reason: '3 cups/day = ~150 extra cal + sugar spikes', emoji: '☕' },
  { name: 'Fried Snacks', reason: 'Bhel puri, namkeen — oil-heavy, calorie dense', emoji: '🍟' },
  { name: 'White Bread / Pav', reason: 'Refined flour spikes blood sugar, low fibre', emoji: '🍞' },
  { name: 'Alcohol', reason: 'Empty calories, disrupts recovery & sleep', emoji: '🍺' },
  { name: 'Late night eating (after 9pm)', reason: 'Unused calories get stored as fat', emoji: '🌙' },
]

export const CALORIE_GOAL = 2100
export const PROTEIN_GOAL = 120
export const PARK_LAP_KM = 2.2
