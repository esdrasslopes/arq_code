import { Pilot } from './Pilot'
import { SensorReading } from './SensorReading'
import { AlertRecord } from './AlertRecord'

export type FlightStatus = 'SCHEDULED' | 'IN_PROGRESS' | 'COMPLETED' | 'ABORTED'

export class Flight {
  private readings: SensorReading[] = []
  private alerts: AlertRecord[] = []
  private flightStatus: FlightStatus = 'SCHEDULED'

  constructor(
    readonly flightId: string,
    readonly flightDate: Date,
    readonly duration: string,
    readonly origin: string,
    readonly destination: string,
    readonly pilot: Pilot,
    readonly aircraftId: string,
  ) {}

  start(): void {
    this.flightStatus = 'IN_PROGRESS'
  }

  end(): void {
    this.flightStatus = 'COMPLETED'
  }

  addReading(reading: SensorReading): void {
    this.readings.push(reading)
  }

  addAlert(alert: AlertRecord): void {
    this.alerts.push(alert)
  }

  getReadings(): SensorReading[] {
    return [...this.readings]
  }

  getAlerts(): AlertRecord[] {
    return [...this.alerts]
  }

  get status(): FlightStatus {
    return this.flightStatus
  }
}
