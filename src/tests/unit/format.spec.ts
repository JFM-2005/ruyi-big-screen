import { describe, it, expect } from 'vitest'
import { formatNumber, formatPercent, formatCompact, formatTime } from '@/utils/format'

describe('format utils', () => {
  it('formatNumber should format with locale', () => {
    expect(formatNumber(128456)).toBe('128,456')
    expect(formatNumber(98.6, 1)).toBe('98.6')
  })

  it('formatNumber should handle invalid values', () => {
    expect(formatNumber(Number.NaN)).toBe('--')
  })

  it('formatPercent should add sign and percent', () => {
    expect(formatPercent(12.5)).toBe('+12.5%')
    expect(formatPercent(-2.1)).toBe('-2.1%')
  })

  it('formatCompact should convert large numbers', () => {
    expect(formatCompact(128456)).toBe('12.8万')
    expect(formatCompact(999)).toBe('999')
  })

  it('formatTime should return formatted datetime string', () => {
    const date = new Date(2026, 6, 7, 14, 30, 45)
    expect(formatTime(date)).toBe('2026-07-07 14:30:45')
  })
})
