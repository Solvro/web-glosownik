import { inferAdditionalFields } from "better-auth/client/plugins";
import type { Atom } from "better-auth/react";
import { createAuthClient } from "better-auth/react";

import { env } from "@/env.ts";

export const authClient = createAuthClient({
  baseURL: env.VITE_API_URL,
  basePath: "/api/v1/auth",
  sessionOptions: {
    refetchInterval: 60,
  },
  plugins: [
    inferAdditionalFields({
      user: {
        name: {
          type: "string",
          required: false,
        },
        surname: {
          type: "string",
          required: false,
        },
      },
    }),
  ],
});

const sessionStore: Atom<ReturnType<typeof authClient.useSession>> =
  authClient.$store.atoms.session;

export async function refreshSession() {
  await sessionStore.get().refetch();
  return sessionStore.get();
}
