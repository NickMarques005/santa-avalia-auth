import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { visualizer } from "rollup-plugin-visualizer";
import tsconfigPaths from "vite-tsconfig-paths";
import path from "path";
import fs from "fs";

const HOST = "auth.santa-avalia-test.com";
const PORT = 8443;

// Certificados do HTTPS local (fora do repo). Só existem na máquina de dev; no build de deploy ficam de fora.
const devHttps = (host: string) => {
  const file = (kind: string) => path.resolve(__dirname, `../../certs/${host}-${kind}.pem`);
  return fs.existsSync(file("key")) ? { key: fs.readFileSync(file("key")), cert: fs.readFileSync(file("cert")) } : undefined;
};

export default defineConfig({
  plugins: [
    react(),
    visualizer({
      open: true,
      gzipSize: true,
      brotliSize: true,
      filename: "dist/stats.html",
    }),
    tsconfigPaths(),
  ],

  // força react-router a usar build de produção
  define: {
    "process.env.NODE_ENV": JSON.stringify("production"),
  },

  server: {
    https: devHttps("auth.santa-avalia-test.com"),
    host: HOST,
    port: PORT,
    hmr: {
      protocol: "wss",
      host: HOST,
      port: PORT,
    },
  },

  resolve: {
    alias: {
      "@shared-styles": path.resolve(__dirname, "./src/shared/styles"),
      "@shared": path.resolve(__dirname, "./src/shared"),
    },
  },

  css: {
    preprocessorOptions: {
      scss: {
        additionalData: `
          @use "@shared-styles/config/style-global-config" as *;
        `,
      },
    },
  },

  build: {
    // Avisa se algum chunk ainda ficar > 400KB após as separações
    chunkSizeWarningLimit: 400,

    rollupOptions: {
      output: {
        manualChunks: (id) => {
          // React core — carregado em toda página, fica separado e cacheável
          if (
            id.includes("node_modules/react/") ||
            id.includes("node_modules/react-dom/") ||
            id.includes("node_modules/react-router-dom/") ||
            id.includes("node_modules/react-router/")
          ) {
            return "vendor-react";
          }

          // Firebase — pesado e raramente muda, ideal para cache longo
          if (
            id.includes("node_modules/firebase/") ||
            id.includes("node_modules/@firebase/")
          ) {
            return "vendor-firebase";
          }

          // Framer Motion — animações, isolado
          if (id.includes("node_modules/framer-motion/")) {
            return "vendor-motion";
          }

          // React Icons — icones, agrupados para cache eficiente, mas separados do core
          if (id.includes("node_modules/react-icons/")) {
            return "vendor-icons";
          }

          // Formulários
          if (
            id.includes("node_modules/react-hook-form/") ||
            id.includes("node_modules/zod/") ||
            id.includes("node_modules/@hookform/")
          ) {
            return "vendor-forms";
          }

          // TanStack Query
          if (id.includes("node_modules/@tanstack/")) {
            return "vendor-query";
          }

          // Floating UI
          if (id.includes("node_modules/@floating-ui/")) {
            return "vendor-floating";
          }

          // Utilitários leves — agrupados juntos
          if (
            id.includes("node_modules/clsx/") ||
            id.includes("node_modules/uuid/") ||
            id.includes("node_modules/react-hot-toast/") ||
            id.includes("node_modules/react-spinners/")
          ) {
            return "vendor-utils";
          }
        },
      },
    },

    minify: "terser",
    terserOptions: {
      compress: {
        drop_console: true, // remove todos os console.log em produção
        drop_debugger: true,
        pure_funcs: ["console.warn", "console.error"], // remove warnings também
      },
    },
  },

  // Pré-bundling em dev — deixa o HMR mais rápido
  optimizeDeps: {
    include: [
      "react",
      "react-dom",
      "react-router-dom",
      "react-hook-form",
      "zod",
      "axios",
      "clsx",
    ],
    exclude: [
      "react-icons", // evita pré-bundle do pacote inteiro
    ],
  },
});
