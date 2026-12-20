import { describe, expect, test } from 'vitest'
import { findCopyViolations } from './copyRules'
import { slugify } from './slug'

describe('findCopyViolations', () => {
  test('passes clean prose', () => {
    expect(findCopyViolations('Built pipelines on Databricks.')).toEqual([])
  })
  test('flags an em dash', () => {
    expect(findCopyViolations('a — b')).toContain('em dash')
  })
  test('flags an en dash', () => {
    expect(findCopyViolations('2016 – 2020')).toContain('en dash')
  })
  test('flags a semicolon', () => {
    expect(findCopyViolations('one; two')).toContain('semicolon')
  })
  test('flags hyphenated words', () => {
    expect(findCopyViolations('data-driven work')).toContain('hyphenated words: data-driven')
  })
  test('flags contractions with curly apostrophes', () => {
    expect(findCopyViolations('I don’t')).toContain('contraction: don’t')
  })
  test('flags contractions with straight apostrophes', () => {
    expect(findCopyViolations("it's done")).toContain("contraction: it's")
  })
  test('allows possessives and plus', () => {
    expect(findCopyViolations("Rishi's work, 6+ years")).toEqual([])
  })
})

describe('slugify', () => {
  test('lower cases and joins words with single hyphens', () => {
    expect(slugify('Maven Toys Dashboard  (Advanced)!')).toBe('maven-toys-dashboard-advanced')
  })
})
