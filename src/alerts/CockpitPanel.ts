import { IAlertObserver } from '../domain/interfaces/IAlertObserver'

type AlertSeverityLevel = 'INFO' | 'WARNING' | 'CRITICAL'

export class CockpitPanel implements IAlertObserver {
  private receivedAlerts: string[] = []
  private isOverrideActive: boolean = false
  alertSeverityLevel: AlertSeverityLevel = 'INFO'

  update(event: string): void {
    this.receivedAlerts.push(event)
    this.alertSeverityLevel = this.resolveSeverityLevel(event)
    this.notifyPilot(event)
  }

  notifyPilot(alertMessage: string): void {
    console.log(`[COCKPIT PANEL] ALERT: ${alertMessage}`)
  }

  displayAlert(alertMessage: string): void {
    console.log(`[COCKPIT PANEL] ${alertMessage}`)
  }

  displayMCASStatus(): void {
    const statusMessage = this.isOverrideActive ? 'PILOT OVERRIDE ACTIVE' : 'MCAS ACTIVE'
    console.log(`[COCKPIT PANEL] MCAS Status: ${statusMessage}`)
  }

  sendOverride(): void {
    this.isOverrideActive = true
    console.log('[COCKPIT PANEL] Override command sent by pilot')
  }

  getReceivedAlerts(): string[] {
    return [...this.receivedAlerts]
  }

  get overrideActive(): boolean {
    return this.isOverrideActive
  }

  private resolveSeverityLevel(event: string): AlertSeverityLevel {
    if (event.includes('CRITICAL')) return 'CRITICAL'
    if (event.includes('failure') || event.includes('Failure')) return 'WARNING'
    return 'INFO'
  }
}
