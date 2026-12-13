import { defineConfig } from "nitro";

export default defineConfig({
  preset: "cloudflare_module",
  compatibilityDate: "2026-12-14",
  cloudflare: {
    wrangler: {
      name: "groove-vault-player",
      workers_dev: true,
    },
  },
});
