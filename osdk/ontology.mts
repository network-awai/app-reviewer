import {
  defineCreateObjectAction,
  defineInterface,
  defineLink,
  defineObject,
  defineSharedPropertyType,
} from "@osdk/maker";

const str = () => ({ type: "string" as const });
const int = () => ({ type: "integer" as const });
const dbl = () => ({ type: "double" as const });
const bool = () => ({ type: "boolean" as const });
const ts = () => ({ type: "timestamp" as const });

const oneOf = (values: readonly string[]) => ({
  type: "oneOf" as const,
  oneOf: values.map((value) => ({
    label: value,
    value: { type: "string" as const, string: value },
  })),
});

const reqStr = () => ({ customParameterType: "string" as const, required: true });
const reqInt = () => ({ customParameterType: "integer" as const, required: true });
const reqDbl = () => ({ customParameterType: "double" as const, required: true });
const reqBool = () => ({ customParameterType: "boolean" as const, required: true });
const reqTs = () => ({ customParameterType: "timestamp" as const, required: true });
const reqChoice = (values: readonly string[]) => ({
  customParameterType: "string" as const,
  required: true,
  allowedValues: oneOf(values),
});

export const sptValidationDigest = defineSharedPropertyType({
  apiName: "validationDigest",
  displayName: "Validation Digest",
  type: "string",
  description: "SHA-256 digest binding VALIDATE_ONLY admission to VALIDATE_AND_EXECUTE.",
});
export const sptExecutionMode = defineSharedPropertyType({
  apiName: "executionMode",
  displayName: "Execution Mode",
  type: "string",
  description: "Palantir OSDK governed execution mode.",
});
export const sptEgressPermitted = defineSharedPropertyType({
  apiName: "egressPermitted",
  displayName: "Egress Permitted",
  type: "boolean",
  description: "Green-Cross ADR-2608130100 egress posture (false by default).",
});
export const sptGovernanceStatus = defineSharedPropertyType({
  apiName: "governanceStatus",
  displayName: "Governance Status",
  type: "string",
  description: "Fail-closed OSDK governance state.",
});

export const domainGovernedArtifact = defineInterface({
  apiName: "DomainGovernedArtifact",
  displayName: "DomainGovernedArtifact",
  description: "Common governed interface for network-awai/app-reviewer under ADR-2608130100 and ADR-0093.",
  properties: {
    validationDigest: sptValidationDigest,
    executionMode: sptExecutionMode,
    egressPermitted: sptEgressPermitted,
    governanceStatus: sptGovernanceStatus,
  },
});

