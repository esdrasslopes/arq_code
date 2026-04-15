import { IAlertObserver } from '../domain/interfaces/IAlertObserver'
import { MCASModule } from './MCASModule'

export class VotingSystem {
  private alertObservers: IAlertObserver[] = []

  constructor(private readonly mcasModules: MCASModule[]) {}

  registerObserver(observer: IAlertObserver): void {
    this.alertObservers.push(observer)
  }

  private notifyObservers(event: string): void {
    this.alertObservers.forEach((observer) => observer.update(event))
  }

  activate(): void {
    this.notifyObservers('MCAS activated')
  }

  reportFailure(): void {
    this.notifyObservers('Sensor AoA failure detected')
  }

  vote(): number | null {
    const validReadings = this.mcasModules
      .map((module) => module.calculateAngle())
      .filter((reading): reading is number => reading !== null)

    if (validReadings.length < 2) {
      this.notifyObservers(
        'CRITICAL: Insufficient valid sensors — MCAS deactivated, pilot assumes control',
      )
      return null
    }

    const averageAngle =
      validReadings.reduce((sum, angleValue) => sum + angleValue, 0) / validReadings.length
    return averageAngle
  }
}
