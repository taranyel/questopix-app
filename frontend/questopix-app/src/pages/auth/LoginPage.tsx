import { useEffect } from "react";
import { useRouteContext, useNavigate } from "@tanstack/react-router";
import type { MyRouterContext } from "src/routes/router";
import PathConsts from "src/routes/PathConstants";


const LoginPage = () => {
    const context = useRouteContext({ strict: false }) as MyRouterContext;
    const navigate = useNavigate();

    useEffect(() => {
        if (!context.auth) {
            console.log("Auth context not found");
            return;
        }

        if (!context.auth.initialized) {
            console.log("Auth context not initialized");
            return;
        }

        if (context.auth.isAuthenticated) {
            console.log("User is authenticated");
            navigate({ to: PathConsts.ROOT });
        } else {
            console.log("User is not authenticated", context.auth);
            context.auth.login();
        }
    }, [context.auth, navigate]);
};

export default LoginPage;