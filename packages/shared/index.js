export const colors = { background: '#FAF8F1', text: '#19362B', accent: '#216344', budget: '#FFE1C7' }
export const messages = {
  vi: { title: 'Hôm nay', left: 'Còn', sample: 'Giá mẫu', error: 'Không tải được thực đơn', loading: 'Đang tải…' },
  en: { title: 'Today', left: 'Remaining', sample: 'Sample prices', error: 'Menu unavailable', loading: 'Loading…' }
}

export function remaining({ budgetVnd, meals }) {
  return budgetVnd - meals.reduce((sum, meal) => sum + meal.priceVnd, 0)
}

export function money(value, locale = 'vi-VN') {
  return new Intl.NumberFormat(locale, { style: 'currency', currency: 'VND' }).format(value)
}

export async function sampleMenu(url) {
  const response = await fetch(url.replace(/\/$/, '') + '/api/menu/sample')
  if (!response.ok) throw new Error(String(response.status))
  return response.json()
}
