// Vite 설정 — 개발 중 CORS 우회를 위해 /api 요청을 FastAPI로 프록시
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { resolve } from "path";

export default defineConfig({
  plugins: [react()],

  resolve: {
    alias: {
      // "@/components/..." 처럼 절대 경로 임포트 가능
      "@": resolve(__dirname, "src"),
    },
  },

  server: {
    port: 5173,
    proxy: {
      // 개발 서버에서 /api/** 요청을 FastAPI(8000)로 포워딩
      // 배포 시에는 nginx/CDN에서 같은 역할 수행
      "/api": {
        target: "http://localhost:8000",
        changeOrigin: true,
      },
    },
  },

  build: {
    // 청크 크기 경고 임계값 상향 — 라이브러리 번들 크기 인지용
    chunkSizeWarningLimit: 600,
    rollupOptions: {
      output: {
        // React, router, query를 별도 vendor 청크로 분리 → 배포 후 캐시 히트율 향상
        manualChunks: {
          "vendor-react": ["react", "react-dom", "react-router-dom"],
          "vendor-query": ["@tanstack/react-query"],
        },
      },
    },
  },

  test: {
    environment: "jsdom",
    globals: true,
    setupFiles: ["./src/test-setup.ts"],
  },
});
