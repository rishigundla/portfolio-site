import fs from 'node:fs'
import { expect, test } from 'vitest'
import { logoFor, LOGO, thumbFor } from './logos'
import { projects } from '../data/projects'

test('maps every tool name used in project tags', () => {
  expect(logoFor('Databricks')).toBe('/logos/databricks.svg')
  expect(logoFor('PySpark')).toBe('/logos/spark.svg')
  expect(logoFor('Power BI')).toBe('/logos/power-bi.svg')
  expect(logoFor('Tableau')).toBe('/logos/tableau.svg')
  expect(logoFor('Figma')).toBe('/logos/figma.svg')
  expect(logoFor('SQL')).toBeNull()
  expect(logoFor('Alteryx')).toBeNull()
})

test('every logo file exists', () => {
  for (const p of Object.values(LOGO)) expect(fs.existsSync(`public${p}`), p).toBe(true)
})

test('every project has a committed thumbnail', () => {
  for (const p of projects) expect(fs.existsSync(`public${thumbFor(p)}`), p.slug).toBe(true)
})
