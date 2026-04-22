# Runbook: Production Incident Response

> When Sentry fires at 2am, follow this. Don't improvise under pressure.

---

## 🚨 Immediate actions (first 5 minutes)

1. **Acknowledge**: Silence the alert once, so you're not distracted by repeats.
2. **Assess severity**: is the service down, degraded, or edge-case only?
3. **Decide**: mitigate first, understand later.

---

## 🛑 Mitigation playbook

### If a recent deploy broke things → Rollback

```bash
# Vercel
vercel rollback --previous

# Or via UI: Vercel dashboard → Deployments → previous green → Promote
```

```bash
# Railway / Render / Fly
# Usually a "redeploy previous" button in the dashboard
```

### If a specific feature is broken → Feature flag off

If you use feature flags:
```
posthog feature-flags disable <flag-name>
```

If you don't yet, skip to hotfix.

### If the database is the problem → Read-only mode

1. In the API, set an env var: `MAINTENANCE_MODE=read_only`
2. The API layer should respect this and return 503 on writes
3. (If this doesn't exist yet, add it after the incident as a follow-up)

### If it's a third-party outage → Status page + graceful degradation

1. Post to your status page (if you have one): "Investigating..."
2. Verify the third party is actually down (statuspage, Twitter)
3. Wait. Don't try to work around someone else's outage at 2am.

---

## 🐛 Investigation (after mitigation)

1. Open the Sentry issue → note the stack trace, environment, first-seen time
2. Check recent PRs merged within 24h of first-seen
3. Open a `prod-incident` issue on GitHub with:
   - Link to Sentry
   - Suspected cause
   - Mitigation taken (rollback? flag?)
4. If confident about the fix: assign to Codex with clear AC
5. If unclear: leave investigation to daylight hours

---

## 📝 Post-mortem template

After the incident is resolved, fill in the issue:

```markdown
## Timeline
- HH:MM UTC — Alert fired (Sentry link)
- HH:MM UTC — Acknowledged by <person>
- HH:MM UTC — Rollback initiated
- HH:MM UTC — Service restored
- HH:MM UTC — Root cause identified
- HH:MM UTC — Permanent fix deployed

## Impact
- Affected users: ~N
- Duration: M minutes
- Data loss: yes/no

## Root cause
<blameless explanation>

## Why didn't we catch it?
- [ ] Gap in tests
- [ ] Gap in staging validation
- [ ] Gap in observability
- [ ] Human error despite adequate tooling

## Follow-ups
- [ ] Add regression test — issue #N
- [ ] Improve alert threshold — issue #N
- [ ] Runbook update
```

---

## 🔁 Rules of thumb

- **Rollback > hotfix** at 2am. Forward-fix in the morning.
- **Never** deploy to production from a feature branch during an incident.
- **Document while it's fresh**. You will not remember in 48h.
- **Blameless**: the system failed, not the person.
- **One follow-up per lesson learned**. Don't let them pile up.

---

## ☎️ Contact ladder (none currently)

Solo project. If you're incapacitated, the system is down until you're back.
This is a known limitation; accept it or onboard a backup.
