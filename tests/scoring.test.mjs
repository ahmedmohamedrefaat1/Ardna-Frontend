import test from 'node:test'
import assert from 'node:assert/strict'
import { calculateScore, rankPlans } from '../lib/scoring.ts'
import { PRIORITY_WEIGHTS, ROTATION_PLANS } from '../data/mockData.ts'

test('all priority weight sets sum to 1.0', () => {
  for (const [priority, weights] of Object.entries(PRIORITY_WEIGHTS)) {
    const total = weights.water + weights.soil + weights.productivity
    assert.ok(
      Math.abs(total - 1) < 1e-9,
      `Expected weights for "${priority}" to sum to 1.0, got ${total}`
    )
  }
})

test('water priority ranks Plan A first with expected rounded scores', () => {
  const ranked = rankPlans(ROTATION_PLANS, 'water')
  assert.deepEqual(
    ranked.map((plan) => [plan.id, plan.score, plan.rank]),
    [
      ['plan-a', 80, 1],
      ['plan-b', 73, 2],
      ['plan-c', 62, 3],
    ]
  )
})

test('soil priority ranks Plan B first', () => {
  const ranked = rankPlans(ROTATION_PLANS, 'soil')
  assert.equal(ranked[0].id, 'plan-b')
  assert.equal(ranked[0].score, 81)
  assert.equal(ranked[0].rank, 1)
})

test('productivity priority ranks Plan C first', () => {
  const ranked = rankPlans(ROTATION_PLANS, 'productivity')
  assert.equal(ranked[0].id, 'plan-c')
  assert.equal(ranked[0].score, 80)
  assert.equal(ranked[0].rank, 1)
})

test('balanced priority ranks Plan B first', () => {
  const ranked = rankPlans(ROTATION_PLANS, 'balanced')
  assert.equal(ranked[0].id, 'plan-b')
  assert.equal(ranked[0].score, 77)
  assert.equal(ranked[0].rank, 1)
})

test('calculateScore returns integer values within [0, 100]', () => {
  for (const priority of Object.keys(PRIORITY_WEIGHTS)) {
    for (const plan of ROTATION_PLANS) {
      const score = calculateScore(plan, priority)
      assert.ok(Number.isInteger(score), `Score should be an integer, got ${score}`)
      assert.ok(score >= 0 && score <= 100, `Score out of bounds: ${score}`)
    }
  }
})
