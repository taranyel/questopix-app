import { useEffect } from "react";
import { useRouteContext, useNavigate } from "@tanstack/react-router";
import type { MyRouterContext } from "src/routes/router";
import PathConsts from "src/routes/PathConstants";

const LogoutPage = () => {
    const context = useRouteContext({ strict: false }) as MyRouterContext;
    const navigate = useNavigate();

    useEffect(() => {
        if (context.auth?.isAuthenticated) {
            console.log("User is authenticated");
            context.auth.logout();
        } else {
            console.log("User is not authenticated", context.auth);
            navigate({ to: PathConsts.ROOT });
        }
    }, [context.auth, navigate]);

    return null;
};

export default LogoutPage;