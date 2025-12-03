import { Link } from "@tanstack/react-router";
import { ArrowLeft } from "lucide-react";
import { MARKETPLACE_STRINGS } from "src/lib/marketplace-strings";
import PathConstants from "src/routes/PathConstants";

const GameNotFound = () => {
    return (
        <div className="space-y-4 text-center">
            <p className="text-text-secondary">{MARKETPLACE_STRINGS.errors.notFoundMessage}</p>
            <Link
                to={PathConstants.MARKETPLACE}
                className="inline-flex items-center justify-center gap-2 rounded-lg border border-background-tertiary px-4 py-2 text-sm font-medium text-text-primary transition hover:border-accent-primary hover:text-text-primary"
            >
                <ArrowLeft className="h-4 w-4" />
                {MARKETPLACE_STRINGS.errors.backToMarketplaceLabel}
            </Link>
        </div>
    );
};

export default GameNotFound;

