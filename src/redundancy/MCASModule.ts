import { CircuitBreaker } from '../validation/CircuitBreaker'

export class MCASModule {
  private readonly circuitBreaker: CircuitBreaker

  constructor(
    private readonly moduleName: string,
    private readonly sensorReadingValue: number,
    circuitBreaker?: CircuitBreaker,
  ) {
    this.circuitBreaker = circuitBreaker ?? new CircuitBreaker()
  }

  calculateAngle(): number | null {
    return this.circuitBreaker.validate(this.sensorReadingValue)
  }

  getModuleName(): string {
    return this.moduleName
  }
}
