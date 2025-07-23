import type { APIRoute } from "astro";
import Stats from "../components/Stats.svelte";
import { render } from "svelte/server";

export const prerender = false;

export const GET: APIRoute = async () => {
    const time = new Date().toString();

    const stats = render(Stats, { props: { time } });

    return new Response(stats.body, {
        status: 200,
        headers: {
            "Content-Type": "image/svg+xml",
            "Cache-Control": "public, max-age=300", // 5 minutes cache
            "Vercel-CDN-Cache-Control": "max-age=300",
            "CDN-Cache-Control": "max-age=300",
        },
    });
};
