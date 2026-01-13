import { ArtifactOutput } from '../models/artifact.model';
export declare class ArtifactService {
    generateArtifacts(journeyId: string, state?: 'current' | 'future'): ArtifactOutput | null;
    private generateSummary;
    private generateUserStories;
    private generateAcceptanceCriteria;
    private generateUATChecklist;
    private getActorRole;
}
export declare const artifactService: ArtifactService;
//# sourceMappingURL=artifact.service.d.ts.map