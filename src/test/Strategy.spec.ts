import { describe, it, expect } from "vitest";
import { TwoSensorsStrategy } from "../decision/strategies/TwoSensorsStrategy";
import { OneSensorStrategy } from "../decision/strategies/OneSensorStrategy";
import { NoSensorStrategy } from "../decision/strategies/NoSensorStrategy";
import { MCASController } from "../decision/MCASController";

describe("Strategy Pattern", () => {
  it("TwoSensorsStrategy — returns the average of two sensor readings", () => {
    expect(new TwoSensorsStrategy().calculate(15, 17)).toBe(16);
  });

  it("OneSensorStrategy — returns the single sensor reading unchanged", () => {
    expect(new OneSensorStrategy().calculate(15)).toBe(15);
  });

  it("NoSensorStrategy — returns null when no sensor data is available", () => {
    expect(new NoSensorStrategy().calculate()).toBeNull();
  });

  it("MCASController — selects correct strategy based on available sensors and respects pilot override", () => {
    const controller = new MCASController();

    expect(controller.adjustStability(10, 20)).toBe(15);
    expect(controller.adjustStability(15, null)).toBe(15);
    expect(controller.adjustStability(null, null)).toBeNull();

    controller.receiveOverride(true);
    expect(controller.adjustStability(10, 20)).toBeNull();
  });
});
