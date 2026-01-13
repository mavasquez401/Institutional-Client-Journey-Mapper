import { v4 as uuidv4 } from 'uuid';
import { store } from '../store/in-memory.store';
import { Journey } from '../models/journey.model';
import { Step } from '../models/step.model';
import { Domain, JourneyStatus, Actor, RiskFlag, RootCauseCategory } from '../models/enums';

export function seedSampleData(): void {
  // Institutional Account Onboarding Journey
  const onboardingJourneyId = uuidv4();
  const now = new Date().toISOString();

  const onboardingJourney: Journey = {
    id: onboardingJourneyId,
    name: 'Institutional Account Onboarding',
    domain: Domain.Onboarding,
    status: JourneyStatus.Reviewed,
    description: 'End-to-end journey for onboarding new institutional clients including KYC/AML verification, account setup, and trading enablement.',
    createdAt: now,
    updatedAt: now
  };

  store.createJourney(onboardingJourney);

  const onboardingSteps: Omit<Step, 'id'>[] = [
    {
      journeyId: onboardingJourneyId,
      order: 1,
      name: 'Submit Account Application',
      actor: Actor.Client,
      system: 'Client Portal',
      input: 'Institutional client information, corporate documents',
      output: 'Application record created',
      handoffTo: Actor.Ops,
      slaMinutes: null,
      riskFlags: [RiskFlag.PII],
      painPoint: 'Form is lengthy and requires multiple document uploads in separate steps',
      rootCauseCategory: RootCauseCategory.UX
    },
    {
      journeyId: onboardingJourneyId,
      order: 2,
      name: 'Verify Corporate Documentation',
      actor: Actor.Ops,
      system: 'Document Management System',
      input: 'Application record, uploaded documents',
      output: 'Verified documentation package',
      handoffTo: Actor.Compliance,
      slaMinutes: 120,
      riskFlags: [RiskFlag.PII, RiskFlag.FINRA],
      painPoint: 'Manual document verification is time-consuming',
      rootCauseCategory: RootCauseCategory.Process
    },
    {
      journeyId: onboardingJourneyId,
      order: 3,
      name: 'Perform KYC/AML Screening',
      actor: Actor.Compliance,
      system: 'AML Screening Platform',
      input: 'Client entity data, beneficial owners',
      output: 'KYC/AML clearance report',
      handoffTo: Actor.Ops,
      slaMinutes: 240,
      riskFlags: [RiskFlag.PII, RiskFlag.FINRA, RiskFlag.SOX],
      painPoint: 'Multiple systems need to be checked manually',
      rootCauseCategory: RootCauseCategory.Integration
    },
    {
      journeyId: onboardingJourneyId,
      order: 4,
      name: 'Create Account in Core System',
      actor: Actor.System,
      system: 'Core Banking Platform',
      input: 'Verified client data, KYC clearance',
      output: 'Account number generated',
      handoffTo: Actor.Ops,
      slaMinutes: 5,
      riskFlags: [RiskFlag.SOX],
      painPoint: null,
      rootCauseCategory: null
    },
    {
      journeyId: onboardingJourneyId,
      order: 5,
      name: 'Configure Trading Permissions',
      actor: Actor.Ops,
      system: 'Trading Platform Admin',
      input: 'Account number, client agreement terms',
      output: 'Trading entitlements configured',
      handoffTo: null,
      slaMinutes: 30,
      riskFlags: [RiskFlag.FINRA],
      painPoint: 'Permission matrix is complex and error-prone',
      rootCauseCategory: RootCauseCategory.UX
    },
    {
      journeyId: onboardingJourneyId,
      order: 6,
      name: 'Send Welcome Package',
      actor: Actor.System,
      system: 'Email System',
      input: 'Account details, login credentials',
      output: 'Welcome email sent to client',
      handoffTo: Actor.Client,
      slaMinutes: 1,
      riskFlags: [RiskFlag.PII],
      painPoint: null,
      rootCauseCategory: null
    },
    {
      journeyId: onboardingJourneyId,
      order: 7,
      name: 'Complete Platform Training',
      actor: Actor.Client,
      system: 'Learning Management System',
      input: 'Training modules assignment',
      output: 'Training completion certificate',
      handoffTo: null,
      slaMinutes: null,
      riskFlags: [],
      painPoint: 'Training content is outdated and not interactive',
      rootCauseCategory: RootCauseCategory.Process
    }
  ];

  onboardingSteps.forEach(step => {
    store.createStep({ ...step, id: uuidv4() } as Step);
  });

  // Trade Exception / Failed Settlement Journey
  const tradeExceptionJourneyId = uuidv4();

  const tradeExceptionJourney: Journey = {
    id: tradeExceptionJourneyId,
    name: 'Trade Exception - Failed Settlement',
    domain: Domain.Trade,
    status: JourneyStatus.Draft,
    description: 'Workflow for handling failed trade settlements including investigation, resolution, and client communication.',
    createdAt: now,
    updatedAt: now
  };

  store.createJourney(tradeExceptionJourney);

  const tradeExceptionSteps: Omit<Step, 'id'>[] = [
    {
      journeyId: tradeExceptionJourneyId,
      order: 1,
      name: 'Receive Settlement Failure Alert',
      actor: Actor.System,
      system: 'Settlement Engine',
      input: 'Failed trade details',
      output: 'Exception ticket created',
      handoffTo: Actor.Ops,
      slaMinutes: 1,
      riskFlags: [RiskFlag.FINRA],
      painPoint: null,
      rootCauseCategory: null
    },
    {
      journeyId: tradeExceptionJourneyId,
      order: 2,
      name: 'Investigate Failure Cause',
      actor: Actor.Ops,
      system: 'Trade Blotter, Custodian Portal',
      input: 'Exception ticket, trade details',
      output: 'Root cause identification',
      handoffTo: null,
      slaMinutes: 60,
      riskFlags: [],
      painPoint: 'Must check multiple systems to find root cause',
      rootCauseCategory: RootCauseCategory.Integration
    },
    {
      journeyId: tradeExceptionJourneyId,
      order: 3,
      name: 'Contact Counterparty/Custodian',
      actor: Actor.Ops,
      system: 'Email, Phone',
      input: 'Root cause analysis',
      output: 'Resolution plan agreed',
      handoffTo: null,
      slaMinutes: 120,
      riskFlags: [],
      painPoint: 'No standardized communication templates',
      rootCauseCategory: RootCauseCategory.Process
    },
    {
      journeyId: tradeExceptionJourneyId,
      order: 4,
      name: 'Apply Trade Correction',
      actor: Actor.Ops,
      system: 'Trade Management System',
      input: 'Resolution plan, correction details',
      output: 'Corrected trade submitted',
      handoffTo: Actor.System,
      slaMinutes: 30,
      riskFlags: [RiskFlag.FINRA, RiskFlag.SOX],
      painPoint: 'Correction requires multiple approvals',
      rootCauseCategory: RootCauseCategory.Policy
    },
    {
      journeyId: tradeExceptionJourneyId,
      order: 5,
      name: 'Verify Settlement Completion',
      actor: Actor.System,
      system: 'Settlement Engine',
      input: 'Corrected trade',
      output: 'Settlement confirmation',
      handoffTo: Actor.Ops,
      slaMinutes: 5,
      riskFlags: [RiskFlag.FINRA],
      painPoint: null,
      rootCauseCategory: null
    },
    {
      journeyId: tradeExceptionJourneyId,
      order: 6,
      name: 'Notify Client of Resolution',
      actor: Actor.Ops,
      system: 'CRM, Email',
      input: 'Settlement confirmation, resolution summary',
      output: 'Client notification sent',
      handoffTo: Actor.Client,
      slaMinutes: 15,
      riskFlags: [],
      painPoint: 'Manual email composition required',
      rootCauseCategory: RootCauseCategory.UX
    }
  ];

  tradeExceptionSteps.forEach(step => {
    store.createStep({ ...step, id: uuidv4() } as Step);
  });

  console.log('Sample data seeded successfully');
  console.log(`- Created journey: ${onboardingJourney.name} with ${onboardingSteps.length} steps`);
  console.log(`- Created journey: ${tradeExceptionJourney.name} with ${tradeExceptionSteps.length} steps`);
}
