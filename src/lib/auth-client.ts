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

type SessionState = ReturnType<typeof authClient.useSession>;
type Guard = "login" | "protected";
const sessionStore: Atom<SessionState> = authClient.$store.atoms.session;

const redirectChecks = new WeakMap<
  SessionState,
  { target: Guard; until: number }
>();
const redirectWindowMs = 1000;

async function refreshSession(current: SessionState) {
  if (!current.isRefetching) {
    await current.refetch();
  }

  if (sessionStore.value?.isRefetching === true) {
    await new Promise<void>((resolve) => {
      const unsubscribe = sessionStore.listen(({ isRefetching }) => {
        if (isRefetching) {
          return;
        }
        unsubscribe();
        resolve();
      });
    });
  }
  return sessionStore.value ?? sessionStore.get();
}

export async function getRouteSession(route: Guard) {
  const current = sessionStore.value ?? sessionStore.get();
  const check = redirectChecks.get(current);
  redirectChecks.delete(current);

  if (
    route === "login" &&
    sessionStore.lc > 0 &&
    !current.isPending &&
    !current.isRefetching &&
    current.data === null &&
    (current.error === null || current.error.status === 401)
  ) {
    return null;
  }

  if (check?.target === route && performance.now() < check.until) {
    return current.data;
  }

  const state = await refreshSession(current);
  if (state.error !== null && state.error.status !== 401) {
    throw new Error("Nie udało się sprawdzić sesji.", { cause: state.error });
  }

  const target = state.data === null ? "login" : "protected";
  if (route !== target) {
    redirectChecks.set(state, {
      target,
      until: performance.now() + redirectWindowMs,
    });
  }

  return state.data;
}
