import { useState, useEffect, useRef } from "react";
import { getKeycloak } from "src/utils/keycloak";

export const useAuth = () => {
    const [isInitialized, setIsInitialized] = useState(false);
    const [isAuthenticated, setIsAuthenticated] = useState(false);
    const [user, setUser] = useState<{
        username?: string;
        name?: string;
        email?: string;
    }>({});

    const keycloak = getKeycloak();
    const didInit = useRef(false);

    useEffect(() => {
        if (didInit.current) return;
        didInit.current = true;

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

        keycloak
            .init({
                // this will check if the user is already logged in
                onLoad: "check-sso",
            })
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

    const login = () => keycloak.login();
    const logout = () => keycloak.logout({ redirectUri: window.location.origin });

    return {
        initialized: isInitialized,
        isAuthenticated,
        user,
        login,
        logout,
    };
};
