import { MARKETPLACE_STRINGS } from "src/lib/marketplace-strings";

const formatDuration = (duration?: string | null) => {
    if (!duration || duration.trim() === "") {
        return MARKETPLACE_STRINGS.formatting.durationUnknown;
    }

    const numeric = Number(duration);
    if (Number.isFinite(numeric)) {
        return MARKETPLACE_STRINGS.formatting.durationMinutes(numeric);
    }

    return MARKETPLACE_STRINGS.formatting.durationText(duration);
};

const formatMentalDifficulty = (mentalDifficulty?: number | null) => {
    if (mentalDifficulty === null || mentalDifficulty === undefined) {
        return MARKETPLACE_STRINGS.formatting.mentalUnknown;
    }

    return MARKETPLACE_STRINGS.formatting.mentalValue(mentalDifficulty);
};

const formatPhysicalDifficulty = (physicalDifficulty?: number | null) => {
    if (physicalDifficulty === null || physicalDifficulty === undefined) {
        return MARKETPLACE_STRINGS.formatting.physicalUnknown;
    }

    return MARKETPLACE_STRINGS.formatting.physicalValue(physicalDifficulty);
};

export { formatDuration, formatMentalDifficulty, formatPhysicalDifficulty };
