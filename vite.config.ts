import { defineConfig, loadEnv } from "vite";
import { tanstackStart } from "@tanstack/react-start/plugin/vite";
import viteReact from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import tsConfigPaths from "vite-tsconfig-paths";
import { nitro } from "nitro/vite";

// Resolve the public site URL at build time:
// 1. SITE_URL (set it once the domain exists), 2. Vercel's production domain, 3. local dev.
function resolveSiteUrl(env: Record<string, string>): string {
  const explicit = env.SITE_URL || env.VITE_SITE_URL;
  if (explicit) return explicit;
  const vercel = env.VERCEL_PROJECT_PRODUCTION_URL || env.VERCEL_URL;
  if (vercel) return `https://${vercel}`;
  return "http://localhost:8080";
}

// Sent with every response in production.
const SECURITY_HEADERS = {
  "Strict-Transport-Security": "max-age=63072000; includeSubDomains",
  "X-Content-Type-Options": "nosniff",
  "X-Frame-Options": "SAMEORIGIN",
  "Referrer-Policy": "strict-origin-when-cross-origin",
  "Permissions-Policy": "camera=(), microphone=(), geolocation=(), payment=()",
  "Cross-Origin-Opener-Policy": "same-origin",
};

export default defineConfig(({ command, mode }) => {
  const env = { ...loadEnv(mode, process.cwd(), ""), ...process.env } as Record<string, string>;

  return {
    server: { host: "::", port: 8080 },
    define: {
      "import.meta.env.VITE_SITE_URL": JSON.stringify(resolveSiteUrl(env)),
    },
    resolve: {
      alias: { "@": `${process.cwd()}/src` },
      dedupe: [
        "react",
        "react-dom",
        "react/jsx-runtime",
        "react/jsx-dev-runtime",
        "@tanstack/react-query",
        "@tanstack/query-core",
      ],
    },
    plugins: [
      tailwindcss(),
      tsConfigPaths({ projects: ["./tsconfig.json"] }),
      tanstackStart({
        // Use src/server.ts (SSR error wrapper) as the server entry.
        server: { entry: "server" },
        importProtection: {
          behavior: "error",
          client: { files: ["**/server/**"], specifiers: ["server-only"] },
        },
      }),
      // Nitro picks the deployment preset automatically (Vercel on Vercel, Node server locally).
      ...(command === "build"
        ? [
            nitro({
              routeRules: {
                "/**": { headers: SECURITY_HEADERS },
                "/documents/**": {
                  headers: { ...SECURITY_HEADERS, "Cache-Control": "public, max-age=86400" },
                },
              },
            }),
          ]
        : []),
      viteReact(),
    ],
  };
});
