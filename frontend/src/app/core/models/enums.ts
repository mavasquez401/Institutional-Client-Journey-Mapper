export enum Domain {
  Onboarding = 'Onboarding',
  Trade = 'Trade',
  Servicing = 'Servicing'
}

export enum JourneyStatus {
  Draft = 'Draft',
  Reviewed = 'Reviewed',
  Ready = 'Ready'
}

export enum Actor {
  Client = 'Client',
  Ops = 'Ops',
  Compliance = 'Compliance',
  System = 'System'
}

export enum RiskFlag {
  PII = 'PII',
  FINRA = 'FINRA',
  SOX = 'SOX'
}

export enum RootCauseCategory {
  Data = 'Data',
  Process = 'Process',
  UX = 'UX',
  Integration = 'Integration',
  Access = 'Access',
  Policy = 'Policy'
}
