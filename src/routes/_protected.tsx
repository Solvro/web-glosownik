import { Outlet, createFileRoute, redirect } from "@tanstack/react-router";

import { authClient } from "@/lib/auth-client.ts";

export const Route = createFileRoute("/_protected")({
  beforeLoad: async ({ location }) => {
    const { data: session, error } = await authClient.getSession();

    if (error !== null) {
      throw new Error("Unauthorized");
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
  pendingComponent: () => <div>Loading...</div>,
  pendingMs: 0,
  pendingMinMs: 0,
  component: Outlet,
});
