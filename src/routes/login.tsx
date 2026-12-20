import { createFileRoute } from "@tanstack/react-router";
import * as z from "zod";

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
  component: RouteComponent,
});

function RouteComponent() {
  return <div>Hello /login!</div>;
}
