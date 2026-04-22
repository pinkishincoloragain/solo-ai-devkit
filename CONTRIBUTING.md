# Contributing

Whether you're a human or an AI, the rules are the same.

---

## 🌲 Branch strategy

- `main` — always deployable. Protected. No direct pushes.
- `<type>/<desc>` — feature branches. Types: `feat`, `fix`, `chore`, `docs`, `refactor`, `test`.
- PR into `main`. Squash-merge is the default.

---

## 📝 Commit messages (Conventional Commits)

```
<type>(<scope>): <summary>

<optional body>

<optional footer>
```

### Examples
```
feat(api): add households CRUD endpoints

Adds GET/POST/PATCH/DELETE for /households.
Closes #12.
```

```
fix(web): prevent duplicate submission on slow networks

Debounces the submit button for 300ms.
```

### Rules
- Summary in imperative mood ("add" not "added" or "adds").
- Summary under 72 characters.
- Body explains _why_, not _what_. The diff shows what.

---

## 🏷️ PR rules

### Title
Same format as commit subject: `<type>(<scope>): <summary>`

### Body (all sections required)
```markdown
## What
One paragraph describing the change.

## Why
Link to the issue: Closes #N

## How to test
1. Step
2. Step
3. Expected outcome

## Screenshots
<!-- If UI. Otherwise write N/A -->

## Checklist
- [ ] Tests added/updated
- [ ] Docs updated (if applicable)
- [ ] `make verify` passes locally
- [ ] No new warnings in CI
```

### Size
- Prefer **small PRs** — under 400 LOC changed.
- If a change is necessarily large, split it. If it can't be split, note why in the description.

---

## 🧪 Testing

### Python
```bash
cd apps/api
pytest
pytest --cov   # with coverage
```

### TypeScript
```bash
cd apps/web
pnpm test
pnpm test:e2e
```

### Everything at once
```bash
make verify   # lint + typecheck + tests
```

---

## 📐 Code style

Use the tooling. Do not argue with the formatter.

- **Python:** `ruff format && ruff check --fix && mypy .`
- **TypeScript:** `biome check --apply && tsc --noEmit`
- **Markdown/YAML:** `prettier --write .`

All of this runs on `pre-commit` hook. If it fails locally, it will fail in CI.

---

## 🗃️ Database migrations

- Every schema change needs a migration file.
- Never edit a migration that has been merged to `main`. Create a new one to supersede it.
- Migrations must be reversible.
- Include both `upgrade()` and `downgrade()` in Alembic migrations.

---

## 🔐 Secrets

- No secrets in code. Ever.
- Local dev uses `.env.local` (gitignored).
- CI uses GitHub Actions secrets.
- Production uses the hosting provider's secret store.

If you accidentally commit a secret:
1. Rotate it immediately.
2. Remove from history (`git filter-repo` or BFG).
3. Force-push.
4. Notify.

---

## 🎨 UI/UX conventions

- Mobile-first. Test at 375px width minimum.
- Prefer existing components in `packages/ui-kit` before creating new ones.
- Follow the design tokens in `packages/ui-kit/tokens.css`.
- Accessibility: all interactive elements need keyboard support and ARIA labels.

---

## 📚 Documentation

- New public API → update `docs/API.md` (auto-generated from OpenAPI where possible).
- Architectural decision → create an ADR in `docs/adr/`.
- User-facing feature → update README or user docs.

---

## 🙋 Asking questions

- Start a GitHub Discussion for design questions.
- Open an issue for concrete bugs or features.
- Tag `@pinkishincoloragain` only for blocking decisions.

---

Thanks for following these. They exist because past-us learned the hard way.
