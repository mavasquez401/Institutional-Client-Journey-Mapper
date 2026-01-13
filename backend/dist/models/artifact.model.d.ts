export interface UserStory {
    id: string;
    stepId: string;
    asA: string;
    iWant: string;
    soThat: string;
}
export interface AcceptanceCriteria {
    id: string;
    storyId: string;
    given: string;
    when: string;
    then: string;
}
export interface UATChecklistItem {
    id: string;
    stepId: string;
    category: 'happy-path' | 'validation-failure' | 'integration-failure' | 'compliance';
    description: string;
    expectedResult: string;
}
export interface ArtifactOutput {
    journeyId: string;
    journeyName: string;
    generatedAt: string;
    summary: string[];
    stories: UserStory[];
    acceptanceCriteria: AcceptanceCriteria[];
    uatChecklist: UATChecklistItem[];
}
//# sourceMappingURL=artifact.model.d.ts.map