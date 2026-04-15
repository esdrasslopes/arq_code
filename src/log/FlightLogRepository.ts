import { SensorReading } from '../domain/entities/SensorReading'
import { AlertRecord } from '../domain/entities/AlertRecord'
import { AuditRecord } from '../domain/entities/AuditRecord'
import { Flight } from '../domain/entities/Flight'

export class FlightLogRepository {
  private sensorReadings: SensorReading[] = []
  private alertRecords: AlertRecord[] = []
  private auditRecords: AuditRecord[] = []
  private flights: Flight[] = []

  connectDatabase(): boolean {
    return true
  }

  saveSensorReading(reading: SensorReading): void {
    this.sensorReadings.push(reading)
  }

  saveAlert(alert: AlertRecord): void {
    this.alertRecords.push(alert)
  }

  saveAudit(audit: AuditRecord): void {
    this.auditRecords.push(audit)
  }

  getAllReadings(): SensorReading[] {
    return [...this.sensorReadings]
  }

  getAllAlerts(): AlertRecord[] {
    return [...this.alertRecords]
  }

  getAllAudits(): AuditRecord[] {
    return [...this.auditRecords]
  }

  saveFlight(flight: Flight): void {
    this.flights.push(flight)
  }

  getAllFlights(): Flight[] {
    return [...this.flights]
  }

  getFlightById(flightId: string): Flight | undefined {
    return this.flights.find((flight) => flight.flightId === flightId)
  }
}
