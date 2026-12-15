export const REPO_FULL_NAME = "network-awai/app-reviewer" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.network-awai-app-reviewer-v1" as const;
export const ONTOLOGY_NAMESPACE = "network.awai.appreviewer" as const;
export const ONTOLOGY_API_NAME = "networkAwaiAppReviewer" as const;
export const ONTOLOGY_DISPLAY_NAME = "App Review Platform" as const;
export const ONTOLOGY_SUMMARY = "Ontology for evaluating Kotodama app submissions through automated checks, human review, and publication decisions with post-release monitoring." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/app-reviewer-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "ReviewSubmission": "entityId",
  "AutomatedCheck": "entityId",
  "ReviewFinding": "entityId",
  "ReviewDecision": "entityId",
  "CapabilityProfile": "entityId",
  "PostReleaseMonitor": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "create-submission": {
    "objectType": "ReviewSubmission",
    "primaryKey": "entityId"
  },
  "run-automated-checks": {
    "objectType": "AutomatedCheck",
    "primaryKey": "entityId"
  },
  "submit-finding": {
    "objectType": "ReviewFinding",
    "primaryKey": "entityId"
  },
  "submit-decision": {
    "objectType": "ReviewDecision",
    "primaryKey": "entityId"
  },
  "revoke-published-app": {
    "objectType": "ReviewDecision",
    "primaryKey": "entityId"
  },
  "activate-monitoring": {
    "objectType": "PostReleaseMonitor",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
