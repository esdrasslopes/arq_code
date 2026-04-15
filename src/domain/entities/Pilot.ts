export class Pilot {
  constructor(
    readonly pilotId: string,
    readonly name: string,
    readonly licenseNumber: string,
    readonly flightHours: number,
    readonly certificationLevel: string,
  ) {}
}
