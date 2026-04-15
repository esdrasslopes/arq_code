import { describe, it, expect } from 'vitest'
import { Flight } from '../domain/entities/Flight'
import { Pilot } from '../domain/entities/Pilot'
import { Aircraft } from '../domain/entities/Aircraft'
import { SensorReading } from '../domain/entities/SensorReading'
import { VotingSystem } from '../redundancy/VotingSystem'
import { MCASModule } from '../redundancy/MCASModule'
import { SensorAoAService } from '../sensors/SensorAoAService'
import { FlightLogRepository } from '../log/FlightLogRepository'

describe('Flight', () => {
  it('should manage its lifecycle: SCHEDULED → IN_PROGRESS → COMPLETED', () => {
    const pilot = new Pilot('plt-001', 'Yared Getachew', 'LIC-ET-001', 8122, 'ATPL')
    const flight = new Flight('fl-ET302', new Date(), '00:06', 'Addis Ababa', 'Nairobi', pilot, 'ac-001')

    expect(flight.status).toBe('SCHEDULED')
    flight.start()
    expect(flight.status).toBe('IN_PROGRESS')
    flight.end()
    expect(flight.status).toBe('COMPLETED')
  })

  it('should accumulate sensor readings and alerts during flight', () => {
    const pilot = new Pilot('plt-001', 'Yared Getachew', 'LIC-ET-001', 8122, 'ATPL')
    const flight = new Flight('fl-ET302', new Date(), '00:06', 'Addis Ababa', 'Nairobi', pilot, 'ac-001')
    flight.start()

    flight.addReading({ timestamp: new Date(), sensorId: 'sensor-aoa-1', angleValue: 15, validationStatus: 'valid' })
    flight.addAlert({ timestamp: new Date(), alertType: 'WARNING', alertMessage: 'Sensor AoA failure detected' })

    expect(flight.getReadings()).toHaveLength(1)
    expect(flight.getAlerts()).toHaveLength(1)
  })

  it('Simulation — ET302: full flight with VotingSystem, Aircraft and FlightLogRepository', () => {
    const aircraft = new Aircraft('ac-001', 'Boeing 737 MAX 8', 'SN-ET001', 'Ethiopian Airlines', new Date('2018-11-01'))
    aircraft.addSensor('sensor-aoa-1')
    aircraft.addSensor('sensor-aoa-2')
    aircraft.addSensor('sensor-aoa-3')

    const pilot = new Pilot('plt-001', 'Yared Getachew', 'LIC-ET-001', 8122, 'ATPL')

    const flight = new Flight('fl-ET302', new Date('2019-03-10'), '00:06', 'Addis Ababa', 'Nairobi', pilot, aircraft.aircraftId)
    aircraft.addFlight(flight.flightId)
    flight.start()

    const sensors = aircraft.getSensorIds().map((id) => new SensorAoAService(id))
    const votingSystem = new VotingSystem(
      sensors.map((s, i) => new MCASModule(s.getSensorStatus(), [15, 16, 15][i])),
    )
    const angleResult = votingSystem.vote()

    const reading: SensorReading = {
      timestamp: new Date(),
      sensorId: aircraft.getSensorIds()[0],
      angleValue: angleResult!,
      validationStatus: 'valid',
    }
    flight.addReading(reading)
    flight.end()

    const repository = new FlightLogRepository()
    repository.saveFlight(flight)

    const saved = repository.getFlightById('fl-ET302')!
    expect(saved.status).toBe('COMPLETED')
    expect(saved.getReadings()[0].angleValue).toBeCloseTo((15 + 16 + 15) / 3, 5)
    expect(aircraft.getFlightIds()).toContain('fl-ET302')
  })

  it('Simulation — JT610: all sensors faulty → MCAS deactivated, pilot assumes control', () => {
    const aircraft = new Aircraft('ac-002', 'Boeing 737 MAX 8', 'SN-JT001', 'Lion Air', new Date('2017-08-15'))
    aircraft.addSensor('sensor-aoa-1')
    aircraft.addSensor('sensor-aoa-2')
    aircraft.addSensor('sensor-aoa-3')

    const pilot = new Pilot('plt-002', 'Bhavye Suneja', 'LIC-JT-001', 6028, 'ATPL')
    const flight = new Flight('fl-JT610', new Date('2018-10-29'), '00:13', 'Jakarta', 'Pangkal Pinang', pilot, aircraft.aircraftId)
    aircraft.addFlight(flight.flightId)
    flight.start()

    const votingSystem = new VotingSystem([
      new MCASModule('Module A', 999),
      new MCASModule('Module B', 999),
      new MCASModule('Module C', 999),
    ])

    expect(votingSystem.vote()).toBeNull()

    flight.addAlert({ timestamp: new Date(), alertType: 'CRITICAL', alertMessage: 'CRITICAL: Insufficient valid sensors — MCAS deactivated, pilot assumes control' })

    expect(flight.getAlerts()[0].alertType).toBe('CRITICAL')
  })
})
