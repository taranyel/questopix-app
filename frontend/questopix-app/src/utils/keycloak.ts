
import Keycloak from "keycloak-js";

const keycloakConfig = {
    url: import.meta.env.VITE_AUTH_AUTHORITY_URL,
    realm: import.meta.env.VITE_KEYCLOAK_REALM,
    clientId: import.meta.env.VITE_AUTH_AUTHORITY_CLIENT_ID,
};

console.log("Initializing Keycloak with config:", keycloakConfig);

const keycloakInstance = new Keycloak(keycloakConfig);

const getKeycloak = () => {
    return keycloakInstance;
};

export { getKeycloak };
