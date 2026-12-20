import { inferAdditionalFields } from "better-auth/client/plugins";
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
