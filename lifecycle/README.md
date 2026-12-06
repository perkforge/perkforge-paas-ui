# Lifecycle command center

Static offline prototype. Serve this directory from a local static server (for example `python3 -m http.server 8000 --bind 127.0.0.1`), then open http://127.0.0.1:8000. Test with `node --test model.test.mjs`. No dependencies, credentials, live APIs or deployment.

This is intentionally separate from the household portal and the unmerged workspace experiment. Public planning data is drawn from PerkForge platform docs; operational backup/recovery evidence is unknown, never assumed. Day-zero initial install and day-two upgrade have independent simulation histories. New-cluster selection is synthetic, not a deployment contract. The demo state is temporary and every simulated action is explicitly labeled. It records no real approval or current health.

## Target operational workflow (not implemented)

A platform-owned backend can prepare a feature branch and reviewable MR from a pinned approved plan, associate the exact commit and independent evidence, and expose a constrained stage-specific workflow for authenticated reviewers. Separate author and reviewer roles, human review and approval, protected main, independent verification and audited release authorization. Never let a backend approve its own change, push directly to main, or automatically progress a live stage. A merge is not execution authority. Each action must be bound to a specific immutable proposed revision and approved target; pause on missing or stale evidence. Keep secrets in approved credential stores, not client code or Git. Real execution and deployment require separate design and explicit approval. No live integrations are included here.

## Engineer cockpit

The toolbox groups inspection, delivery, observability, recovery and governance. Links lead to public documentation or the public platform repository, not private services. The proposed launcher requires authenticated target-specific authorization; no shell, kubeconfig, cluster-admin identity, tokens, or live tool launch is included. Health values are explicitly unknown. The only export is a local JSON simulation record, marked simulated (not auditable operational evidence). Sunday readiness requires separate reviewed backend integration, current recovery, target guard and owner approval; this prototype does not replace the existing runbook.

## Rollback / recovery

A first-class simulation panel distinguishes a proposed configuration revert from stateful recovery. The latter requires an independently verified matching checkpoint and separate human restore authorization in a real implementation. A proposed rollback pauses the simulated promotion until confirmation, scoped run and independent verification; no simplistic schema/data rollback from Git history. The dashboard never auto-advances a real release or makes a destructive restore decision.

PV/PVC and provider recovery (Longhorn, EBS, EFS where supported), database schema and application-consistent backups, object-store/filestore matching checkpoints, etcd and tenant-scoped data all have separate recovery obligations. A live implementation must show actual ownership, checkpoint ID, timestamp, restore verification, target and retention; the prototype labels every checkpoint unknown.

## Janus mission control preview

The local versioned plan supports install, upgrade, assessment, rollback,
recovery and dedicated tenant capacity workflows. Task ownership and demo
review state persist in browser localStorage; the plan can be exported. This
is not a shared or authenticated plan store. Movable panes use accessible
up/down controls and desktop panes can be vertically resized. The agent
workbench, microVM inventory (issue #4) and provider topology are explicitly
disconnected fixtures; no agent or external environment is triggered.
Run `node --test model.test.mjs workspace-model.test.mjs` for the 15 offline
model tests. Separate portal integration and real provider authorization
are future review gates.

## Ultrawide layout

Canvas width is adjustable between 1280 and 4400 CSS pixels, with viewport
clamping. Minimum pane width is adjustable between 360 and 960 pixels, so the
four mission-control panels reflow into up to four columns. Both preferences
persist locally and reset independently of the plan. Small screens use one
column. No server-side preference store or live connection is added.
