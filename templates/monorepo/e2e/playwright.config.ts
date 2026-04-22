import { defineConfig, devices } from "@playwright/test";

/**
 * E2E 설정 — 솔로 개발자 기준으로 최소 브라우저만 실행
 * 모바일 뷰포트 포함: PR 리뷰 시 모바일 레이아웃 회귀 조기 감지
 */
export default defineConfig({
  testDir: "./tests",
  // 모든 테스트 완료 전까지 기다림 (병렬 실행 시 stdout 혼잡 방지)
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 1 : 0,
  // CI에서는 단일 워커 — 리소스 절약
  workers: process.env.CI ? 1 : undefined,
  reporter: [
    ["list"],
    ["html", { outputFolder: "playwright-report", open: "never" }],
  ],
  use: {
    // 로컬 개발 서버 — CI에서는 webServer 옵션으로 자동 기동
    baseURL: process.env.BASE_URL ?? "http://localhost:5173",
    trace: "on-first-retry",
    screenshot: "only-on-failure",
  },
  projects: [
    {
      name: "chromium",
      use: { ...devices["Desktop Chrome"] },
    },
    // 모바일 PR 리뷰 흐름 검증
    {
      name: "mobile-chrome",
      use: { ...devices["Pixel 7"] },
    },
  ],
  // CI: 테스트 전에 dev 서버 자동 시작
  webServer: process.env.CI
    ? {
        command: "pnpm --filter web dev",
        url: "http://localhost:5173",
        reuseExistingServer: false,
        timeout: 60_000,
      }
    : undefined,
});
