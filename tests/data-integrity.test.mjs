import test from 'node:test'
import assert from 'node:assert/strict'
import { CROPS, formatCropLabel, GOVERNORATES, ROTATION_PLANS } from '../data/mockData.ts'

test('all 27 Egyptian governorates are present with valid Egypt coordinates and unique centers', () => {
  assert.equal(GOVERNORATES.length, 27)
  const seenIds = new Set()
  const seenCoords = new Set()

  for (const gov of GOVERNORATES) {
    assert.ok(!seenIds.has(gov.id), `Duplicate governorate id: ${gov.id}`)
    seenIds.add(gov.id)

    const [lat, lng] = gov.center
    assert.ok(lat >= 22 && lat <= 32, `Latitude out of Egypt bounds for ${gov.id}: ${lat}`)
    assert.ok(lng >= 25 && lng <= 37, `Longitude out of Egypt bounds for ${gov.id}: ${lng}`)

    const coordKey = `${lat.toFixed(4)},${lng.toFixed(4)}`
    assert.ok(!seenCoords.has(coordKey), `Duplicate governorate center coordinates for ${gov.id}: ${coordKey}`)
    seenCoords.add(coordKey)

    assert.ok(gov.districts.length >= 3, `Expected at least 3 districts for ${gov.id}`)
  }
})

test('all 9 crops have unique ids and valid water requirements', () => {
  assert.equal(CROPS.length, 9)
  const validWater = new Set(['low', 'medium', 'high'])
  const ids = new Set()

  for (const crop of CROPS) {
    assert.ok(!ids.has(crop.id), `Duplicate crop id: ${crop.id}`)
    ids.add(crop.id)
    assert.ok(validWater.has(crop.waterReq), `Invalid waterReq for ${crop.id}`)
    assert.ok(crop.seasons.length >= 1, `Missing seasons for ${crop.id}`)
  }
})

test('all 3 rotation plans have 3 seasons and valid 0-100 dimension scores', () => {
  assert.equal(ROTATION_PLANS.length, 3)
  for (const plan of ROTATION_PLANS) {
    assert.equal(plan.seasons.length, 3)
    for (const key of ['water', 'soil', 'productivity']) {
      const value = plan.scores[key]
      assert.ok(value >= 0 && value <= 100, `Invalid ${key} score for ${plan.id}: ${value}`)
    }
  }
})

test('formatCropLabel translates known keys and strips custom other: prefix', () => {
  assert.equal(formatCropLabel('wheat'), 'قمح')
  assert.equal(formatCropLabel('fava-beans'), 'فول بلدي')
  assert.equal(formatCropLabel('other:بصل'), 'بصل')
  assert.equal(formatCropLabel('other:'), 'محصول آخر')
  assert.equal(formatCropLabel(''), '')
})
