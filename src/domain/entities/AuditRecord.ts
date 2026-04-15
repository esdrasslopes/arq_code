export interface AuditRecord {
  readonly timestamp: Date
  readonly action: string
  readonly actionDetail: string
}
