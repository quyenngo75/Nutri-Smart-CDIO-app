import test from 'node:test'
import assert from 'node:assert/strict'
import { remaining } from './index.js'

test('Tính số dư và giữ phần vượt ngân sách', () => {
  const meals = [12000, 18000, 18000].map(priceVnd => ({ priceVnd }))
  assert.equal(remaining({ budgetVnd: 60000, meals }), 12000)
  assert.equal(remaining({ budgetVnd: 45000, meals }), -3000)
})
