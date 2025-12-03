import { MARKETPLACE_STRINGS } from "src/lib/marketplace-strings";

type GameNoLoadProps = {
    errorMessage?: string;
    onRetry: () => void;
    isFetching: boolean;
};

const GameNoLoad = ({ errorMessage, onRetry, isFetching }: GameNoLoadProps) => {
    return (
        <div className="space-y-4 text-text-secondary">
            <p className="text-red-300">
                {MARKETPLACE_STRINGS.errors.loadFailed(errorMessage)}
            </p>
            <button
                type="button"
                className={`inline-flex items-center gap-2 rounded-lg border border-background-tertiary px-4 py-2 text-sm font-medium transition hover:border-accent-primary hover:text-text-primary ${isFetching ? "opacity-70" : ""}`}
                onClick={onRetry}
                disabled={isFetching}
            >
                {MARKETPLACE_STRINGS.errors.retryLabel}
            </button>
        </div>
    );
};

export default GameNoLoad;

