<!-- Auto-generated from osdk/ontology.mts + osdk/ontology.oac.kotoba. Do not hand-edit. -->
# network-awai/app-reviewer — Palantir OSDK & Kotoba OaC

- **Ontology RID**: `ri.ontology.main.ontology.network-awai-app-reviewer-v1`
- **Display Name**: App Review Platform
- **Verification State**: `hypothesis`
- **Canonical Interface**: `gov.DomainGovernedArtifact` (zero local interface duplication)
- **Canonical Parent Target**: `oac.SekaiShushuDomain`
- **Cross-Ontology Links (2)**: `appReviewerToRepositoryAnchor` -> `gov.RepositoryAnchor`, `appReviewerToCanonicalParent` -> `oac.SekaiShushuDomain`
- **Indexed Markdown Artifacts**: 3 (`osdk/docs-manifest.oac.kotoba`)

## Local ObjectTypes (6)
- `ReviewSubmission` (PK: `entityId`) — An app submission awaiting or undergoing review before publication.
- `AutomatedCheck` (PK: `entityId`) — A single automated validation run (policy, security, runtime) against a submission.
- `ReviewFinding` (PK: `entityId`) — A human-identified issue or observation recorded during manual review.
- `ReviewDecision` (PK: `entityId`) — The final governance decision on a submission (approve, request_changes, or reject).
- `CapabilityProfile` (PK: `entityId`) — Declared capabilities and permissions of an app used for policy and security evaluation.
- `PostReleaseMonitor` (PK: `entityId`) — Ongoing monitoring record for a published app, tracking runtime behavior and triggering emergency revoke if needed.
