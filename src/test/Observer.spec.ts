import { describe, it, expect, beforeEach } from 'vitest'
import { CockpitPanel } from '../alerts/CockpitPanel'
import { VotingSystem } from '../redundancy/VotingSystem'
import { MCASModule } from '../redundancy/MCASModule'

describe('Observer Pattern — CockpitPanel', () => {
  let cockpitPanel: CockpitPanel
  let votingSystem: VotingSystem

  beforeEach(() => {
    cockpitPanel = new CockpitPanel()
    votingSystem = new VotingSystem([])
    votingSystem.registerObserver(cockpitPanel)
  })

  it('should receive MCAS activation and failure events from VotingSystem', () => {
    votingSystem.activate()
    votingSystem.reportFailure()

    expect(cockpitPanel.getReceivedAlerts()).toContain('MCAS activated')
    expect(cockpitPanel.getReceivedAlerts()).toContain('Sensor AoA failure detected')
  })

  it('should escalate severity to CRITICAL and set alert when all sensors fail', () => {
    const criticalSystem = new VotingSystem([
      new MCASModule('Module A', 999),
      new MCASModule('Module B', 999),
      new MCASModule('Module C', 999),
    ])
    criticalSystem.registerObserver(cockpitPanel)

    criticalSystem.vote()

    expect(cockpitPanel.alertSeverityLevel).toBe('CRITICAL')
    expect(cockpitPanel.getReceivedAlerts()[0]).toContain('CRITICAL')
  })

  it('should register pilot override and display correct MCAS status', () => {
    cockpitPanel.sendOverride()

    expect(cockpitPanel.overrideActive).toBe(true)
    cockpitPanel.displayMCASStatus()
  })
})
