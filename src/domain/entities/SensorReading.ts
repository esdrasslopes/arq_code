export interface SensorReading {
  readonly timestamp: Date
  readonly sensorId: string
  readonly angleValue: number
  readonly validationStatus: string
}
