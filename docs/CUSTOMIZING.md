# CUSTOMIZING — 내 스택에 맞게 템플릿 적용하기

> 솔로 개발자 + AI 에이전트 위임 워크플로우 기준으로 작성됨.
> "최소한의 결정, 최대한의 위임"이 핵심 원칙.

---

## 1. 템플릿 선택 기준

| 상황 | 권장 템플릿 |
|------|------------|
| 풀스택 (React + FastAPI) | `templates/monorepo/` |
| API 서버만 (모바일 앱 백엔드 등) | `templates/fastapi-only/` |
| 프론트만 (정적 사이트, 외부 API 사용) | `templates/vite-only/` |

```bash
# 적용 스크립트 사용
./scripts/apply-template.sh monorepo my-project
./scripts/apply-template.sh fastapi-only my-api
./scripts/apply-template.sh vite-only my-site
```

---

## 2. 공통 치환 목록

`apply-template.sh`가 자동으로 처리하지만, 수동 적용 시 아래를 모두 교체:

| 플레이스홀더 | 예시 |
|-------------|------|
| `<PROJECT_NAME>` | `budgetly` |
| `@<PROJECT_NAME>/shared-types` | `@budgetly/shared-types` |

---

## 3. 데이터베이스 교체

### PostgreSQL → SQLite (로컬 개발/프로토타입)

`apps/api/.env`:
```
DATABASE_URL=sqlite:///./dev.db
```

`apps/api/pyproject.toml` — psycopg 의존성 제거:
```toml
# 제거: "psycopg[binary]>=3.1.0",
```

`apps/api/src/database.py`:
```python
# SQLite는 connect_args 추가 필요
engine = create_engine(
    settings.database_url,
    connect_args={"check_same_thread": False},  # SQLite 전용
)
```

### PostgreSQL → MySQL/MariaDB

```toml
# pyproject.toml
"pymysql>=1.1.0",  # psycopg 대신
```

```
DATABASE_URL=mysql+pymysql://user:password@localhost:3306/appdb
```

---

## 4. 인증 추가

> ⚠️ 인증 변경은 AGENTS.md의 "Stop zone"입니다. 에이전트에 위임하지 마세요.

### JWT 기반 (권장)

```toml
# pyproject.toml
"python-jose[cryptography]>=3.3.0",
"passlib[bcrypt]>=1.7.0",
```

`src/routers/auth.py` 추가:
```python
from fastapi import APIRouter, Depends
from fastapi.security import OAuth2PasswordRequestForm
# ... JWT 발급 로직
```

`src/main.py`에 라우터 등록:
```python
from .routers.auth import router as auth_router
api_router.include_router(auth_router, prefix="/auth")
```

프론트 (`src/lib/api.ts`) — Authorization 헤더 자동 삽입:
```typescript
// 토큰을 zustand store에서 읽어 헤더에 추가
headers: {
  "Content-Type": "application/json",
  ...(token ? { Authorization: `Bearer ${token}` } : {}),
  ...init?.headers,
},
```

---

## 5. 스타일링 추가

### Tailwind CSS

```bash
# vite-only / monorepo web 디렉토리에서
pnpm add -D tailwindcss @tailwindcss/vite
```

`vite.config.ts`:
```typescript
import tailwindcss from "@tailwindcss/vite";

plugins: [react(), tailwindcss()],
```

`src/index.css`:
```css
@import "tailwindcss";
```

`src/main.tsx`에 import 추가:
```typescript
import "./index.css";
```

### shadcn/ui (Tailwind 기반 컴포넌트)

```bash
npx shadcn@latest init
npx shadcn@latest add button card input
```

---

## 6. 환경별 설정

### 로컬 개발

```bash
# apps/api
cp .env.example .env
# DATABASE_URL, SECRET_KEY 수정

# apps/web (또는 vite-only)
echo "VITE_API_URL=http://localhost:8000" > .env.local
```

### CI (GitHub Actions)

`.github/workflows/ci.yml`의 `env` 섹션에 Secrets 연결:
```yaml
env:
  DATABASE_URL: ${{ secrets.DATABASE_URL }}
  SECRET_KEY: ${{ secrets.SECRET_KEY }}
```

### 프로덕션

