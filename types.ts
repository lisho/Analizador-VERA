export interface VictimAnalysis {
    summary: string;
    victimSelectionReasoning: string;
}

export interface CrimeSceneAnalysis {
    summary: string;
    locationSignificance: string;
}

export interface ReconstructionAnalysis {
    modusOperandi: string;
    ritualisticBehavior: string;
    staging: string;
    signatureBehavior: string;
}

export interface OffenderProfile {
    psychologicalProfile: string;
    physicalAndDemographicProfile: string;
}

export interface AnalysisResult {
    caseTitle?: string;
    victimAnalysis?: VictimAnalysis;
    crimeSceneAnalysis?: CrimeSceneAnalysis;
    reconstructionAnalysis?: ReconstructionAnalysis;
    offenderProfile?: OffenderProfile;
    operationalSuggestions?: string[];
    psychopathyTraits?: Trait[];
}

// Fix: Added the missing 'Trait' interface to resolve an import error in components/TraitCard.tsx.
export interface Trait {
    trait: string;
    score: number;
    evidence: string;
    rationale: string;
}