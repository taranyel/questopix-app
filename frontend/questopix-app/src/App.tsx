import 'src/App.css'

import { RouterProvider } from "@tanstack/react-router";
import { router } from "src/routes/router";
import { useQueryClient } from "@tanstack/react-query";


import { useAuth } from "src/hooks/useAuth";

const App: React.FC = () => {
  const queryClient = useQueryClient();
  const auth = useAuth();

  // if auth is not initialized, return null
  // I don't know if this is the best way to handle this, but it doesn't work without it
  if (!auth) {
    return null;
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