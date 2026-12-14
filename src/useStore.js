import { useState, useEffect } from 'react'

function load(key, fallback) {
  try {
    const v = localStorage.getItem(key)
    return v ? JSON.parse(v) : fallback
  } catch {
    return fallback
  }
}

function save(key, value) {
  localStorage.setItem(key, JSON.stringify(value))
}

export function useLocalState(key, fallback) {
  const [state, setState] = useState(() => load(key, fallback))
  useEffect(() => { save(key, state) }, [key, state])
  return [state, setState]
}

// dateKey: 'YYYY-MM-DD'
export function todayKey() {
  return new Date().toISOString().slice(0, 10)
}
