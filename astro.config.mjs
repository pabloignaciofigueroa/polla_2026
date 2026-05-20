import { defineConfig } from "astro/config";
import react from "@astrojs/react";
import vercel from "@astrojs/vercel";

// https://astro.build/config
export default defineConfig({
  output: "static",
  adapter: vercel({
    webAnalytics: { enabled: false },
    imageService: true,
  }),
  integrations: [react()],
  vite: {
    ssr: {
      noExternal: ["three", "@react-three/fiber", "@react-three/drei"],
    },
    optimizeDeps: {
      include: ["gsap", "lenis", "canvas-confetti", "howler", "lottie-web"],
    },
  },
  server: {
    port: 4321,
    host: true,
  },
  devToolbar: {
    enabled: true,
  },
});
