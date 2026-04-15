import { describe, it, expect } from "vitest";
import { SensorAoAService } from "../sensors/SensorAoAService";

describe("SensorAoAService", () => {
  it("should return a numeric angle within the valid range [-10, 90]", () => {
    const sensor = new SensorAoAService("sensor-aoa-1");

    const angleValue = sensor.readAngle();

    expect(typeof angleValue).toBe("number");
    expect(angleValue).toBeGreaterThanOrEqual(-10);
    expect(angleValue).toBeLessThanOrEqual(90);
  });

  it("should return an operational status string containing the sensor ID", () => {
    const sensor = new SensorAoAService("sensor-aoa-1");

    const status = sensor.getSensorStatus();

    expect(status).toContain("sensor-aoa-1");
    expect(status.toLowerCase()).toContain("operational");
  });
});
