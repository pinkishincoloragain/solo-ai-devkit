#!/usr/bin/env bash
set -euo pipefail

# Configure branch protection on `main` via gh CLI.
# Solo-dev-friendly: required CI but no required reviewers.

if ! command -v gh &> /dev/null; then
  echo "❌ gh CLI not found. Install from https://cli.github.com/"
  exit 1
fi

REPO=$(gh repo view --json nameWithOwner --jq .nameWithOwner)
echo "🔒 Configuring branch protection for: $REPO (main)"
echo ""

read -rp "Continue? (y/N) " CONFIRM
if [[ "$CONFIRM" != "y" ]]; then
  echo "Aborted."
  exit 0
fi

# Note: `all-green` is the aggregate check in ci.yml.
# It only succeeds when every other required job passed or was intentionally skipped.
gh api \
  --method PUT \
  -H "Accept: application/vnd.github+json" \
  "/repos/$REPO/branches/main/protection" \
  -f required_status_checks[strict]=true \
  -f 'required_status_checks[contexts][]=all-green' \
  -F enforce_admins=false \
  -F required_pull_request_reviews[required_approving_review_count]=0 \
  -F required_pull_request_reviews[dismiss_stale_reviews]=true \
  -F restrictions=null \
  -F allow_force_pushes=false \
  -F allow_deletions=false \
  -F required_conversation_resolution=true \
  > /dev/null

echo "✅ Branch protection configured:"
echo "   - PR required to merge"
echo "   - CI 'all-green' must pass"
echo "   - Force pushes blocked"
echo "   - Branch deletion blocked"
echo "   - Unresolved conversations block merge"
echo ""
echo "📝 To allow auto-merge on safe PRs:"
echo "   Settings → General → Pull Requests → Allow auto-merge ✓"
