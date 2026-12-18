import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

// SERVER_PORT wahi hona chahiye jo server/.env me PORT hai
const SERVER_PORT = 5055;

export default defineConfig({
  plugins: [react(), tailwindcss()],
  server: {
    port: 5180, // website yahan khulegi: http://localhost:5180
    strictPort: true,
    proxy: { "/api": `http://localhost:${SERVER_PORT}` },
  },
});
