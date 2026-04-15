import { ISensorStrategy } from '../../domain/interfaces/ISensorStrategy'

export class OneSensorStrategy implements ISensorStrategy {
  calculate(sensorValue: number): number {
    return sensorValue
  }
}