const interfaceMapping = [
  {
    implements: domainGovernedArtifact,
    propertyMapping: [
      { interfaceProperty: "validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objReviewSubmission = defineObject({
  apiName: "ReviewSubmission",
  displayName: "Review Submission",
  pluralDisplayName: "Review Submissions",
  description: "An app submission awaiting evaluation before publication on the Kotodama platform.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    appName: str(),
    appVersion: str(),
    submissionStatus: str(),
    submittedAt: ts(),
    developerId: str(),
    isPublished: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objAutomatedCheck = defineObject({
  apiName: "AutomatedCheck",
  displayName: "Automated Check",
  pluralDisplayName: "Automated Checks",
  description: "A single automated evaluation (policy, security, or runtime) applied to a review submission.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    checkType: str(),
    checkResult: str(),
    executedAt: ts(),
    durationMs: int(),
    isBlocking: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objReviewFinding = defineObject({
  apiName: "ReviewFinding",
  displayName: "Review Finding",
  pluralDisplayName: "Review Findings",
  description: "A human-identified issue or observation recorded during manual review of a submission.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    severity: str(),
    category: str(),
    description: str(),
    reportedAt: ts(),
    isResolved: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objReviewDecision = defineObject({
  apiName: "ReviewDecision",
  displayName: "Review Decision",
  pluralDisplayName: "Review Decisions",
  description: "The final decision record for a review submission, including approve, request_changes, or reject outcomes.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    decisionType: str(),
    decidedAt: ts(),
    reviewerId: str(),
    rationale: str(),
    confidenceScore: dbl(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objCapabilityProfile = defineObject({
  apiName: "CapabilityProfile",
  displayName: "Capability Profile",
  pluralDisplayName: "Capability Profiles",
  description: "A declared capability or permission profile associated with an app submission for policy evaluation.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    capabilityName: str(),
    riskLevel: str(),
    requiresApproval: bool(),
    declaredAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objPostReleaseMonitor = defineObject({
  apiName: "PostReleaseMonitor",
  displayName: "Post-Release Monitor",
  pluralDisplayName: "Post-Release Monitors",
  description: "A monitoring record tracking an app's behavior and compliance after publication.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    monitorType: str(),
    alertLevel: str(),
    lastCheckedAt: ts(),
    anomalyCount: int(),
    isActive: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkHasAutomatedCheck = defineLink({
  apiName: "hasAutomatedCheck",
  one: {
    object: objReviewSubmission,
    metadata: {
      apiName: "automatedChecks",
      displayName: "automatedChecks",
      pluralDisplayName: "automatedChecks",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objAutomatedCheck,
    metadata: {
      apiName: "submission",
      displayName: "submission",
      pluralDisplayName: "submission",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkHasReviewFinding = defineLink({
  apiName: "hasReviewFinding",
  one: {
    object: objReviewSubmission,
    metadata: {
      apiName: "findings",
      displayName: "findings",
      pluralDisplayName: "findings",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objReviewFinding,
    metadata: {
      apiName: "submission",
      displayName: "submission",
      pluralDisplayName: "submission",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkHasReviewDecision = defineLink({
  apiName: "hasReviewDecision",
  one: {
    object: objReviewSubmission,
    metadata: {
      apiName: "decisions",
      displayName: "decisions",
      pluralDisplayName: "decisions",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objReviewDecision,
    metadata: {
      apiName: "submission",
      displayName: "submission",
      pluralDisplayName: "submission",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkDeclaresCapability = defineLink({
  apiName: "declaresCapability",
  one: {
    object: objReviewSubmission,
    metadata: {
      apiName: "capabilityProfiles",
      displayName: "capabilityProfiles",
      pluralDisplayName: "capabilityProfiles",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCapabilityProfile,
    metadata: {
      apiName: "submission",
      displayName: "submission",
      pluralDisplayName: "submission",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkMonitorsPublishedApp = defineLink({
  apiName: "monitorsPublishedApp",
  one: {
    object: objPostReleaseMonitor,
    metadata: {
      apiName: "monitors",
      displayName: "monitors",
      pluralDisplayName: "monitors",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objReviewSubmission,
    metadata: {
      apiName: "publishedApp",
      displayName: "publishedApp",
      pluralDisplayName: "publishedApp",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionCreateSubmission = defineCreateObjectAction({
  objectType: objReviewSubmission,
  apiName: "create-submission",
  displayName: "Create Submission",
  description: "Create a new app review submission for evaluation before publication.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    appName: reqStr(),
    appVersion: reqStr(),
    submissionStatus: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRunAutomatedChecks = defineCreateObjectAction({
  objectType: objAutomatedCheck,
  apiName: "run-automated-checks",
  displayName: "Run Automated Checks",
  description: "Execute automated policy, security, and runtime checks against a submission.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    checkType: reqStr(),
    checkResult: reqStr(),
    executedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionSubmitFinding = defineCreateObjectAction({
  objectType: objReviewFinding,
  apiName: "submit-finding",
  displayName: "Submit Finding",
  description: "Record a human-identified issue or observation during manual review.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    severity: reqStr(),
    category: reqStr(),
    description: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionSubmitDecision = defineCreateObjectAction({
  objectType: objReviewDecision,
  apiName: "submit-decision",
  displayName: "Submit Decision",
  description: "Submit a final review decision (approve, request_changes, or reject) for a submission.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    decisionType: reqStr(),
    decidedAt: reqTs(),
    reviewerId: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRevokePublishedApp = defineCreateObjectAction({
  objectType: objReviewDecision,
  apiName: "revoke-published-app",
  displayName: "Revoke Published App",
  description: "Emergency revocation of a published app due to post-release issues.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    decisionType: reqStr(),
    decidedAt: reqTs(),
    reviewerId: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionActivateMonitoring = defineCreateObjectAction({
  objectType: objPostReleaseMonitor,
  apiName: "activate-monitoring",
  displayName: "Activate Monitoring",
  description: "Activate post-release monitoring for a published application.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    monitorType: reqStr(),
    alertLevel: reqStr(),
    lastCheckedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