환경 변수 우선순위: 시스템 env > `.env` 파일 (pydantic-settings 기본 동작)

```bash
# 프로덕션에서는 .env 파일 없이 시스템 환경 변수만 사용
export DATABASE_URL="postgresql+psycopg://..."
export SECRET_KEY="$(openssl rand -hex 32)"
export DEBUG="false"
```

---

## 7. OpenAPI → TypeScript 타입 자동 생성

### 최초 설정

```bash
# API 서버 먼저 기동
cd apps/api && uvicorn src.main:app --reload &

# 타입 생성
pnpm --filter @<PROJECT_NAME>/shared-types generate
```

### CI 자동화

`.github/workflows/ci.yml`에 추가:
```yaml
- name: Generate shared types
  run: |
    docker compose up -d db
    cd apps/api && uv run uvicorn src.main:app &
    sleep 3
    pnpm --filter @<PROJECT_NAME>/shared-types generate
```

### 생성 후 활성화

`packages/shared-types/src/index.ts`의 주석 해제:
```typescript
export type { paths, components, operations } from "./generated/api";
```

프론트엔드에서 사용:
```typescript
import type { components } from "@<PROJECT_NAME>/shared-types";
type User = components["schemas"]["UserOut"];
```

---

## 8. AI 에이전트 위임 설정

### CLAUDE.md 업데이트 (매주 월요일)

```markdown
## 🎯 Current Focus
**Sprint:** Week N of M
**Goal:** 이번 주 목표 한 문장
**Do NOT touch:** 현재 작업 중인 파일 목록
```

### 에이전트 안전 구역 / 위험 구역

AGENTS.md에 정의된 기준:

**자율 위임 가능 (Green)**
- `apps/web/src/components/` — 새 컴포넌트 추가
- `apps/api/src/routers/` — 기존 패턴 따라 새 엔드포인트 추가
- `tests/` — 기존 코드 테스트 작성
- `docs/` — 문서 업데이트

**플래그 후 진행 (Caution)**
- `packages/shared-types/` — API 계약 변경
- `apps/api` + `apps/web` 동시 변경
- 의존성 추가

**인간 검토 필수 (Stop)**
- 인증/인가 로직
- 마이그레이션 파일 수정 (신규 생성은 OK)
- `.github/workflows/`
- 시크릿/환경 변수 관련

### PR 크기 제한 (모바일 리뷰 최적화)

PR당 변경 파일 < 10개, 변경 라인 < 400줄이 권장 기준.
에이전트에게 이슈를 줄 때 이 범위 내로 scope를 제한해서 전달.

---

## 9. 모니터링 / 옵저버빌리티 추가

### Sentry (에러 트래킹)

```toml
# pyproject.toml
"sentry-sdk[fastapi]>=2.0.0",
```

```python
# src/main.py
import sentry_sdk
sentry_sdk.init(dsn=settings.sentry_dsn, traces_sample_rate=0.1)
```

프론트:
```bash
pnpm add @sentry/react
```

### 로깅 구조화

```python
# src/main.py — structlog 또는 표준 logging
import logging
logging.basicConfig(
    format="%(asctime)s %(levelname)s %(name)s %(message)s",
    level=logging.INFO,
)
```

---

## 10. 자주 묻는 질문

**Q. pnpm-workspace.yaml에 새 패키지를 추가하려면?**

`packages/` 아래 디렉토리 생성 후 `package.json` 추가 → `pnpm install` 실행.
`pnpm-workspace.yaml`은 glob이라 자동 감지됨.

**Q. Alembic 첫 마이그레이션은 어떻게 만드나요?**

```bash
cd apps/api
uv run alembic revision --autogenerate -m "init"
uv run alembic upgrade head
```

**Q. 타입 생성 없이 vite-only 템플릿에서 API 호출하려면?**

`src/lib/api.ts`의 제네릭을 수동 정의 타입으로 채우면 됩니다:
```typescript
interface User { id: number; email: string; }
const user = await api.get<User>("/api/users/1");
```

**Q. E2E 테스트가 CI에서 실패하면?**

1. `playwright-report/` 아티팩트 확인 (스크린샷 포함)
2. `--retries 1` 옵션으로 플레이키 구분
3. `test.skip()` 대신 `test.fixme()` 사용하고 이슈 링크 달기
