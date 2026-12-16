export const REPO_FULL_NAME = "network-awai/app-reviewer" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.network-awai-app-reviewer-v1" as const;
export const ONTOLOGY_NAMESPACE = "network.awai.appreviewer" as const;
export const ONTOLOGY_API_NAME = "networkAwaiAppReviewer" as const;
export const ONTOLOGY_DISPLAY_NAME = "App Review Platform" as const;
export const ONTOLOGY_SUMMARY = "Ontology for evaluating, deciding, and monitoring Kotodama app submissions through automated checks, human review, and post-release governance." as const;
export const INTERFACE_API_NAME = "gov.DomainGovernedArtifact" as const;
export const CROSS_ONTOLOGY_MODE = true as const;
export const ONTOLOGY_VERIFICATION_STATE = "hypothesis" as const;
export const CANONICAL_PARENT_OBJECT = "oac.SekaiShushuDomain" as const;
export const CANONICAL_PARENT_INTERFACE = "gov.DomainGovernedArtifact" as const;
export const IMPORTED_ONTOLOGY_REFS = ["west-manifest.governance-core (gov.DomainGovernedArtifact, gov.RepositoryAnchor)","itonami.oac.keisan.shushu (oac.SekaiShushuDomain)"] as const;
export const CROSS_ONTOLOGY_LINKS = [
  {
    "apiName": "appReviewerToRepositoryAnchor",
    "fromObject": "ReviewSubmission",
    "targetObject": "gov.RepositoryAnchor",
    "targetOntology": "west-manifest.governance-core",
    "foreignKey": "repositoryAnchorId"
  },
  {
    "apiName": "appReviewerToCanonicalParent",
    "fromObject": "ReviewSubmission",
    "targetObject": "oac.SekaiShushuDomain",
    "targetOntology": "itonami.oac.keisan.shushu",
    "foreignKey": "canonicalTargetId"
  }
] as const;
export const MD_DOCS_INDEXED = 3 as const;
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
    "objectType": "PostReleaseMonitor",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
