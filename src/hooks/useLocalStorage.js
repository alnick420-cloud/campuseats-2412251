import { useEffect, useState } from 'react'

<<<<<<< HEAD
// Custom hook: works like useState, but the value is saved in localStorage
// so it survives a page refresh. A custom hook is just a function whose name starts with "use"
// and that calls other hooks.
=======
>>>>>>> 8d22b225de9b84a2ea6291d6f87543285b2e548d
export function useLocalStorage(key, initialValue) {
  const [value, setValue] = useState(() => {
    try {
      const saved = localStorage.getItem(key)
      return saved !== null ? JSON.parse(saved) : initialValue
    } catch {
<<<<<<< HEAD
      return initialValue
=======
      return initialValue          // bad/corrupt JSON → fall back
>>>>>>> 8d22b225de9b84a2ea6291d6f87543285b2e548d
    }
  })

  useEffect(() => {
    try {
      localStorage.setItem(key, JSON.stringify(value))
    } catch {
<<<<<<< HEAD
      // storage full or blocked: keep working in memory
=======
      // storage full or blocked: ignore, app still works
>>>>>>> 8d22b225de9b84a2ea6291d6f87543285b2e548d
    }
  }, [key, value])

  return [value, setValue]
<<<<<<< HEAD
}
=======
}
>>>>>>> 8d22b225de9b84a2ea6291d6f87543285b2e548d
