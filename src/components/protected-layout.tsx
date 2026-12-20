import { Navigate, Outlet, useLocation } from "@tanstack/react-router";

import { Loading } from "@/components/loading.tsx";
import { authClient } from "@/lib/auth-client.ts";

export function ProtectedLayout() {
  const { data: session, isPending, error } = authClient.useSession();
  const { href, pathname } = useLocation();

  if (isPending) {
    return <Loading />;
  }

  if (pathname === "/login") {
    return null;
  }

  if (error !== null && error.status !== 401) {
    throw new Error("Nie udało się sprawdzić sesji.", { cause: error });
  }

  return session === null || error !== null ? (
    <Navigate to="/login" search={{ redirect: href }} replace />
  ) : (
    <Outlet />
  );
}
