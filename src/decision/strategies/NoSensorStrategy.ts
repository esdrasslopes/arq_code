import { ISensorStrategy } from '../../domain/interfaces/ISensorStrategy'

export class NoSensorStrategy implements ISensorStrategy {
  calculate(): null {
    return null
  }
}
