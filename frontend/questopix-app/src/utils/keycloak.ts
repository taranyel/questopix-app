
import Keycloak from "keycloak-js";

let keycloakInstance: Keycloak | undefined;

const getKeycloak = () => {
    if (!keycloakInstance) {
        console.log("Initializing Keycloak instance...");
        keycloakInstance = new Keycloak({
            url: import.meta.env.VITE_AUTH_AUTHORITY_URL,
            realm: import.meta.env.VITE_KEYCLOAK_REALM,
            clientId: import.meta.env.VITE_AUTH_AUTHORITY_CLIENT_ID,
        });
    }
    return keycloakInstance;
};

let initializationPromise: Promise<boolean> | undefined;

const initializeKeycloak = () => {
    const keycloak = getKeycloak();
    if (!initializationPromise) {
        initializationPromise = keycloak.init({
            onLoad: "check-sso",
        });
    }
    return initializationPromise;
};

export { getKeycloak, initializeKeycloak };
