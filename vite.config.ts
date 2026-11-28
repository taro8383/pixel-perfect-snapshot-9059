// @lovable.dev/vite-tanstack-config already includes the following — do NOT add them manually
// or the app will break with duplicate plugins:
//   - TanStack devtools (dev-only, first), tanstackStart, viteReact, tailwindcss, tsConfigPaths,
//     nitro (build-only using cloudflare as a default target), VITE_* env injection, @ path alias,
//     React/TanStack dedupe, error logger plugins, and sandbox detection (port/host/strictPort).
// Never set ssr.external or resolve.external: the Worker has no runtime module resolution, so
// the build fails. Never add compression (compressPublicAssets, vite-plugin-compression):
// hosting already compresses at the edge.
// You can pass additional config via defineConfig({ vite: { ... }, etc... }) if needed.
import { defineConfig } from "@lovable.dev/vite-tanstack-config";

export default defineConfig({
  vite: {
    // GitHub Pages project sites live under /<repo-name>/. The deploy workflow
    // sets VITE_BASE_PATH; local builds and Lovable stay at '/'.
    base: process.env["VITE_BASE_PATH"] || "/",
  },
  tanstackStart: {
    // Redirect TanStack Start's bundled server entry to src/server.ts (our SSR error wrapper).
    // nitro/vite builds from this
    server: { entry: "server" },
    // Lovable forces crawlLinks to false during its builds, so list every route explicitly.
    pages: [
      { path: '/' },
      { path: '/guides' },
      { path: '/guides/' },
      { path: '/guides/montenegro-relocation-concierge-vs-law-firm' },
      { path: '/guides/bank-account-and-residency-catch-22' },
      { path: '/guides/montenegro-residency-routes-2026-2027' },
      { path: '/guides/renting-apartment-montenegro-long-term' },
      { path: '/guides/cost-of-living-montenegro-2026' },
      { path: '/guides/moving-to-montenegro-checklist' },
      { path: '/locations' },
      { path: '/locations/' },
      { path: '/locations/tivat-kotor-bay-relocation' },
      { path: '/locations/budva-riviera-relocation' },
      { path: '/locations/podgorica-relocation' },
      { path: '/locations/kolasin-relocation' },
      { path: '/locations/danilovgrad-relocation' },
      { path: '/locations/bar-ulcinj-relocation' },
      { path: '/guides/white-card-bijeli-karton-registration' },
      { path: '/guides/montenegro-utilities-epcg-water-internet' },
      { path: '/guides/montenegro-sim-esim-and-local-apps' },
      { path: '/guides/apostilles-and-court-translators-montenegro' },
      { path: '/guides/finding-reliable-tradespeople-montenegro' },
      { path: '/guides/montenegro-private-healthcare-and-insurance' },
      { path: '/about/our-29-month-montenegro-story' },
      { path: '/guides/buying-a-car-and-driving-in-montenegro' },
      { path: '/guides/moving-to-montenegro-with-family-and-pets' },
      { path: '/guides/moving-to-montenegro-from-uk-us-eu' },
      { path: '/services/property-watch-and-maintenance' },
      { path: '/resources/montenegro-expat-glossary' },
    ],
    // Generate a real static HTML file for every route so search engines can crawl the site.
    prerender: {
      enabled: true,
      crawlLinks: true,
      concurrency: 8,
      failOnError: true,
    },
  },
});
