#!/usr/bin/env bash
set -euo pipefail

# Scaffold a new Architecture Decision Record.
# Usage: ./scripts/new-adr.sh "Use Supabase for auth"

TITLE="${1:-}"

if [[ -z "$TITLE" ]]; then
  echo "Usage: $0 \"Short title describing the decision\""
  exit 1
fi

ADR_DIR="docs/adr"
mkdir -p "$ADR_DIR"

# Find next number
NEXT=$(ls "$ADR_DIR" 2>/dev/null | grep -E '^[0-9]{3}-' | sort -n | tail -1 | cut -c1-3 || echo "000")
NEXT_NUM=$(printf "%03d" $((10#$NEXT + 1)))

# Slugify title
SLUG=$(echo "$TITLE" | tr '[:upper:]' '[:lower:]' | sed -E 's/[^a-z0-9]+/-/g' | sed -E 's/^-+|-+$//g')

FILE="$ADR_DIR/${NEXT_NUM}-${SLUG}.md"
TODAY=$(date +%Y-%m-%d)

cat > "$FILE" <<EOF
# ADR-${NEXT_NUM}: ${TITLE}

- **Status:** Proposed
- **Date:** ${TODAY}
- **Deciders:** @pinkishincoloragain

## Context

<!-- What is the problem or situation that requires a decision? -->

## Options considered

### Option 1: ...
- Pros:
- Cons:

### Option 2: ...
- Pros:
- Cons:

## Decision

<!-- What was decided and why? -->

## Consequences

### Positive
-

### Negative
-

### Neutral / follow-ups
-

## References

-
EOF

echo "✅ Created $FILE"
echo ""
echo "📝 Edit the file, then:"
echo "   - Set Status to 'Accepted' when decided"
echo "   - Commit: git add $FILE && git commit -m 'docs: ADR-${NEXT_NUM} ${TITLE}'"
