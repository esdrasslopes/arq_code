import { describe, it, expect } from "vitest";
import { VotingSystem } from "../redundancy/VotingSystem";
import { MCASModule } from "../redundancy/MCASModule";

describe("VotingSystem — Triple Modular Redundancy", () => {
  it("Scenario 1 (normal): all three sensors valid — returns average angle", () => {
    const votingSystem = new VotingSystem([
      new MCASModule("Module A", 15),
      new MCASModule("Module B", 16),
      new MCASModule("Module C", 15),
    ]);

    expect(votingSystem.vote()).toBeCloseTo((15 + 16 + 15) / 3, 5);
  });

  it("Scenario 2 (Boeing 737 MAX): one faulty sensor — discards it and averages the two valid ones", () => {
    const votingSystem = new VotingSystem([
      new MCASModule("Module A", 15),
      new MCASModule("Module B", 999),
      new MCASModule("Module C", 16),
    ]);

    expect(votingSystem.vote()).toBeCloseTo((15 + 16) / 2, 5);
  });

  it("Scenario 3 (catastrophic): fewer than 2 valid sensors — MCAS deactivated, returns null", () => {
    const votingSystem = new VotingSystem([
      new MCASModule("Module A", 999),
      new MCASModule("Module B", 999),
      new MCASModule("Module C", 15),
    ]);

    expect(votingSystem.vote()).toBeNull();
  });
});
