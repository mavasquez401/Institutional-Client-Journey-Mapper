import { Actor, RiskFlag, RootCauseCategory } from './enums';
export interface Step {
    id: string;
    journeyId: string;
    order: number;
    name: string;
    actor: Actor;
    system: string;
    input: string;
    output: string;
    handoffTo: Actor | null;
    slaMinutes: number | null;
    riskFlags: RiskFlag[];
    painPoint: string | null;
    rootCauseCategory: RootCauseCategory | null;
}
export interface CreateStepDto {
    name: string;
    actor: Actor;
    system: string;
    input: string;
    output: string;
    handoffTo?: Actor;
    slaMinutes?: number;
    riskFlags?: RiskFlag[];
    painPoint?: string;
    rootCauseCategory?: RootCauseCategory;
}
export interface UpdateStepDto {
    name?: string;
    actor?: Actor;
    system?: string;
    input?: string;
    output?: string;
    handoffTo?: Actor | null;
    slaMinutes?: number | null;
    riskFlags?: RiskFlag[];
    painPoint?: string | null;
    rootCauseCategory?: RootCauseCategory | null;
    order?: number;
}
//# sourceMappingURL=step.model.d.ts.map