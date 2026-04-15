const MAX_FAILURE_COUNT = 3
const VALID_ANGLE_MIN = -10
const VALID_ANGLE_MAX = 90

export class CircuitBreaker {
  private isOpen: boolean = false
  private failureCount: number = 0

  validate(sensorValue: number): number | null {
    if (this.isOpen) return null

    const isOutOfRange = sensorValue < VALID_ANGLE_MIN || sensorValue > VALID_ANGLE_MAX
    if (isOutOfRange) {
      this.failureCount++
      if (this.failureCount >= MAX_FAILURE_COUNT) {
        this.openCircuit()
      }
      return null
    }

    this.failureCount = 0
    return sensorValue
  }

  compareReadings(firstValue: number, secondValue: number): boolean {
    const firstIsValid = firstValue >= VALID_ANGLE_MIN && firstValue <= VALID_ANGLE_MAX
    const secondIsValid = secondValue >= VALID_ANGLE_MIN && secondValue <= VALID_ANGLE_MAX
    return firstIsValid && secondIsValid
  }

  openCircuit(): void {
    this.isOpen = true
  }

  closeCircuit(): void {
    this.isOpen = false
    this.failureCount = 0
  }

  get isCircuitOpen(): boolean {
    return this.isOpen
  }

  reset(): void {
    this.closeCircuit()
  }
}
