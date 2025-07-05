import { defineConfig } from "astro/config";
import UnoCSS from "unocss/astro";
import vercel from "@astrojs/vercel";

export default defineConfig({
    integrations: [
        UnoCSS({
            injectReset: true,
        }),
    ],
    adapter: vercel(),
});
