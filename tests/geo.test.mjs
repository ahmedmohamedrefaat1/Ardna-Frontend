import test from 'node:test'
import assert from 'node:assert/strict'
import { buildFarm, calculatePolygonArea, formatArea, getPolygonCenter } from '../lib/geo.ts'
import { DEMO_FARM } from '../data/mockData.ts'

test('calculatePolygonArea returns 0 for fewer than 3 vertices', () => {
  assert.equal(calculatePolygonArea([]), 0)
  assert.equal(calculatePolygonArea([[31.03, 30.46]]), 0)
  assert.equal(calculatePolygonArea([[31.03, 30.46], [31.04, 30.47]]), 0)
})

test('demo farm polygon calculates realistic geodesic area (~16,740 m², ~3.98 feddans, 96 qirats)', () => {
  const area = calculatePolygonArea(DEMO_FARM.polygon)
  assert.ok(area > 16_500 && area < 17_000, `Unexpected area: ${area}`)

  const formatted = formatArea(area)
  assert.equal(formatted.squareMeters, DEMO_FARM.area_m2)
  assert.equal(formatted.feddans, DEMO_FARM.area_feddan)
  assert.equal(formatted.qirats, DEMO_FARM.area_qirat)
  assert.ok(formatted.feddans >= 3.9 && formatted.feddans <= 4.1)
  assert.equal(formatted.qirats, 96)
})

test('getPolygonCenter computes centroid and handles empty polygons with default fallback', () => {
  assert.deepEqual(getPolygonCenter([]), [31.034, 30.468])

  const center = getPolygonCenter([
    [30.0, 31.0],
    [30.0, 31.2],
    [30.2, 31.2],
    [30.2, 31.0],
  ])
  assert.ok(Math.abs(center[0] - 30.1) < 1e-9)
  assert.ok(Math.abs(center[1] - 31.1) < 1e-9)
})

test('buildFarm populates metadata and area units consistently', () => {
  const location = {
    governorate: 'البحيرة',
    district: 'دمنهور',
    village: 'قرية تجريبية',
    center: [31.03, 30.46],
  }
  const farm = buildFarm(location, DEMO_FARM.polygon, 'حقل اختبار')
  assert.equal(farm.name, 'حقل اختبار')
  assert.equal(farm.governorate, 'البحيرة')
  assert.equal(farm.district, 'دمنهور')
  assert.equal(farm.area_feddan, DEMO_FARM.area_feddan)
  assert.equal(farm.polygon.length, 4)
  assert.ok(farm.id.startsWith('farm-'))
})
