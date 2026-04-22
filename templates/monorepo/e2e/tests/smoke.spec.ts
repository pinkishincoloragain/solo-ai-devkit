import { test, expect } from "@playwright/test";

/**
 * Smoke test — 배포 후 최소 동작 확인
 * 세부 기능 테스트는 feature별 스펙 파일로 분리
 */
test.describe("smoke", () => {
  test("홈 페이지가 정상 로드된다", async ({ page }) => {
    await page.goto("/");
    // 500, 404 페이지가 아닌 정상 컨텐츠 확인
    await expect(page).not.toHaveTitle(/error|not found/i);
    await expect(page.locator("body")).toBeVisible();
  });

  test("존재하지 않는 경로는 404 페이지로 이동한다", async ({ page }) => {
    await page.goto("/this-path-does-not-exist-xyz");
    await expect(page.getByText(/404|찾을 수 없/i)).toBeVisible();
  });

  test("API 헬스체크 엔드포인트가 응답한다", async ({ request }) => {
    // 프론트가 아닌 API 직접 호출 — baseURL 덮어쓰기
    const apiUrl = process.env.API_URL ?? "http://localhost:8000";
    const response = await request.get(`${apiUrl}/api/health`);
    expect(response.ok()).toBeTruthy();
    const body = await response.json();
    expect(body.status).toBe("ok");
  });
});
