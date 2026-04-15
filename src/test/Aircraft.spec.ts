import { describe, it, expect } from 'vitest'
import { Aircraft } from '../domain/entities/Aircraft'

describe('Aircraft', () => {
  it('should store all properties and manage its sensor IDs', () => {
    const aircraft = new Aircraft('ac-001', 'Boeing 737 MAX 8', 'SN-AA001', 'Lion Air', new Date('2017-05-01'))
    aircraft.addSensor('sensor-aoa-1')
    aircraft.addSensor('sensor-aoa-2')

    expect(aircraft.model).toBe('Boeing 737 MAX 8')
    expect(aircraft.airline).toBe('Lion Air')
    expect(aircraft.getSensorIds()).toEqual(['sensor-aoa-1', 'sensor-aoa-2'])
  })

  it('should track flight IDs associated with the aircraft', () => {
    const aircraft = new Aircraft('ac-001', 'Boeing 737 MAX 8', 'SN-AA001', 'Lion Air', new Date())
    aircraft.addFlight('fl-JT610')
    aircraft.addFlight('fl-ET302')

    expect(aircraft.getFlightIds()).toContain('fl-JT610')
    expect(aircraft.getFlightIds()).toContain('fl-ET302')
  })
})
