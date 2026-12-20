import { expect, test } from 'vitest'
import { linkKind, LINK_LABEL } from './projectLink'

test('names the destination from the host', () => {
  expect(linkKind('https://github.com/rishigundla/x')).toBe('github')
  expect(linkKind('https://app.powerbi.com/view?r=1')).toBe('dashboard')
  expect(linkKind('https://public.tableau.com/app/profile/x')).toBe('dashboard')
  expect(linkKind('https://example.com/a')).toBe('external')
  expect(linkKind(undefined)).toBe('none')
  expect(linkKind('not a url')).toBe('none')
  expect(LINK_LABEL).toEqual({ github: 'GitHub', dashboard: 'Live dashboard', external: 'View project' })
})
