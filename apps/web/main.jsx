import React, { useEffect, useState } from 'react'
import { createRoot } from 'react-dom/client'
import { colors, messages, money, remaining, sampleMenu } from '@nutri/shared'

const t = messages.vi
const card = { background: 'white', padding: 20, borderRadius: 16, marginBottom: 12 }
function App() {
  const [menu, setMenu] = useState()
  useEffect(() => {
    sampleMenu(import.meta.env.VITE_API_URL || 'http://localhost:5080')
      .then(setMenu).catch(() => setMenu(null))
  }, [])

  return <main style={{ background: colors.background, color: colors.text, font: '16px system-ui', minHeight: '100vh' }}>
    <section style={{ maxWidth: 560, margin: 'auto', padding: '48px 20px' }}>
      <strong style={{ color: colors.accent }}>NutriSmart</strong>
      <h1>{t.title}</h1>
      {menu ? <>
        <h2 style={{ ...card, background: colors.budget }}>{t.left} {money(remaining(menu))} / {money(menu.budgetVnd)}</h2>
        {menu.meals.map(meal => <article key={meal.name} style={card}>
          <strong>{meal.name}</strong><span style={{ float: 'right' }}>{money(meal.priceVnd)}</span>
          <div>{meal.kcal} kcal</div>
        </article>)}
        <small>{t.sample} · {menu.updatedAt}</small>
      </> : menu === null ? t.error : t.loading}
    </section>
  </main>
}
createRoot(document.getElementById('root')).render(<App />)
