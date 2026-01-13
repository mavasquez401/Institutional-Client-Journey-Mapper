import { Request, Response } from 'express';
export declare class StepController {
    getStepsByJourneyId(req: Request, res: Response): void;
    createStep(req: Request, res: Response): void;
    updateStep(req: Request, res: Response): void;
    deleteStep(req: Request, res: Response): void;
    reorderStep(req: Request, res: Response): void;
}
export declare const stepController: StepController;
//# sourceMappingURL=step.controller.d.ts.map