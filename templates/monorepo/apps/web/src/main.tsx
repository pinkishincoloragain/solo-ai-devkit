// 앱 진입점 — QueryClient + Router + ErrorBoundary를 한곳에서 조립
import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { App } from "./App";

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 1000 * 60,      // 1분 캐시 — 대부분의 목록 뷰에 적합
      retry: 1,                   // 네트워크 오류 시 1회만 재시도
      refetchOnWindowFocus: false, // 탭 전환마다 재요청 방지
    },
  },
});

const root = document.getElementById("root");
if (!root) throw new Error("Root element not found");

createRoot(root).render(
  <StrictMode>
    <QueryClientProvider client={queryClient}>
      <BrowserRouter>
        <App />
      </BrowserRouter>
    </QueryClientProvider>
  </StrictMode>,
);
