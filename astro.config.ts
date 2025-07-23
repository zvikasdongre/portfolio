import { defineConfig } from "astro/config";
import UnoCSS from "unocss/astro";
import vercel from "@astrojs/vercel";
import svelte from "@astrojs/svelte";

export default defineConfig({
    integrations: [
        UnoCSS({
            injectReset: true,
        }),
        svelte(),
    ],
    adapter: vercel(),
});
