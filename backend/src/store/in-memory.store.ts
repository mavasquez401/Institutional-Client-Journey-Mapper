import { Journey } from '../models/journey.model';
import { Step } from '../models/step.model';

class InMemoryStore {
  private journeys: Map<string, Journey> = new Map();
  private steps: Map<string, Step> = new Map();

  // Journey operations
  getAllJourneys(): Journey[] {
    return Array.from(this.journeys.values());
  }

  getJourneyById(id: string): Journey | undefined {
    return this.journeys.get(id);
  }

  createJourney(journey: Journey): Journey {
    this.journeys.set(journey.id, journey);
    return journey;
  }

  updateJourney(id: string, updates: Partial<Journey>): Journey | undefined {
    const journey = this.journeys.get(id);
    if (!journey) return undefined;

    const updated = { ...journey, ...updates, updatedAt: new Date().toISOString() };
    this.journeys.set(id, updated);
    return updated;
  }

  deleteJourney(id: string): boolean {
    // Also delete all steps associated with this journey
    const stepsToDelete = this.getStepsByJourneyId(id);
    stepsToDelete.forEach(step => this.steps.delete(step.id));
    return this.journeys.delete(id);
  }

  // Step operations
  getAllSteps(): Step[] {
    return Array.from(this.steps.values());
  }

  getStepById(id: string): Step | undefined {
    return this.steps.get(id);
  }

  getStepsByJourneyId(journeyId: string): Step[] {
    return Array.from(this.steps.values())
      .filter(step => step.journeyId === journeyId)
      .sort((a, b) => a.order - b.order);
  }

  createStep(step: Step): Step {
    this.steps.set(step.id, step);
    return step;
  }

  updateStep(id: string, updates: Partial<Step>): Step | undefined {
    const step = this.steps.get(id);
    if (!step) return undefined;

    const updated = { ...step, ...updates };
    this.steps.set(id, updated);
    return updated;
  }

  deleteStep(id: string): boolean {
    const step = this.steps.get(id);
    if (!step) return false;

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

  getNextStepOrder(journeyId: string): number {
    const steps = this.getStepsByJourneyId(journeyId);
    return steps.length + 1;
  }

  reorderSteps(journeyId: string, stepId: string, newOrder: number): Step[] {
    const steps = this.getStepsByJourneyId(journeyId);
    const stepToMove = steps.find(s => s.id === stepId);

    if (!stepToMove) return steps;

    const oldOrder = stepToMove.order;
    if (oldOrder === newOrder) return steps;

    steps.forEach(step => {
      if (step.id === stepId) {
        this.steps.set(step.id, { ...step, order: newOrder });
      } else if (oldOrder < newOrder) {
        // Moving down: decrement steps between old and new position
        if (step.order > oldOrder && step.order <= newOrder) {
          this.steps.set(step.id, { ...step, order: step.order - 1 });
        }
      } else {
        // Moving up: increment steps between new and old position
        if (step.order >= newOrder && step.order < oldOrder) {
          this.steps.set(step.id, { ...step, order: step.order + 1 });
        }
      }
    });

    return this.getStepsByJourneyId(journeyId);
  }
}

export const store = new InMemoryStore();
