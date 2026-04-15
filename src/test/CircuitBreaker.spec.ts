import { describe, it, expect, beforeEach } from 'vitest'
import { CircuitBreaker } from '../validation/CircuitBreaker'

describe('CircuitBreaker', () => {
  let circuitBreaker: CircuitBreaker

  beforeEach(() => {
    circuitBreaker = new CircuitBreaker()
  })

  it('should open the circuit after 3 consecutive out-of-range failures and block further reads', () => {
    circuitBreaker.validate(999)
    circuitBreaker.validate(999)
    circuitBreaker.validate(999)

    expect(circuitBreaker.isCircuitOpen).toBe(true)
    expect(circuitBreaker.validate(15)).toBeNull()
  })

  it('should return the angle value and reset failure count on a valid reading', () => {
    circuitBreaker.validate(999)
    circuitBreaker.validate(999)

    expect(circuitBreaker.validate(15)).toBe(15)
    expect(circuitBreaker.isCircuitOpen).toBe(false)
  })

  it('should compare two readings and return true only when both are in range', () => {
    expect(circuitBreaker.compareReadings(15, 16)).toBe(true)
    expect(circuitBreaker.compareReadings(999, 15)).toBe(false)
  })

  it('should close the circuit and resume accepting valid readings', () => {
    circuitBreaker.openCircuit()
    circuitBreaker.closeCircuit()

    expect(circuitBreaker.validate(30)).toBe(30)
  })
})
