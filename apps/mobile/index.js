import { registerRootComponent } from 'expo'
import React, { useEffect, useState } from 'react'
import { ScrollView, Text, View } from 'react-native'
import { colors, messages, money, remaining, sampleMenu } from '@nutri/shared'

const t = messages.vi
const card = { backgroundColor: 'white', padding: 20, borderRadius: 16, marginBottom: 12 }
function App() {
  const [menu, setMenu] = useState()
  useEffect(() => {
    sampleMenu(process.env.EXPO_PUBLIC_API_URL || 'http://10.0.2.2:5080')
      .then(setMenu).catch(() => setMenu(null))
  }, [])

  return <ScrollView style={{ backgroundColor: colors.background }}
    contentContainerStyle={{ paddingHorizontal: 20, paddingVertical: 64 }}>
    <Text style={{ color: colors.accent }}>NutriSmart</Text>
    <Text style={{ fontSize: 32, color: colors.text, marginVertical: 16 }}>{t.title}</Text>
    {menu ? <>
      <Text style={{ ...card, backgroundColor: colors.budget, fontSize: 20 }}>
        {t.left} {money(remaining(menu))} / {money(menu.budgetVnd)}
      </Text>
      {menu.meals.map(meal => <View key={meal.name} style={card}>
        <Text style={{ fontSize: 18, color: colors.text }}>{meal.name}</Text>
        <Text>{meal.kcal} kcal · {money(meal.priceVnd)}</Text>
      </View>)}
      <Text>{t.sample} · {menu.updatedAt}</Text>
    </> : <Text>{menu === null ? t.error : t.loading}</Text>}
  </ScrollView>
}
registerRootComponent(App)
