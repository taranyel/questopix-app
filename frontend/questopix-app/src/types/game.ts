export type ActionDomainEntity = {
    actionId: number;
    content: string;
    scoreChange: number | null;
    actionType: string;
    order: number | null;
};

export type LocationDomainEntity = {
    // Placeholder until backend shape is finalized
    [key: string]: unknown;
};

export type StageDomainEntity = {
    stageId: number;
    name: string;
    description: string;
    image: string | null;
    stageType: string;
    order: number | null;
    actions: ActionDomainEntity[];
    location: LocationDomainEntity | null;
};

export type GameDomainEntity = {
    gameId: string;
    name: string;
    description: string;
    coverImage?: string | null;
    startText?: string | null;
    endText?: string | null;
    expectedDuration?: string | null;
    mentalDifficulty?: number | null;
    physicalDifficulty?: number | null;
    isPublic?: boolean;
    isPublished?: boolean;
    creatorUsername?: string | null;
    stages?: StageDomainEntity[] | null;
};
