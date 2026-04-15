import { describe, it, expect, beforeEach } from 'vitest'
import { FlightLogRepository } from '../log/FlightLogRepository'
import { Flight } from '../domain/entities/Flight'
import { Pilot } from '../domain/entities/Pilot'

describe('FlightLogRepository', () => {
  let repository: FlightLogRepository

  beforeEach(() => {
    repository = new FlightLogRepository()
    repository.connectDatabase()
  })

  it('should save and retrieve a sensor reading', () => {
    repository.saveSensorReading({ timestamp: new Date(), sensorId: 'sensor-aoa-1', angleValue: 15, validationStatus: 'valid' })

    const readings = repository.getAllReadings()
    expect(readings).toHaveLength(1)
    expect(readings[0].sensorId).toBe('sensor-aoa-1')
  })

  it('should save and retrieve an alert record', () => {
    repository.saveAlert({ timestamp: new Date(), alertType: 'CRITICAL', alertMessage: 'Sensor AoA failure detected' })

    const alerts = repository.getAllAlerts()
    expect(alerts).toHaveLength(1)
    expect(alerts[0].alertType).toBe('CRITICAL')
  })

  it('should save and retrieve an audit record', () => {
    repository.saveAudit({ timestamp: new Date(), action: 'PILOT_OVERRIDE', actionDetail: 'Pilot activated manual override' })

    const audits = repository.getAllAudits()
    expect(audits).toHaveLength(1)
    expect(audits[0].action).toBe('PILOT_OVERRIDE')
  })

  it('should save, retrieve and find a flight by ID', () => {
    const pilot = new Pilot('plt-001', 'Yared Getachew', 'LIC-ET-001', 8122, 'ATPL')
    const flight = new Flight('fl-ET302', new Date(), '00:06', 'Addis Ababa', 'Nairobi', pilot, 'ac-001')

    repository.saveFlight(flight)

    expect(repository.getAllFlights()).toHaveLength(1)
    expect(repository.getFlightById('fl-ET302')!.pilot.name).toBe('Yared Getachew')
    expect(repository.getFlightById('non-existent')).toBeUndefined()
  })
})
