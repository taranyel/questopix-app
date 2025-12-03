const GameLoading = () => {
    return (
        <div className="space-y-4">
            <div className="h-4 w-32 animate-pulse rounded bg-background-tertiary/70" />
            <div className="h-8 w-2/3 animate-pulse rounded bg-background-tertiary/70" />
            <div className="h-20 w-full animate-pulse rounded bg-background-tertiary/70" />
        </div>
    );
};

export default GameLoading;