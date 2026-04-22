#!/usr/bin/env node
/**
 * OpenAPI → TypeScript 자동 생성 스크립트
 *
 * 실행: pnpm --filter @<PROJECT_NAME>/shared-types generate
 *
 * 동작:
 * 1. FastAPI dev 서버(localhost:8000)에서 openapi.json 다운로드
 * 2. openapi-typescript로 타입 생성 → src/generated/api.ts
 * 3. src/index.ts에서 re-export
 *
 * CI에서는 API 서버를 먼저 띄운 뒤 이 스크립트를 실행.
 * (docker compose up -d api && pnpm generate)
 */

import { execSync } from "node:child_process";
import { existsSync, mkdirSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = dirname(fileURLToPath(import.meta.url));
const ROOT = join(__dirname, "..");
const OUTPUT = join(ROOT, "src", "generated", "api.ts");
const API_URL = process.env.API_URL ?? "http://localhost:8000";
const OPENAPI_URL = `${API_URL}/openapi.json`;

// 출력 디렉토리 생성
if (!existsSync(join(ROOT, "src", "generated"))) {
  mkdirSync(join(ROOT, "src", "generated"), { recursive: true });
}

console.log(`Fetching OpenAPI schema from ${OPENAPI_URL} …`);
try {
  execSync(
    `npx openapi-typescript "${OPENAPI_URL}" -o "${OUTPUT}"`,
    { stdio: "inherit", cwd: ROOT }
  );
  console.log(`✓ Generated: ${OUTPUT}`);
} catch (err) {
  console.error("✗ Generation failed. Is the API server running?");
  console.error(`  Start it with: cd apps/api && uvicorn src.main:app --reload`);
  process.exit(1);
}
