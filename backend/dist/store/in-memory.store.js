"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.store = void 0;
class InMemoryStore {
    constructor() {
        this.journeys = new Map();
        this.steps = new Map();
    }
    // Journey operations
    getAllJourneys() {
        return Array.from(this.journeys.values());
    }
    getJourneyById(id) {
        return this.journeys.get(id);
    }
    createJourney(journey) {
        this.journeys.set(journey.id, journey);
        return journey;
    }
    updateJourney(id, updates) {
        const journey = this.journeys.get(id);
        if (!journey)
            return undefined;
        const updated = { ...journey, ...updates, updatedAt: new Date().toISOString() };
        this.journeys.set(id, updated);
        return updated;
    }
    deleteJourney(id) {
        // Also delete all steps associated with this journey
        const stepsToDelete = this.getStepsByJourneyId(id);
        stepsToDelete.forEach(step => this.steps.delete(step.id));
        return this.journeys.delete(id);
    }
    // Step operations
    getAllSteps() {
        return Array.from(this.steps.values());
    }
    getStepById(id) {
        return this.steps.get(id);
    }
    getStepsByJourneyId(journeyId) {
        return Array.from(this.steps.values())
            .filter(step => step.journeyId === journeyId)
            .sort((a, b) => a.order - b.order);
    }
    createStep(step) {
        this.steps.set(step.id, step);
        return step;
    }
    updateStep(id, updates) {
        const step = this.steps.get(id);
        if (!step)
            return undefined;
        const updated = { ...step, ...updates };
        this.steps.set(id, updated);
        return updated;
    }
    deleteStep(id) {
        const step = this.steps.get(id);
        if (!step)
            return false;
        const deleted = this.steps.delete(id);
        // Reorder remaining steps
        if (deleted) {
            const remainingSteps = this.getStepsByJourneyId(step.journeyId);
            remainingSteps.forEach((s, index) => {
                this.steps.set(s.id, { ...s, order: index + 1 });
            });
        }
        return deleted;
    }
    getNextStepOrder(journeyId) {
        const steps = this.getStepsByJourneyId(journeyId);
        return steps.length + 1;
    }
    reorderSteps(journeyId, stepId, newOrder) {
        const steps = this.getStepsByJourneyId(journeyId);
        const stepToMove = steps.find(s => s.id === stepId);
        if (!stepToMove)
            return steps;
        const oldOrder = stepToMove.order;
        if (oldOrder === newOrder)
            return steps;
        steps.forEach(step => {
            if (step.id === stepId) {
                this.steps.set(step.id, { ...step, order: newOrder });
            }
            else if (oldOrder < newOrder) {
                // Moving down: decrement steps between old and new position
                if (step.order > oldOrder && step.order <= newOrder) {
                    this.steps.set(step.id, { ...step, order: step.order - 1 });
                }
            }
            else {
                // Moving up: increment steps between new and old position
                if (step.order >= newOrder && step.order < oldOrder) {
                    this.steps.set(step.id, { ...step, order: step.order + 1 });
                }
            }
        });
        return this.getStepsByJourneyId(journeyId);
    }
}
exports.store = new InMemoryStore();
//# sourceMappingURL=in-memory.store.js.map