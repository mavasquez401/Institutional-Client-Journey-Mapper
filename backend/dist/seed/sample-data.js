"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.seedSampleData = seedSampleData;
const uuid_1 = require("uuid");
const in_memory_store_1 = require("../store/in-memory.store");
const enums_1 = require("../models/enums");
function seedSampleData() {
    // Institutional Account Onboarding Journey
    const onboardingJourneyId = (0, uuid_1.v4)();
    const now = new Date().toISOString();
    const onboardingJourney = {
        id: onboardingJourneyId,
        name: 'Institutional Account Onboarding',
        domain: enums_1.Domain.Onboarding,
        status: enums_1.JourneyStatus.Reviewed,
        description: 'End-to-end journey for onboarding new institutional clients including KYC/AML verification, account setup, and trading enablement.',
        createdAt: now,
        updatedAt: now
    };
    in_memory_store_1.store.createJourney(onboardingJourney);
    const onboardingSteps = [
        {
            journeyId: onboardingJourneyId,
            order: 1,
            name: 'Submit Account Application',
            actor: enums_1.Actor.Client,
            system: 'Client Portal',
            input: 'Institutional client information, corporate documents',
            output: 'Application record created',
            handoffTo: enums_1.Actor.Ops,
            slaMinutes: null,
            riskFlags: [enums_1.RiskFlag.PII],
            painPoint: 'Form is lengthy and requires multiple document uploads in separate steps',
            rootCauseCategory: enums_1.RootCauseCategory.UX
        },
        {
            journeyId: onboardingJourneyId,
            order: 2,
            name: 'Verify Corporate Documentation',
            actor: enums_1.Actor.Ops,
            system: 'Document Management System',
            input: 'Application record, uploaded documents',
            output: 'Verified documentation package',
            handoffTo: enums_1.Actor.Compliance,
            slaMinutes: 120,
            riskFlags: [enums_1.RiskFlag.PII, enums_1.RiskFlag.FINRA],
            painPoint: 'Manual document verification is time-consuming',
            rootCauseCategory: enums_1.RootCauseCategory.Process
        },
        {
            journeyId: onboardingJourneyId,
            order: 3,
            name: 'Perform KYC/AML Screening',
            actor: enums_1.Actor.Compliance,
            system: 'AML Screening Platform',
            input: 'Client entity data, beneficial owners',
            output: 'KYC/AML clearance report',
            handoffTo: enums_1.Actor.Ops,
            slaMinutes: 240,
            riskFlags: [enums_1.RiskFlag.PII, enums_1.RiskFlag.FINRA, enums_1.RiskFlag.SOX],
            painPoint: 'Multiple systems need to be checked manually',
            rootCauseCategory: enums_1.RootCauseCategory.Integration
        },
        {
            journeyId: onboardingJourneyId,
            order: 4,
            name: 'Create Account in Core System',
            actor: enums_1.Actor.System,
            system: 'Core Banking Platform',
            input: 'Verified client data, KYC clearance',
            output: 'Account number generated',
            handoffTo: enums_1.Actor.Ops,
            slaMinutes: 5,
            riskFlags: [enums_1.RiskFlag.SOX],
            painPoint: null,
            rootCauseCategory: null
        },
        {
            journeyId: onboardingJourneyId,
            order: 5,
            name: 'Configure Trading Permissions',
            actor: enums_1.Actor.Ops,
            system: 'Trading Platform Admin',
            input: 'Account number, client agreement terms',
            output: 'Trading entitlements configured',
            handoffTo: null,
            slaMinutes: 30,
            riskFlags: [enums_1.RiskFlag.FINRA],
            painPoint: 'Permission matrix is complex and error-prone',
            rootCauseCategory: enums_1.RootCauseCategory.UX
        },
        {
            journeyId: onboardingJourneyId,
            order: 6,
            name: 'Send Welcome Package',
            actor: enums_1.Actor.System,
            system: 'Email System',
            input: 'Account details, login credentials',
            output: 'Welcome email sent to client',
            handoffTo: enums_1.Actor.Client,
            slaMinutes: 1,
            riskFlags: [enums_1.RiskFlag.PII],
            painPoint: null,
            rootCauseCategory: null
        },
        {
            journeyId: onboardingJourneyId,
            order: 7,
            name: 'Complete Platform Training',
            actor: enums_1.Actor.Client,
            system: 'Learning Management System',
            input: 'Training modules assignment',
            output: 'Training completion certificate',
            handoffTo: null,
            slaMinutes: null,
            riskFlags: [],
            painPoint: 'Training content is outdated and not interactive',
            rootCauseCategory: enums_1.RootCauseCategory.Process
        }
    ];
    onboardingSteps.forEach(step => {
        in_memory_store_1.store.createStep({ ...step, id: (0, uuid_1.v4)() });
    });
    // Trade Exception / Failed Settlement Journey
    const tradeExceptionJourneyId = (0, uuid_1.v4)();
    const tradeExceptionJourney = {
        id: tradeExceptionJourneyId,
        name: 'Trade Exception - Failed Settlement',
        domain: enums_1.Domain.Trade,
        status: enums_1.JourneyStatus.Draft,
        description: 'Workflow for handling failed trade settlements including investigation, resolution, and client communication.',
        createdAt: now,
        updatedAt: now
    };
    in_memory_store_1.store.createJourney(tradeExceptionJourney);
    const tradeExceptionSteps = [
        {
            journeyId: tradeExceptionJourneyId,
            order: 1,
            name: 'Receive Settlement Failure Alert',
            actor: enums_1.Actor.System,
            system: 'Settlement Engine',
            input: 'Failed trade details',
            output: 'Exception ticket created',
            handoffTo: enums_1.Actor.Ops,
            slaMinutes: 1,
            riskFlags: [enums_1.RiskFlag.FINRA],
            painPoint: null,
            rootCauseCategory: null
        },
        {
            journeyId: tradeExceptionJourneyId,
            order: 2,
            name: 'Investigate Failure Cause',
            actor: enums_1.Actor.Ops,
            system: 'Trade Blotter, Custodian Portal',
            input: 'Exception ticket, trade details',
            output: 'Root cause identification',
            handoffTo: null,
            slaMinutes: 60,
            riskFlags: [],
            painPoint: 'Must check multiple systems to find root cause',
            rootCauseCategory: enums_1.RootCauseCategory.Integration
        },
        {
            journeyId: tradeExceptionJourneyId,
            order: 3,
            name: 'Contact Counterparty/Custodian',
            actor: enums_1.Actor.Ops,
            system: 'Email, Phone',
            input: 'Root cause analysis',
            output: 'Resolution plan agreed',
            handoffTo: null,
            slaMinutes: 120,
            riskFlags: [],
            painPoint: 'No standardized communication templates',
            rootCauseCategory: enums_1.RootCauseCategory.Process
        },
        {
            journeyId: tradeExceptionJourneyId,
            order: 4,
            name: 'Apply Trade Correction',
            actor: enums_1.Actor.Ops,
            system: 'Trade Management System',
            input: 'Resolution plan, correction details',
            output: 'Corrected trade submitted',
            handoffTo: enums_1.Actor.System,
            slaMinutes: 30,
            riskFlags: [enums_1.RiskFlag.FINRA, enums_1.RiskFlag.SOX],
            painPoint: 'Correction requires multiple approvals',
            rootCauseCategory: enums_1.RootCauseCategory.Policy
        },
        {
            journeyId: tradeExceptionJourneyId,
            order: 5,
            name: 'Verify Settlement Completion',
            actor: enums_1.Actor.System,
            system: 'Settlement Engine',
            input: 'Corrected trade',
            output: 'Settlement confirmation',
            handoffTo: enums_1.Actor.Ops,
            slaMinutes: 5,
            riskFlags: [enums_1.RiskFlag.FINRA],
            painPoint: null,
            rootCauseCategory: null
        },
        {
            journeyId: tradeExceptionJourneyId,
            order: 6,
            name: 'Notify Client of Resolution',
            actor: enums_1.Actor.Ops,
            system: 'CRM, Email',
            input: 'Settlement confirmation, resolution summary',
            output: 'Client notification sent',
            handoffTo: enums_1.Actor.Client,
            slaMinutes: 15,
            riskFlags: [],
            painPoint: 'Manual email composition required',
            rootCauseCategory: enums_1.RootCauseCategory.UX
        }
    ];
    tradeExceptionSteps.forEach(step => {
        in_memory_store_1.store.createStep({ ...step, id: (0, uuid_1.v4)() });
    });
    console.log('Sample data seeded successfully');
    console.log(`- Created journey: ${onboardingJourney.name} with ${onboardingSteps.length} steps`);
    console.log(`- Created journey: ${tradeExceptionJourney.name} with ${tradeExceptionSteps.length} steps`);
}
//# sourceMappingURL=sample-data.js.map