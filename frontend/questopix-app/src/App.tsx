import 'src/App.css'

import { RouterProvider } from "@tanstack/react-router";
import { router } from "src/routes/router";
import { useQueryClient } from "@tanstack/react-query";

// import { useAuth } from "./auth/AuthProvider";

const useExampleAuth = () => {
  const auth = { isAuthenticated: true }; // Testing authenticated state
  return auth;
};

const App: React.FC = () => {
  const authState = useExampleAuth();
  const queryClient = useQueryClient();

  return (
    <RouterProvider
      router={router}
      // Providing the context to the router cleans up the code
      // This makes 'auth' and 'queryClient' available in all 'beforeLoad', 'loader', and 'component' hooks.
      // Auth will be useful for route protection
      context={{
        auth: authState,
        queryClient: queryClient,
      }}
    />
  );
};

export default App;