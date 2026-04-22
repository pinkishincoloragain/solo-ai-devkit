/**
 * 공유 타입 패키지 공개 API
 *
 * 생성된 타입(./generated/api.ts)과 수동 작성 타입을 함께 re-export.
 * 생성 전에는 api.ts가 없으므로 주석 처리된 상태로 초기화.
 *
 * pnpm generate 실행 후 아래 주석을 해제하세요:
 *   export type { paths, components, operations } from "./generated/api";
 */

// --- 생성된 OpenAPI 타입 (pnpm generate 실행 후 활성화) ---
// export type { paths, components, operations } from "./generated/api";

// --- 수동 정의 타입 ---

export interface PaginatedResponse<T> {
  items: T[];
  total: number;
  page: number;
  page_size: number;
}

export interface ApiErrorResponse {
  detail: string;
  status_code?: number;
}
