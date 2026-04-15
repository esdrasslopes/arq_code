import { ISensorStrategy } from '../domain/interfaces/ISensorStrategy'
import { TwoSensorsStrategy } from './strategies/TwoSensorsStrategy'
import { OneSensorStrategy } from './strategies/OneSensorStrategy'
import { NoSensorStrategy } from './strategies/NoSensorStrategy'

export class MCASController {
  private currentStrategy: ISensorStrategy
  private isOverrideActive: boolean = false

  constructor() {
    this.currentStrategy = new NoSensorStrategy()
  }

  adjustStability(firstSensorValue: number | null, secondSensorValue: number | null): number | null {
    if (this.isOverrideActive) return null

    const validSensorValues = [firstSensorValue, secondSensorValue].filter(
      (value): value is number => value !== null,
    )

    if (validSensorValues.length >= 2) {
      this.currentStrategy = new TwoSensorsStrategy()
      return this.currentStrategy.calculate(validSensorValues[0], validSensorValues[1])
    }

    if (validSensorValues.length === 1) {
      this.currentStrategy = new OneSensorStrategy()
      return this.currentStrategy.calculate(validSensorValues[0])
    }

    this.currentStrategy = new NoSensorStrategy()
    return this.currentStrategy.calculate()
  }

  receiveOverride(overrideActive: boolean): void {
    this.isOverrideActive = overrideActive
  }

  get activeStrategy(): ISensorStrategy {
    return this.currentStrategy
  }
}
