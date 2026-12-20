import { createFileRoute, redirect } from "@tanstack/react-router";

import { Loading } from "@/components/loading.tsx";
import { ProtectedLayout } from "@/components/protected-layout.tsx";
import { authClient } from "@/lib/auth-client.ts";

export const Route = createFileRoute("/_protected")({
  beforeLoad: async ({ location }) => {
    const { data: session, error } = await authClient.getSession();

    if (error !== null && error.status !== 401) {
      throw new Error("Nie udało się sprawdzić sesji.", {
        cause: error,
      });
    }

    if (session === null) {
      return redirect({
        to: "/login",
        search: {
          redirect: location.href,
        },
      });
    }

    return { session };
  },
  pendingComponent: Loading,
  pendingMs: 0,
  pendingMinMs: 0,
  component: ProtectedLayout,
});
