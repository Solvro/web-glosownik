import { createFileRoute, redirect } from "@tanstack/react-router";

import { Loading } from "@/components/loading.tsx";
import { ProtectedLayout } from "@/components/protected-layout.tsx";
import { getRouteSession } from "@/lib/auth-client.ts";

export const Route = createFileRoute("/_protected")({
  beforeLoad: async ({ location }) => {
    const session = await getRouteSession("protected");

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
