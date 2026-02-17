import { useState } from 'react'
import './App.css'
import { moons, planets } from './mockData/data'

function getMoonSlotIndex(moonId: number, planetId: number): number {
  const planetMoons = moons
    .filter((m) => m.planetId === planetId)
    .sort((a, b) => a.id - b.id)
  return planetMoons.findIndex((m) => m.id === moonId)
}

function App() {
  const [ringSlots, setRingSlots] = useState<Record<number, boolean[]>>(() => {
    const r: Record<number, boolean[]> = {}
    planets.forEach((p) => {
      const count = moons.filter((m) => m.planetId === p.id).length
      r[p.id] = Array(count).fill(false)
    })
    return r
  })

  const handleMoonClick = (moonId: number, planetId: number) => {
    const slotIndex = getMoonSlotIndex(moonId, planetId)
    if (slotIndex < 0) return
    setRingSlots((prev) => {
      const slots = prev[planetId] ?? []
      const next = [...slots]
      next[slotIndex] = !slots[slotIndex]
      return { ...prev, [planetId]: next }
    })
  }

  const handleRingClick = (planetId: number, slotIndex: number) => {
    setRingSlots((prev) => {
      const slots = prev[planetId] ?? []
      if (!slots[slotIndex]) return prev
      const next = [...slots]
      next[slotIndex] = false
      return { ...prev, [planetId]: next }
    })
  }

  return (
    <>
      <div className="planets-moons">
        {planets.map((planet) => {
          const slots = ringSlots[planet.id] ?? []
          const count = slots.filter(Boolean).length
          return (
            <div className="planet-system" key={planet.id}>
              <div className="planet-wrapper">
                {slots.map((filled, i) =>
                  filled ? (
                    <div
                      key={i}
                      className="planet-ring"
                      style={{
                        width: 100 + (i + 1) * 12,
                        height: 100 + (i + 1) * 12,
                      }}
                      onClick={() => handleRingClick(planet.id, i)}
                      role="button"
                      tabIndex={0}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter' || e.key === ' ') {
                          e.preventDefault()
                          handleRingClick(planet.id, i)
                        }
                      }}
                      title="Click to remove ring"
                      aria-label="Remove ring"
                    />
                  ) : null
                )}
                <div className="planet">
                  {planet.title} <span className="planet-count">{count}</span>
                </div>
              </div>
              <div className="moons">
                {moons.map((moon) => {
                  if (moon.planetId !== planet.id) return null
                  const slotIndex = getMoonSlotIndex(moon.id, planet.id)
                  const clicked = slotIndex >= 0 && slots[slotIndex]
                  return (
                    <div key={moon.id}>
                      <div
                        className={`moon ${clicked ? 'moon--clicked' : ''}`}
                        onClick={() => handleMoonClick(moon.id, planet.id)}
                        role="button"
                        tabIndex={0}
                        onKeyDown={(e) => {
                          if (e.key === 'Enter' || e.key === ' ') {
                            e.preventDefault()
                            handleMoonClick(moon.id, planet.id)
                          }
                        }}
                        title={clicked ? 'Click to remove ring' : 'Click to add ring'}
                      >
                        {moon.title}
                      </div>
                    </div>
                  )
                })}
              </div>
            </div>
          )
        })}
      </div>
    </>
  )
}

export default App
