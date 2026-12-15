export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-isic-8720" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isic-872-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.residentialbehavioralcare" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIsic8720" as const;
export const ONTOLOGY_DISPLAY_NAME = "Residential Behavioral Care Ontology" as const;
export const ONTOLOGY_SUMMARY = "Ontology for ISIC Rev.5 8720 residential care activities covering resident intake, jurisdiction assessment, medication-adherence screening, treatment-plan finalization, and crisis-response finalizatio" as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/residential-behavioral-care-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "ResidentIntakeRecord": "entityId",
  "JurisdictionAssessment": "entityId",
  "MedicationAdherenceScreening": "entityId",
  "TreatmentPlan": "entityId",
  "CrisisResponseRecord": "entityId",
  "CareFacilityProfile": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "register-resident-admission": {
    "objectType": "ResidentIntakeRecord",
    "primaryKey": "entityId"
  },
  "conduct-jurisdiction-assessment": {
    "objectType": "JurisdictionAssessment",
    "primaryKey": "entityId"
  },
  "run-adherence-screening": {
    "objectType": "MedicationAdherenceScreening",
    "primaryKey": "entityId"
  },
  "finalize-treatment-plan": {
    "objectType": "TreatmentPlan",
    "primaryKey": "entityId"
  },
  "log-crisis-response": {
    "objectType": "CrisisResponseRecord",
    "primaryKey": "entityId"
  },
  "update-facility-compliance": {
    "objectType": "CareFacilityProfile",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
