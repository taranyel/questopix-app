import 'src/App.css'

import { RouterProvider } from "@tanstack/react-router";
import { router } from "src/routes/router";
import { useQueryClient } from "@tanstack/react-query";


import { useAuth } from "src/hooks/useAuth";

const App: React.FC = () => {
  const queryClient = useQueryClient();
  const auth = useAuth();

  if (!auth.initialized) {
    return (
      <div className="flex h-screen items-center justify-center">
        <div className="h-8 w-8 animate-spin rounded-full border-4 border-primary border-t-transparent"></div>
      </div>
    );
  }

  return (
    <RouterProvider
      router={router}
      // Providing the context to the router cleans up the code
      // This makes 'auth' and 'queryClient' available in all 'beforeLoad', 'loader', and 'component' hooks.
      // Auth will be useful for route protection
      context={{
        auth,
        queryClient: queryClient,
      }}
    />
  );
};

export default App;