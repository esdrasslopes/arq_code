export class SensorAoAService {
  constructor(private readonly sensorId: string) {}

  readAngle(): number {
    return Math.random() * 100 - 10
  }

  getSensorStatus(): string {
    return `Sensor ${this.sensorId}: operational`
  }
}
