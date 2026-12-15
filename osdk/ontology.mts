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
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-isic-4329 under ADR-2608130100 and ADR-0093.",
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

export const objInstallationProject = defineObject({
  apiName: "InstallationProject",
  displayName: "Installation Project",
  pluralDisplayName: "Installation Projects",
  description: "A building-installation project scoped under ISIC 4329 (thermal/acoustic insulation, sound-proofing, elevator/escalator installation, or other specialty building installation work",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    projectName: str(),
    siteAddress: str(),
    isicCode: str(),
    status: str(),
    startDate: ts(),
    endDate: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objInstallationPhase = defineObject({
  apiName: "InstallationPhase",
  displayName: "Installation Phase",
  pluralDisplayName: "Installation Phases",
  description: "A discrete phase within an installation project, tracked through the governor pipeline (proposal, scheduling, pre-work survey, execution coordination, completion flagging).",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    phaseName: str(),
    phaseOrder: int(),
    status: str(),
    governorGateStatus: str(),
    startedAt: ts(),
    completedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objHazmatSurvey = defineObject({
  apiName: "HazmatSurvey",
  displayName: "Hazmat Survey",
  pluralDisplayName: "Hazmat Surveys",
  description: "A pre-work hazardous-materials survey record covering insulation-fiber exposure (fiberglass, mineral-wool dust), legacy asbestos-containing insulation, and other material hazards i",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    surveyDate: ts(),
    asbestosDetected: bool(),
    fiberExposureRisk: str(),
    containmentRequired: bool(),
    surveyorNotes: str(),
    remediationCostEstimate: dbl(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objFallProtectionPlan = defineObject({
  apiName: "FallProtectionPlan",
  displayName: "Fall Protection Plan",
  pluralDisplayName: "Fall Protection Plans",
  description: "A fall-protection plan addressing attic, roof, and elevator-shaft work hazards, required as a governor hard-gate before any elevated installation work proceeds.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    planDate: ts(),
    elevationRiskLevel: str(),
    workAtHeightRequired: bool(),
    protectiveMeasures: str(),
    approvedByOfficial: bool(),
    reviewDate: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objUnresolvedConcern = defineObject({
  apiName: "UnresolvedConcern",
  displayName: "Unresolved Concern",
  pluralDisplayName: "Unresolved Concerns",
  description: "A flagged concern (safety, quality, scheduling, or regulatory) that acts as a governor hard-gate, blocking phase progression until resolved by the appropriate authority.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    concernType: str(),
    severity: str(),
    description: str(),
    raisedAt: ts(),
    resolvedAt: ts(),
    isResolved: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objInstallationAdvisorProposal = defineObject({
  apiName: "InstallationAdvisorProposal",
  displayName: "Installation Advisor Proposal",
  pluralDisplayName: "Installation Advisor Proposals",
  description: "A proposal-only artifact generated by the Installation Advisor (LLM) for scheduling, sequencing, or coordination recommendations. Proposals are advisory only and never carry execut",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    proposalType: str(),
    summary: str(),
    rationale: str(),
    generatedAt: ts(),
    acceptedByOperator: bool(),
    confidenceScore: dbl(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkProjectHasPhases = defineLink({
  apiName: "projectHasPhases",
  one: {
    object: objInstallationProject,
    metadata: {
      apiName: "phases",
      displayName: "phases",
      pluralDisplayName: "phases",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objInstallationPhase,
    metadata: {
      apiName: "parentProject",
      displayName: "parentProject",
      pluralDisplayName: "parentProject",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkPhaseRequiresHazmatSurvey = defineLink({
  apiName: "phaseRequiresHazmatSurvey",
  one: {
    object: objInstallationPhase,
    metadata: {
      apiName: "requiredHazmatSurveys",
      displayName: "requiredHazmatSurveys",
      pluralDisplayName: "requiredHazmatSurveys",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objHazmatSurvey,
    metadata: {
      apiName: "governingPhase",
      displayName: "governingPhase",
      pluralDisplayName: "governingPhase",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkPhaseRequiresFallProtection = defineLink({
  apiName: "phaseRequiresFallProtection",
  one: {
    object: objInstallationPhase,
    metadata: {
      apiName: "requiredFallProtectionPlans",
      displayName: "requiredFallProtectionPlans",
      pluralDisplayName: "requiredFallProtectionPlans",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objFallProtectionPlan,
    metadata: {
      apiName: "governingPhase",
      displayName: "governingPhase",
      pluralDisplayName: "governingPhase",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkConcernBlocksPhase = defineLink({
  apiName: "concernBlocksPhase",
  one: {
    object: objUnresolvedConcern,
    metadata: {
      apiName: "blockingConcerns",
      displayName: "blockingConcerns",
      pluralDisplayName: "blockingConcerns",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objInstallationPhase,
    metadata: {
      apiName: "blockedPhase",
      displayName: "blockedPhase",
      pluralDisplayName: "blockedPhase",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkAdvisorProposesForPhase = defineLink({
  apiName: "advisorProposesForPhase",
  one: {
    object: objInstallationAdvisorProposal,
    metadata: {
      apiName: "proposedPhases",
      displayName: "proposedPhases",
      pluralDisplayName: "proposedPhases",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objInstallationPhase,
    metadata: {
      apiName: "targetPhase",
      displayName: "targetPhase",
      pluralDisplayName: "targetPhase",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionRegisterInstallationProject = defineCreateObjectAction({
  objectType: objInstallationProject,
  apiName: "register-installation-project",
  displayName: "Register Installation Project",
  description: "Register a new ISIC 4329 installation project with site address, scope classification, and budget estimate. Creates the project record and initializes the phase pipeline.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    projectName: reqStr(),
    siteAddress: reqStr(),
    isicCode: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionAdvanceInstallationPhase = defineCreateObjectAction({
  objectType: objInstallationPhase,
  apiName: "advance-installation-phase",
  displayName: "Advance Installation Phase",
  description: "Attempt to advance an installation phase to the next stage. The governor checks for passed hazmat surveys, approved fall protection plans, and zero unresolved critical concerns bef",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    phaseName: reqStr(),
    phaseOrder: reqInt(),
    status: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRecordHazmatSurvey = defineCreateObjectAction({
  objectType: objHazmatSurvey,
  apiName: "record-hazmat-survey",
  displayName: "Record Hazmat Survey",
  description: "Log a pre-work hazardous-materials survey result, including asbestos detection, fiber-exposure risk assessment, and containment requirements. This is a governor hard-gate prerequis",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    surveyDate: reqTs(),
    asbestosDetected: reqBool(),
    fiberExposureRisk: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionApproveFallProtectionPlan = defineCreateObjectAction({
  objectType: objFallProtectionPlan,
  apiName: "approve-fall-protection-plan",
  displayName: "Approve Fall Protection Plan",
  description: "Record approval of a fall protection plan by the site supervisor or building official. This action is exclusively for recording the approval decision -- the Installation Advisor ne",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    planDate: reqTs(),
    elevationRiskLevel: reqStr(),
    workAtHeightRequired: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRaiseUnresolvedConcern = defineCreateObjectAction({
  objectType: objUnresolvedConcern,
  apiName: "raise-unresolved-concern",
  displayName: "Raise Unresolved Concern",
  description: "Flag a safety, quality, scheduling, or regulatory concern that acts as a governor hard-gate. Critical concerns block phase progression until explicitly resolved.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    concernType: reqStr(),
    severity: reqStr(),
    description: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionGenerateAdvisorProposal = defineCreateObjectAction({
  objectType: objInstallationAdvisorProposal,
  apiName: "generate-advisor-proposal",
  displayName: "Generate Advisor Proposal",
  description: "Produce a proposal-only artifact from the Installation Advisor (LLM) for scheduling, sequencing, or coordination recommendations. Proposals are advisory and require operator accept",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    proposalType: reqStr(),
    summary: reqStr(),
    rationale: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
