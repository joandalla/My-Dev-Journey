import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  server: {
    port: 5173,
    open: true,
    hmr: {
      protocol: "ws",
      host: "localhost",
    },
  },
  build: {
    // Größenwarnung auf 1000kb erhöhen (für recharts und syntax-highlighter)
    chunkSizeWarningLimit: 1000,

    // Rollup-Optionen für besseres Code-Splitting
    rollupOptions: {
      output: {
        // Manuelle Chunk-Aufteilung für große Bibliotheken
        manualChunks: {
          // React und React Router
          "react-vendor": ["react", "react-dom", "react-router-dom"],

          // Formular-Bibliotheken
          "form-vendor": ["react-hook-form", "yup", "@hookform/resolvers"],

          // Chart-Bibliothek
          recharts: ["recharts"],

          // Syntax-Highlighter (groß!)
          syntax: ["react-syntax-highlighter"],

          // Markdown
          markdown: ["react-markdown"],
        },
      },
    },

    // Sourcemaps für Produktion (optional, für Debugging)
    sourcemap: false,

    // Minifizierung aktivieren
    minify: "terser",
    terserOptions: {
      compress: {
        drop_console: true, // Entfernt console.log in Produktion
        drop_debugger: true,
      },
    },
  },

  // Optimierungen für die Entwicklung
  optimizeDeps: {
    include: [
      "react",
      "react-dom",
      "react-router-dom",
      "recharts",
      "react-syntax-highlighter",
      "react-markdown",
    ],
  },
});
