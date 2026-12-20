import { createFileRoute, useRouter } from "@tanstack/react-router";
import * as z from "zod";

import { Button } from "@/components/ui/button.tsx";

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
  component: LoginPage,
});

function LoginPage() {
  const router = useRouter();
  const { redirect = "/dashboard" } = Route.useSearch();

  const handleSuccess = async () => {
    await router.invalidate();
    router.history.replace(redirect);
  };

  return (
    <Button
      type="button"
      onClick={() => {
        void handleSuccess();
      }}
    >
      Test przekierowania
    </Button>
  );
}
