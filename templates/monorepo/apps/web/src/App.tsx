// 라우트 정의 — 페이지 추가 시 여기만 수정
import { Routes, Route, Navigate } from "react-router-dom";
import { Suspense, lazy } from "react";

// 코드 스플리팅 — 각 페이지를 별도 청크로 분리하여 초기 로드 최소화
const HomePage = lazy(() => import("./pages/HomePage"));
const NotFoundPage = lazy(() => import("./pages/NotFoundPage"));

function LoadingFallback() {
  return (
    <div style={{ display: "flex", alignItems: "center", justifyContent: "center", height: "100vh" }}>
      <span>Loading…</span>
    </div>
  );
}

export function App() {
  return (
    <Suspense fallback={<LoadingFallback />}>
      <Routes>
        <Route path="/" element={<HomePage />} />
        {/* 새 라우트를 여기 추가 */}
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </Suspense>
  );
}
