import { describe, it, expect } from 'vitest'
import { isEmpty, isNotEmpty } from '../src/typeCheck'

describe('isEmpty', () => {
  it('should return true for null and undefined', () => {
    expect(isEmpty(null)).toBe(true)
    expect(isEmpty(undefined)).toBe(true)
  })

  it('should return false for 0, false', () => {
    expect(isEmpty(0)).toBe(false)
    expect(isEmpty(false)).toBe(false)
  })

  it('should return true for empty string', () => {
    expect(isEmpty('')).toBe(true)
  })

  it('should return false for non-empty string', () => {
    expect(isEmpty('hello')).toBe(false)
  })

  it('should return true for empty array', () => {
    expect(isEmpty([])).toBe(true)
  })

  it('should return false for non-empty array', () => {
    expect(isEmpty([1, 2])).toBe(false)
  })

  it('should return true for empty object', () => {
    expect(isEmpty({})).toBe(true)
  })

  it('should return false for non-empty object', () => {
    expect(isEmpty({ key: 'value' })).toBe(false)
  })

  it('should return false for Date object', () => {
    expect(isEmpty(new Date())).toBe(false)
  })

  it('should return false for number', () => {
    expect(isEmpty(42)).toBe(false)
  })
})

describe('isNotEmpty', () => {
  it('should return opposite of isEmpty', () => {
    expect(isNotEmpty(null)).toBe(false)
    expect(isNotEmpty('hello')).toBe(true)
    expect(isNotEmpty(0)).toBe(true)
    expect(isNotEmpty([])).toBe(false)
    expect(isNotEmpty({})).toBe(false)
  })
})
