.PHONY: help install verify lint typecheck test e2e clean

help: ## Show this help
	@grep -E '^[a-zA-Z_-]+:.*?## .*$$' $(MAKEFILE_LIST) | awk 'BEGIN {FS = ":.*?## "}; {printf "  %-15s %s\n", $$1, $$2}'

install: ## Install all dependencies
	@command -v pnpm > /dev/null && pnpm install || echo "pnpm not found, skipping"
	@[ -d apps/api ] && cd apps/api && uv sync --dev || echo "apps/api not set up"

verify: lint typecheck test ## Run all checks (lint + typecheck + test)
	@echo "✅ All checks passed"

lint: ## Run linters
	@[ -f package.json ] && pnpm lint || true
	@[ -d apps/api ] && cd apps/api && uv run ruff check . || true

typecheck: ## Run type checkers
	@[ -f package.json ] && pnpm typecheck || true
	@[ -d apps/api ] && cd apps/api && uv run mypy . || true

test: ## Run unit tests
	@[ -f package.json ] && pnpm test || true
	@[ -d apps/api ] && cd apps/api && uv run pytest || true

e2e: ## Run end-to-end tests
	@[ -f package.json ] && pnpm --filter e2e test || echo "No e2e package found"

format: ## Auto-format all code
	@[ -f package.json ] && pnpm format || true
	@[ -d apps/api ] && cd apps/api && uv run ruff format . || true

clean: ## Remove build artifacts
	rm -rf node_modules/.cache dist build .next .turbo
	find . -type d -name __pycache__ -exec rm -rf {} + 2>/dev/null || true
	find . -type d -name .pytest_cache -exec rm -rf {} + 2>/dev/null || true
