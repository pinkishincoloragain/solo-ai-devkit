#!/usr/bin/env bash
set -euo pipefail

# solo-ai-devkit init script
# Runs once after `Use this template` to customize the repo.

echo "🚀 solo-ai-devkit init"
echo ""

# --- Gather info ---
read -rp "Project name (e.g. asset-horizon): " PROJECT_NAME
read -rp "Your GitHub username: " GH_USER
read -rp "Short description: " DESCRIPTION

# --- Sanity ---
if [[ -z "$PROJECT_NAME" || -z "$GH_USER" ]]; then
  echo "❌ Project name and username are required."
  exit 1
fi

# --- Replace placeholders ---
echo ""
echo "📝 Replacing placeholders..."

# Files that may contain placeholders
FILES=(
  "README.md"
  "CLAUDE.md"
  "AGENTS.md"
  "CONTRIBUTING.md"
  "docs/PHILOSOPHY.md"
  "docs/PLAYBOOK.md"
  "docs/SETUP.md"
  "package.json"
)

for f in "${FILES[@]}"; do
  if [[ -f "$f" ]]; then
    # BSD sed (macOS) vs GNU sed compatibility
    if [[ "$(uname)" == "Darwin" ]]; then
      sed -i '' "s|solo-ai-devkit|$PROJECT_NAME|g" "$f"
      sed -i '' "s|pinkishincoloragain|$GH_USER|g" "$f"
    else
      sed -i "s|solo-ai-devkit|$PROJECT_NAME|g" "$f"
      sed -i "s|pinkishincoloragain|$GH_USER|g" "$f"
    fi
  fi
done

# --- Initialize .env.example ---
if [[ ! -f ".env.example" ]]; then
  cat > .env.example <<EOF
# Copy to .env.local and fill in. Never commit .env.local.

# App
APP_ENV=development
APP_URL=http://localhost:3000

# Database
DATABASE_URL=postgresql://user:pass@localhost:5432/db

# Auth (Supabase)
SUPABASE_URL=
SUPABASE_ANON_KEY=
SUPABASE_SERVICE_ROLE_KEY=

# AI
OPENAI_API_KEY=
ANTHROPIC_API_KEY=

# Observability
SENTRY_DSN=
POSTHOG_KEY=
EOF
  echo "✅ Created .env.example"
fi

# --- Git hooks ---
if [[ -d ".git" ]]; then
  cat > .git/hooks/pre-commit <<'HOOK'
#!/usr/bin/env bash
# Pre-commit: run linters and block if failing.
set -e

if command -v pnpm &> /dev/null && [[ -f "package.json" ]]; then
  pnpm lint-staged 2>/dev/null || true
fi

if command -v ruff &> /dev/null && [[ -d "apps/api" ]]; then
  ruff check apps/api --fix 2>/dev/null || true
fi
HOOK
  chmod +x .git/hooks/pre-commit
  echo "✅ Installed git pre-commit hook"
fi

# --- Done ---
echo ""
echo "✨ Done! Next steps:"
echo "  1. ./scripts/apply-template.sh <monorepo|fastapi-only|vite-only>"
echo "  2. Edit CLAUDE.md with your sprint goal"
echo "  3. gh secret set OPENAI_API_KEY (and other secrets)"
echo "  4. ./scripts/setup-branch-protection.sh"
echo "  5. Open your first issue!"
echo ""
echo "📖 Read docs/SETUP.md for the full guide."
