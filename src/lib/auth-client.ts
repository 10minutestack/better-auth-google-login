import { createAuthClient } from "better-auth/react";
import { adminClient } from "better-auth/client/plugins";

// baseURL is optional when the client and the server share the same origin.
export const authClient = createAuthClient({ plugins: [adminClient()] });

export const { signIn, signUp, signOut, useSession } = authClient;
