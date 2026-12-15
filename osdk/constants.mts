export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-isic-4329" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isic-432-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.isic4329otherconstructioninstallation" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIsic4329" as const;
export const ONTOLOGY_DISPLAY_NAME = "Other Construction Installation Coordination" as const;
export const ONTOLOGY_SUMMARY = "Coordination-only ontology for ISIC Rev.5 4329 building-installation project operations, covering thermal/acoustic insulation, sound-proofing, elevator/escalator installation, and specialty building i" as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/isic-4329-other-construction-installation-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "InstallationProject": "entityId",
  "InstallationPhase": "entityId",
  "HazmatSurvey": "entityId",
  "FallProtectionPlan": "entityId",
  "UnresolvedConcern": "entityId",
  "InstallationAdvisorProposal": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "register-installation-project": {
    "objectType": "InstallationProject",
    "primaryKey": "entityId"
  },
  "advance-installation-phase": {
    "objectType": "InstallationPhase",
    "primaryKey": "entityId"
  },
  "record-hazmat-survey": {
    "objectType": "HazmatSurvey",
    "primaryKey": "entityId"
  },
  "approve-fall-protection-plan": {
    "objectType": "FallProtectionPlan",
    "primaryKey": "entityId"
  },
  "raise-unresolved-concern": {
    "objectType": "UnresolvedConcern",
    "primaryKey": "entityId"
  },
  "generate-advisor-proposal": {
    "objectType": "InstallationAdvisorProposal",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
