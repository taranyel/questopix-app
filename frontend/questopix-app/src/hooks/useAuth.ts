import { useState, useEffect } from "react";
import { getKeycloak, initializeKeycloak } from "src/utils/keycloak";

export const useAuth = () => {
    const [isInitialized, setIsInitialized] = useState(false);
    const [isAuthenticated, setIsAuthenticated] = useState(false);
    const [user, setUser] = useState<{
        username?: string;
        name?: string;
        email?: string;
    }>({});

    const keycloak = getKeycloak();

    useEffect(() => {
        // helper function to update state
        const updateState = (auth: boolean) => {
            setIsAuthenticated(auth);
            if (auth) {
                setUser({
                    username: keycloak.tokenParsed?.preferred_username,
                    name: keycloak.tokenParsed?.name,
                    email: keycloak.tokenParsed?.email,
                });
            } else {
                setUser({});
            }
        };

        // initialize keycloak
        initializeKeycloak()
            .then((authenticated) => {
                // after init, we want to set the state
                updateState(authenticated);
                setIsInitialized(true);

                console.log("Keycloak initialized", keycloak);
            })

        // Event listeners for dynamic updates
        keycloak.onAuthSuccess = () => {
            updateState(true);
        };

        keycloak.onAuthLogout = () => {
            updateState(false);
        };

        keycloak.onTokenExpired = () => {
            keycloak.updateToken(30).catch(() => {
                console.error('Failed to refresh token');
            });
        };
    }, [keycloak]);

    // return undefined if not initialized
    if (!isInitialized) return undefined;
    // else return auth object
    else return {
        isAuthenticated,
        user,
        login: () => keycloak.login(),
        logout: () => keycloak.logout({ redirectUri: window.location.origin }),
    };
};
