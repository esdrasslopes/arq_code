export class Aircraft {
  private sensorIds: string[] = []
  private flightIds: string[] = []

  constructor(
    readonly aircraftId: string,
    readonly model: string,
    readonly serialNumber: string,
    readonly airline: string,
    readonly manufactureDate: Date,
  ) {}

  addSensor(sensorId: string): void {
    this.sensorIds.push(sensorId)
  }

  addFlight(flightId: string): void {
    this.flightIds.push(flightId)
  }

  getSensorIds(): string[] {
    return [...this.sensorIds]
  }

  getFlightIds(): string[] {
    return [...this.flightIds]
  }
}
