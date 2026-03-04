import { useState, useEffect, useRef } from 'react'

const MODES = {
  pomodoro: { label: 'Pomodoro', minutes: 25 },
  shortBreak: { label: 'Short Break', minutes: 5 },
}

function App() {
  const [mode, setMode] = useState('pomodoro')
  const [secondsLeft, setSecondsLeft] = useState(MODES.pomodoro.minutes * 60)
  const [running, setRunning] = useState(false)
  const intervalRef = useRef(null)

  useEffect(() => {
    if (running) {
      intervalRef.current = setInterval(() => {
        setSecondsLeft((s) => {
          if (s <= 1) {
            clearInterval(intervalRef.current)
            setRunning(false)
            return 0
          }
          return s - 1
        })
      }, 1000)
    }
    return () => clearInterval(intervalRef.current)
  }, [running])

  const switchMode = (newMode) => {
    clearInterval(intervalRef.current)
    setRunning(false)
    setMode(newMode)
    setSecondsLeft(MODES[newMode].minutes * 60)
  }

  const reset = () => {
    clearInterval(intervalRef.current)
    setRunning(false)
    setSecondsLeft(MODES[mode].minutes * 60)
  }

  const minutes = String(Math.floor(secondsLeft / 60)).padStart(2, '0')
  const seconds = String(secondsLeft % 60).padStart(2, '0')

  return (
    <div
      className="bg-white min-h-screen flex items-center justify-center"
    >
      <div className="bg-gray-100 rounded-2xl p-10 text-center text-gray-800 w-96">
        {/* Mode tabs */}
        <div className="flex gap-2 justify-center mb-8">
          {Object.entries(MODES).map(([key, { label }]) => (
            <button
              key={key}
              onClick={() => switchMode(key)}
              className={`px-4 py-2 rounded-lg text-sm font-semibold transition ${
                mode === key ? 'bg-gray-300' : 'hover:bg-gray-200'
              }`}
            >
              {label}
            </button>
          ))}
        </div>

        {/* Timer */}
        <div className="text-8xl font-bold font-mono tracking-wider mb-8">
          {minutes}:{seconds}
        </div>

        {/* Controls */}
        <div className="flex gap-4 justify-center">
          <button
            onClick={() => setRunning(!running)}
            className="bg-gray-800 text-white px-8 py-3 rounded-xl text-lg font-bold"
          >
            {running ? 'Pause' : 'Start'}
          </button>
          <button
            onClick={reset}
            className="bg-gray-200 px-6 py-3 rounded-xl text-lg font-semibold"
          >
            Reset
          </button>
        </div>
      </div>
    </div>
  )
}

export default App
