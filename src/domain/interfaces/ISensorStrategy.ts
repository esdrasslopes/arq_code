export interface ISensorStrategy {
  calculate(firstSensorValue?: number, secondSensorValue?: number): number | null
}
