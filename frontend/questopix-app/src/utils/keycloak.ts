
import Keycloak from "keycloak-js";
import config from "src/lib/config";

let keycloakInstance: Keycloak | undefined;

const getKeycloak = () => {
    if (!keycloakInstance) {
        console.log("Initializing Keycloak instance...");
        keycloakInstance = new Keycloak({
            url: config.authority,
            realm: config.realm,
            clientId: config.clientId,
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
