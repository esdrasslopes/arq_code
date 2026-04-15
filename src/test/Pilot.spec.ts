import { describe, it, expect } from 'vitest'
import { Pilot } from '../domain/entities/Pilot'

describe('Pilot', () => {
  it('should store all properties correctly', () => {
    const pilot = new Pilot('plt-001', 'Yared Getachew', 'LIC-ET-001', 8122, 'ATPL')

    expect(pilot.pilotId).toBe('plt-001')
    expect(pilot.name).toBe('Yared Getachew')
    expect(pilot.licenseNumber).toBe('LIC-ET-001')
    expect(pilot.flightHours).toBe(8122)
    expect(pilot.certificationLevel).toBe('ATPL')
  })
})
