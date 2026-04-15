import { ISensorStrategy } from '../../domain/interfaces/ISensorStrategy'

export class TwoSensorsStrategy implements ISensorStrategy {
  calculate(firstSensorValue: number, secondSensorValue: number): number {
    return (firstSensorValue + secondSensorValue) / 2
  }
}
