import { toNextJsHandler } from "better-auth/next-js";
import { auth } from "@/lib/auth";

// Exposes every Better Auth endpoint under /api/auth/*
export const { GET, POST } = toNextJsHandler(auth);
