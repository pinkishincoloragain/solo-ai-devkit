#!/usr/bin/env bash
set -euo pipefail

# Apply a stack template to the repository.
# Usage: ./scripts/apply-template.sh <monorepo|fastapi-only|vite-only> <project-name>
# Example: ./scripts/apply-template.sh monorepo budgetly

TEMPLATE="${1:-}"
PROJECT_NAME="${2:-}"

if [[ -z "$TEMPLATE" ]]; then
  echo "Usage: $0 <monorepo|fastapi-only|vite-only> <project-name>"
  echo ""
  echo "Available templates:"
  echo "  monorepo      - pnpm workspace with apps/web (Vite) + apps/api (FastAPI)"
  echo "  fastapi-only  - Backend only (FastAPI + SQLAlchemy + uv)"
  echo "  vite-only     - Frontend only (Vite + React + TypeScript)"
  exit 1
fi

if [[ -z "$PROJECT_NAME" ]]; then
  echo "❌ project-name is required"
  echo "Usage: $0 $TEMPLATE <project-name>"
  exit 1
fi

TEMPLATE_DIR="templates/$TEMPLATE"

if [[ ! -d "$TEMPLATE_DIR" ]]; then
  echo "❌ Template '$TEMPLATE' not found at $TEMPLATE_DIR"
  exit 1
fi

echo "📦 Applying template: $TEMPLATE"
echo ""

# Confirm before overwriting
if [[ -d "apps" ]] || [[ -d "packages" ]]; then
  read -rp "⚠️  apps/ or packages/ already exists. Overwrite? (y/N) " CONFIRM
  if [[ "$CONFIRM" != "y" ]]; then
    echo "Aborted."
    exit 0
  fi
fi

# Copy template files (excluding the templates/ dir itself)
cp -r "$TEMPLATE_DIR/." .

# <PROJECT_NAME> 플레이스홀더를 실제 프로젝트 이름으로 치환
echo "🔤 Replacing <PROJECT_NAME> with '$PROJECT_NAME'..."
# macOS/BSD sed와 GNU sed 모두 호환
find . -not -path './.git/*' -not -path './templates/*' -not -path './node_modules/*' \
  -type f \( -name "*.ts" -o -name "*.tsx" -o -name "*.json" -o -name "*.toml" \
           -o -name "*.py" -o -name "*.yaml" -o -name "*.yml" -o -name "*.html" \
           -o -name "*.md" -o -name "Dockerfile" -o -name "*.ini" -o -name "*.mako" \) | \
  while IFS= read -r file; do
    if grep -q "<PROJECT_NAME>" "$file" 2>/dev/null; then
      sed -i.bak "s/<PROJECT_NAME>/$PROJECT_NAME/g" "$file" && rm -f "${file}.bak"
    fi
  done

echo "✅ Template applied."
echo ""

# Stack-specific post-install
case "$TEMPLATE" in
  monorepo)
    if command -v pnpm &> /dev/null; then
      echo "📥 Installing dependencies with pnpm..."
      pnpm install
    else
      echo "⚠️  pnpm not found. Install it and run: pnpm install"
    fi
    echo ""
    echo "📥 For the API:"
    echo "   cd apps/api && uv sync --dev"
    ;;
  fastapi-only)
    if command -v uv &> /dev/null; then
      echo "📥 Installing Python dependencies..."
      cd apps/api && uv sync --dev && cd ../..
    else
      echo "⚠️  uv not found. Install it: https://docs.astral.sh/uv/"
    fi
    ;;
  vite-only)
    if command -v pnpm &> /dev/null; then
      echo "📥 Installing dependencies..."
      pnpm install
    else
      echo "⚠️  pnpm not found. Install it and run: pnpm install"
    fi
    ;;
esac

echo ""
echo "✨ Done. Next steps for '$PROJECT_NAME':"
echo "  1. Copy .env.example to .env and fill in values"
echo "  2. Update CLAUDE.md — set Sprint Goal and current focus"
echo "  3. Run the dev server (see the stack's README.md)"
echo "  4. git init && git add -A && git commit -m 'chore: init from solo-ai-devkit'"
echo "  5. Open your first issue and assign an agent"
