"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.artifactService = exports.ArtifactService = void 0;
const uuid_1 = require("uuid");
const in_memory_store_1 = require("../store/in-memory.store");
const enums_1 = require("../models/enums");
class ArtifactService {
    generateArtifacts(journeyId, state = 'current') {
        const journey = in_memory_store_1.store.getJourneyById(journeyId);
        if (!journey)
            return null;
        const steps = in_memory_store_1.store.getStepsByJourneyId(journeyId);
        if (steps.length === 0)
            return null;
        const stories = this.generateUserStories(steps, state);
        const acceptanceCriteria = this.generateAcceptanceCriteria(stories, steps);
        const uatChecklist = this.generateUATChecklist(steps);
        const summary = this.generateSummary(journey.name, steps);
        return {
            journeyId,
            journeyName: journey.name,
            generatedAt: new Date().toISOString(),
            summary,
            stories,
            acceptanceCriteria,
            uatChecklist
        };
    }
    generateSummary(journeyName, steps) {
        const summary = [];
        summary.push(`Journey: ${journeyName}`);
        summary.push(`Total Steps: ${steps.length}`);
        // Actor breakdown
        const actorCounts = steps.reduce((acc, step) => {
            acc[step.actor] = (acc[step.actor] || 0) + 1;
            return acc;
        }, {});
        summary.push(`Actors Involved: ${Object.keys(actorCounts).join(', ')}`);
        // Systems involved
        const systems = [...new Set(steps.map(s => s.system))];
        summary.push(`Systems: ${systems.join(', ')}`);
        // Risk flags
        const allRiskFlags = [...new Set(steps.flatMap(s => s.riskFlags))];
        if (allRiskFlags.length > 0) {
            summary.push(`Risk Flags: ${allRiskFlags.join(', ')}`);
        }
        // Pain points count
        const painPointCount = steps.filter(s => s.painPoint).length;
        if (painPointCount > 0) {
            summary.push(`Pain Points Identified: ${painPointCount}`);
        }
        // Handoffs count
        const handoffCount = steps.filter(s => s.handoffTo).length;
        summary.push(`System Handoffs: ${handoffCount}`);
        return summary;
    }
    generateUserStories(steps, state) {
        return steps.map(step => {
            const actorRole = this.getActorRole(step.actor);
            const isFutureState = state === 'future';
            let iWant = `to ${step.name.toLowerCase()}`;
            let soThat = `I can produce ${step.output}`;
            // If there's a pain point and we're in future state, address it
            if (step.painPoint && isFutureState) {
                iWant = `to ${step.name.toLowerCase()} without ${step.painPoint.toLowerCase()}`;
                soThat = `I can efficiently produce ${step.output}`;
            }
            // Add risk-aware language
            if (step.riskFlags.includes(enums_1.RiskFlag.PII)) {
                soThat += ' while maintaining data privacy';
            }
            if (step.riskFlags.includes(enums_1.RiskFlag.FINRA) || step.riskFlags.includes(enums_1.RiskFlag.SOX)) {
                soThat += ' in compliance with regulatory requirements';
            }
            return {
                id: (0, uuid_1.v4)(),
                stepId: step.id,
                asA: actorRole,
                iWant,
                soThat
            };
        });
    }
    generateAcceptanceCriteria(stories, steps) {
        const criteria = [];
        stories.forEach((story, index) => {
            const step = steps[index];
            // Basic happy path criteria
            criteria.push({
                id: (0, uuid_1.v4)(),
                storyId: story.id,
                given: `the ${this.getActorRole(step.actor)} has ${step.input}`,
                when: `they ${step.name.toLowerCase()}`,
                then: `${step.output} is produced successfully`
            });
            // Validation criteria
            criteria.push({
                id: (0, uuid_1.v4)(),
                storyId: story.id,
                given: `the ${this.getActorRole(step.actor)} has invalid or incomplete ${step.input}`,
                when: `they attempt to ${step.name.toLowerCase()}`,
                then: `the system displays appropriate validation errors`
            });
            // Handoff criteria if applicable
            if (step.handoffTo) {
                criteria.push({
                    id: (0, uuid_1.v4)(),
                    storyId: story.id,
                    given: `the ${step.name.toLowerCase()} is complete`,
                    when: `the output is handed off to ${step.handoffTo}`,
                    then: `${step.handoffTo} receives all necessary information to proceed`
                });
            }
            // SLA criteria if applicable
            if (step.slaMinutes) {
                criteria.push({
                    id: (0, uuid_1.v4)(),
                    storyId: story.id,
                    given: `the ${step.name.toLowerCase()} process has started`,
                    when: `monitoring the process duration`,
                    then: `the step completes within ${step.slaMinutes} minutes`
                });
            }
            // Risk-specific criteria
            if (step.riskFlags.includes(enums_1.RiskFlag.PII)) {
                criteria.push({
                    id: (0, uuid_1.v4)(),
                    storyId: story.id,
                    given: `PII data is being processed`,
                    when: `viewing or transmitting data`,
                    then: `sensitive fields are masked and audit logs are created`
                });
            }
        });
        return criteria;
    }
    generateUATChecklist(steps) {
        const checklist = [];
        steps.forEach(step => {
            // Happy path test
            checklist.push({
                id: (0, uuid_1.v4)(),
                stepId: step.id,
                category: 'happy-path',
                description: `Verify ${step.name} completes successfully with valid ${step.input}`,
                expectedResult: `${step.output} is produced and available for next step`
            });
            // Validation failure test
            checklist.push({
                id: (0, uuid_1.v4)(),
                stepId: step.id,
                category: 'validation-failure',
                description: `Verify ${step.name} handles missing or invalid input gracefully`,
                expectedResult: `Clear error message displayed, no partial data saved`
            });
            // Integration failure test
            if (step.system) {
                checklist.push({
                    id: (0, uuid_1.v4)(),
                    stepId: step.id,
                    category: 'integration-failure',
                    description: `Verify ${step.name} handles ${step.system} unavailability`,
                    expectedResult: `Appropriate error handling, retry mechanism or fallback activated`
                });
            }
            // Compliance checks based on risk flags
            if (step.riskFlags.includes(enums_1.RiskFlag.PII)) {
                checklist.push({
                    id: (0, uuid_1.v4)(),
                    stepId: step.id,
                    category: 'compliance',
                    description: `Verify PII masking is applied during ${step.name}`,
                    expectedResult: `All PII fields (SSN, DOB, Account numbers) are masked in UI and logs`
                });
            }
            if (step.riskFlags.includes(enums_1.RiskFlag.FINRA)) {
                checklist.push({
                    id: (0, uuid_1.v4)(),
                    stepId: step.id,
                    category: 'compliance',
                    description: `Verify FINRA audit trail for ${step.name}`,
                    expectedResult: `Complete audit record with timestamp, user, and action details`
                });
            }
            if (step.riskFlags.includes(enums_1.RiskFlag.SOX)) {
                checklist.push({
                    id: (0, uuid_1.v4)(),
                    stepId: step.id,
                    category: 'compliance',
                    description: `Verify SOX controls for ${step.name}`,
                    expectedResult: `Segregation of duties enforced, approval workflow followed`
                });
            }
        });
        return checklist;
    }
    getActorRole(actor) {
        const roles = {
            [enums_1.Actor.Client]: 'institutional client representative',
            [enums_1.Actor.Ops]: 'operations team member',
            [enums_1.Actor.Compliance]: 'compliance officer',
            [enums_1.Actor.System]: 'automated system process'
        };
        return roles[actor];
    }
}
exports.ArtifactService = ArtifactService;
exports.artifactService = new ArtifactService();
//# sourceMappingURL=artifact.service.js.map