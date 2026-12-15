import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace registerResidentAdmission {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    admissionDate: {
      displayName: 'AdmissionDate';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    consentObtained: {
      displayName: 'ConsentObtained';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    entityId: {
      displayName: 'EntityId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    facilityLicenseId: {
      displayName: 'FacilityLicenseId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    presentingCondition: {
      displayName: 'PresentingCondition';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    residentId: {
      displayName: 'ResidentId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    updatedAt: {
      displayName: 'UpdatedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    validationDigest: {
      displayName: 'ValidationDigest';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Creates a new ResidentIntakeRecord when a resident is admitted to a facility, validating consent and license requirements.
   */
  export interface Params {
    readonly admissionDate: ActionParam.PrimitiveType<'timestamp'>;

    readonly consentObtained?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly facilityLicenseId?: ActionParam.PrimitiveType<'string'> | null;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly presentingCondition: ActionParam.PrimitiveType<'string'>;

    readonly residentId: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Creates a new ResidentIntakeRecord when a resident is admitted to a facility, validating consent and license requirements.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: registerResidentAdmission.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<registerResidentAdmission.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Creates a new ResidentIntakeRecord when a resident is admitted to a facility, validating consent and license requirements.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} admissionDate
 * @param {ActionParam.PrimitiveType<"boolean">} [consentObtained]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} [facilityLicenseId]
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} presentingCondition
 * @param {ActionParam.PrimitiveType<"string">} residentId
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface registerResidentAdmission extends ActionDefinition<registerResidentAdmission.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'registerResidentAdmission';
    description: 'Creates a new ResidentIntakeRecord when a resident is admitted to a facility, validating consent and license requirements.';
    displayName: 'Register Resident Admission';
    modifiedEntities: {
      ResidentIntakeRecord: {
        created: true;
        modified: false;
      };
    };
    parameters: registerResidentAdmission.ParamsDefinition;
    rid: 'ri.action.register-resident-admission';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'register-resident-admission';

    signatures: registerResidentAdmission.Signatures;
  };
  apiName: 'registerResidentAdmission';
  type: 'action';
  unsanitizedApiName: 'register-resident-admission';
  osdkMetadata: typeof $osdkMetadata;
}

export const registerResidentAdmission: registerResidentAdmission = {
  apiName: 'registerResidentAdmission',
  type: 'action',
  unsanitizedApiName: 'register-resident-admission',
  osdkMetadata: $osdkMetadata,
};
