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
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-isic-8720 under ADR-2608130100 and ADR-0093.",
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

export const objResidentIntakeRecord = defineObject({
  apiName: "ResidentIntakeRecord",
  displayName: "Resident Intake Record",
  pluralDisplayName: "Resident Intake Records",
  description: "A record capturing the initial admission of a resident into a residential behavioral-care facility, including demographic data, presenting conditions, and consent status.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    residentId: str(),
    admissionDate: ts(),
    presentingCondition: str(),
    consentObtained: bool(),
    facilityLicenseId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objJurisdictionAssessment = defineObject({
  apiName: "JurisdictionAssessment",
  displayName: "Jurisdiction Assessment",
  pluralDisplayName: "Jurisdiction Assessments",
  description: "An assessment record determining the regulatory jurisdiction, applicable state/federal rules, and care-level classification for a resident.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    assessmentId: str(),
    jurisdictionCode: str(),
    careLevel: int(),
    assessmentDate: ts(),
    regulatoryBody: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objMedicationAdherenceScreening = defineObject({
  apiName: "MedicationAdherenceScreening",
  displayName: "Medication Adherence Screening",
  pluralDisplayName: "Medication Adherence Screenings",
  description: "A screening record evaluating a resident's medication adherence patterns, side-effect profiles, and dosage compliance over a defined period.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    screeningId: str(),
    screeningDate: ts(),
    adherenceScore: dbl(),
    sideEffectReported: bool(),
    prescribedMedications: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objTreatmentPlan = defineObject({
  apiName: "TreatmentPlan",
  displayName: "Treatment Plan",
  pluralDisplayName: "Treatment Plans",
  description: "A finalized treatment plan document outlining therapeutic goals, interventions, milestones, and responsible care staff for a resident.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    planId: str(),
    finalizationDate: ts(),
    therapeuticGoals: str(),
    reviewIntervalDays: int(),
    isApproved: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objCrisisResponseRecord = defineObject({
  apiName: "CrisisResponseRecord",
  displayName: "Crisis Response Record",
  pluralDisplayName: "Crisis Response Records",
  description: "A record documenting a crisis event, the response actions taken, escalation paths, and post-crisis debriefing outcomes.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    crisisId: str(),
    onsetTimestamp: ts(),
    responseDurationMinutes: int(),
    escalationLevel: int(),
    debriefCompleted: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objCareFacilityProfile = defineObject({
  apiName: "CareFacilityProfile",
  displayName: "Care Facility Profile",
  pluralDisplayName: "Care Facility Profiles",
  description: "A profile record for a licensed residential behavioral-care facility, including capacity, staffing ratios, and compliance status.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    facilityId: str(),
    capacity: int(),
    staffRatio: dbl(),
    complianceStatus: str(),
    lastInspectionDate: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkResidentHasIntakeRecord = defineLink({
  apiName: "residentHasIntakeRecord",
  one: {
    object: objCareFacilityProfile,
    metadata: {
      apiName: "intakeRecords",
      displayName: "intakeRecords",
      pluralDisplayName: "intakeRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objResidentIntakeRecord,
    metadata: {
      apiName: "facility",
      displayName: "facility",
      pluralDisplayName: "facility",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkIntakeRecordHasAssessment = defineLink({
  apiName: "intakeRecordHasAssessment",
  one: {
    object: objResidentIntakeRecord,
    metadata: {
      apiName: "jurisdictionAssessments",
      displayName: "jurisdictionAssessments",
      pluralDisplayName: "jurisdictionAssessments",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objJurisdictionAssessment,
    metadata: {
      apiName: "intakeRecord",
      displayName: "intakeRecord",
      pluralDisplayName: "intakeRecord",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkAssessmentHasAdherenceScreening = defineLink({
  apiName: "assessmentHasAdherenceScreening",
  one: {
    object: objJurisdictionAssessment,
    metadata: {
      apiName: "adherenceScreenings",
      displayName: "adherenceScreenings",
      pluralDisplayName: "adherenceScreenings",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objMedicationAdherenceScreening,
    metadata: {
      apiName: "assessment",
      displayName: "assessment",
      pluralDisplayName: "assessment",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkScreeningInformsTreatmentPlan = defineLink({
  apiName: "screeningInformsTreatmentPlan",
  one: {
    object: objMedicationAdherenceScreening,
    metadata: {
      apiName: "treatmentPlans",
      displayName: "treatmentPlans",
      pluralDisplayName: "treatmentPlans",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objTreatmentPlan,
    metadata: {
      apiName: "screening",
      displayName: "screening",
      pluralDisplayName: "screening",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkTreatmentPlanMayTriggerCrisis = defineLink({
  apiName: "treatmentPlanMayTriggerCrisis",
  one: {
    object: objTreatmentPlan,
    metadata: {
      apiName: "crisisRecords",
      displayName: "crisisRecords",
      pluralDisplayName: "crisisRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCrisisResponseRecord,
    metadata: {
      apiName: "treatmentPlan",
      displayName: "treatmentPlan",
      pluralDisplayName: "treatmentPlan",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionRegisterResidentAdmission = defineCreateObjectAction({
  objectType: objResidentIntakeRecord,
  apiName: "register-resident-admission",
  displayName: "Register Resident Admission",
  description: "Creates a new ResidentIntakeRecord when a resident is admitted to a facility, validating consent and license requirements.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    residentId: reqStr(),
    admissionDate: reqTs(),
    presentingCondition: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionConductJurisdictionAssessment = defineCreateObjectAction({
  objectType: objJurisdictionAssessment,
  apiName: "conduct-jurisdiction-assessment",
  displayName: "Conduct Jurisdiction Assessment",
  description: "Initiates and records a jurisdiction assessment for a resident based on their intake record and facility location.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    assessmentId: reqStr(),
    jurisdictionCode: reqStr(),
    careLevel: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRunAdherenceScreening = defineCreateObjectAction({
  objectType: objMedicationAdherenceScreening,
  apiName: "run-adherence-screening",
  displayName: "Run Medication Adherence Screening",
  description: "Executes a medication adherence screening for a resident, computing the adherence score and flagging side effects.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    screeningId: reqStr(),
    screeningDate: reqTs(),
    adherenceScore: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionFinalizeTreatmentPlan = defineCreateObjectAction({
  objectType: objTreatmentPlan,
  apiName: "finalize-treatment-plan",
  displayName: "Finalize Treatment Plan",
  description: "Approves and finalizes a treatment plan, setting the review interval and marking the plan as approved.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    planId: reqStr(),
    finalizationDate: reqTs(),
    therapeuticGoals: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionLogCrisisResponse = defineCreateObjectAction({
  objectType: objCrisisResponseRecord,
  apiName: "log-crisis-response",
  displayName: "Log Crisis Response",
  description: "Records a crisis event with response duration, escalation level, and debriefing status.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    crisisId: reqStr(),
    onsetTimestamp: reqTs(),
    responseDurationMinutes: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionUpdateFacilityCompliance = defineCreateObjectAction({
  objectType: objCareFacilityProfile,
  apiName: "update-facility-compliance",
  displayName: "Update Facility Compliance",
  description: "Updates the compliance status and last inspection date for a care facility profile.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    facilityId: reqStr(),
    capacity: reqInt(),
    staffRatio: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
