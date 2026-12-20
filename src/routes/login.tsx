import { createFileRoute, redirect, useRouter } from "@tanstack/react-router";
import * as z from "zod";

import { Loading } from "@/components/loading.tsx";
import { Button } from "@/components/ui/button.tsx";
import { getRouteSession } from "@/lib/auth-client.ts";

function isInternalRedirect(value: string) {
  if (!value.startsWith("/") || value.startsWith("//")) {
    return false;
  }

  const { origin } = window.location;
  const url = URL.parse(value, origin);

  return (
    url?.origin === origin &&
    !url.pathname.startsWith("//") &&
    !/^\/login\/*$/iu.test(url.pathname)
  );
}

const loginSearchSchema = z.object({
  redirect: z
    .string()
    .trim()
    .refine(isInternalRedirect, "Nieprawidłowy adres powrotu.")
    .optional()
    .catch(undefined),
});

export const Route = createFileRoute("/login")({
  validateSearch: loginSearchSchema,
  beforeLoad: async ({ search }) => {
    const session = await getRouteSession("login");

    if (session !== null) {
      return redirect({
        href: search.redirect ?? "/dashboard",
        replace: true,
      });
    }
  },
  pendingComponent: Loading,
  pendingMs: 0,
  pendingMinMs: 0,
  component: LoginPage,
});

function LoginPage() {
  const router = useRouter();
  const { redirect: redirectTo = "/dashboard" } = Route.useSearch();

  const handleSuccess = () => {
    router.history.replace(redirectTo);
  };

  return (
    <Button type="button" onClick={handleSuccess}>
      Test przekierowania
    </Button>
  );
}
