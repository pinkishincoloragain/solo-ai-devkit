import { type Page, type Locator } from "@playwright/test";

/**
 * 페이지 오브젝트 기반 클래스
 * 반복되는 네비게이션/대기 로직을 한곳에서 관리
 */
export class BasePage {
  constructor(protected readonly page: Page) {}

  async goto(path: string = "/"): Promise<void> {
    await this.page.goto(path);
    await this.page.waitForLoadState("networkidle");
  }

  protected locator(selector: string): Locator {
    return this.page.locator(selector);
  }
}
