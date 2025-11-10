const PathConstants = {
    ROOT: "/",

    LOGIN: "/login",
    LOGOUT: "/logout",    

    // PUBLIC
    MARKETPLACE: "/marketplace",
    MARKETPLACE_DETAIL: "/marketplace/$gameId",

    // PROTECTED
    MY_GAMES: "/user/games",
    MY_GAMES_DETAIL: "/user/games/$gameId",
        // routes for editor
    EDIT_GAME: "/user/games/$gameId/edit",
    NEW_GAME: "/user/games/new",
} as const;

export default PathConstants;