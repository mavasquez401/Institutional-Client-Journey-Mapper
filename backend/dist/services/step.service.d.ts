import { Step, CreateStepDto, UpdateStepDto } from '../models/step.model';
export declare class StepService {
    getStepsByJourneyId(journeyId: string): Step[];
    getStepById(id: string): Step | undefined;
    createStep(journeyId: string, dto: CreateStepDto): Step | null;
    updateStep(id: string, dto: UpdateStepDto): Step | undefined;
    deleteStep(id: string): boolean;
    reorderStep(stepId: string, newOrder: number): Step[];
}
export declare const stepService: StepService;
//# sourceMappingURL=step.service.d.ts.map