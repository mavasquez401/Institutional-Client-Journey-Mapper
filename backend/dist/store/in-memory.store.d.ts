import { Journey } from '../models/journey.model';
import { Step } from '../models/step.model';
declare class InMemoryStore {
    private journeys;
    private steps;
    getAllJourneys(): Journey[];
    getJourneyById(id: string): Journey | undefined;
    createJourney(journey: Journey): Journey;
    updateJourney(id: string, updates: Partial<Journey>): Journey | undefined;
    deleteJourney(id: string): boolean;
    getAllSteps(): Step[];
    getStepById(id: string): Step | undefined;
    getStepsByJourneyId(journeyId: string): Step[];
    createStep(step: Step): Step;
    updateStep(id: string, updates: Partial<Step>): Step | undefined;
    deleteStep(id: string): boolean;
    getNextStepOrder(journeyId: string): number;
    reorderSteps(journeyId: string, stepId: string, newOrder: number): Step[];
}
export declare const store: InMemoryStore;
export {};
//# sourceMappingURL=in-memory.store.d.ts.map